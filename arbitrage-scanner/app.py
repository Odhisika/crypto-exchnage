# app.py - Main Flask Application
from flask import Flask, render_template, jsonify, request
from flask_cors import CORS
import asyncio
import aiohttp
import json
import time
from datetime import datetime, timedelta
import sqlite3
import os
from typing import List, Dict, Any, Optional
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(app)

# Configuration
class Config:
    # API Keys - Replace with your actual keys
    ODDS_API_KEY = os.getenv('ODDS_API_KEY', 'YOUR_ODDS_API_KEY')
    RAPIDAPI_KEY = os.getenv('RAPIDAPI_KEY', 'YOUR_RAPIDAPI_KEY')
    
    # Supported bookmakers (expanded list)
    BOOKMAKERS = [
        'betfair', 'pinnacle', 'bet365', 'draftkings', 'fanduel',
        'betmgm', 'caesars', 'pointsbet', 'unibet', 'williamhill',
        'marathonbet', '1xbet', 'betway', 'bwin', 'paddypower'
    ]
    
    # Sports to track
    SPORTS = {
        'soccer_epl': 'English Premier League',
        'americanfootball_nfl': 'NFL',
        'basketball_nba': 'NBA',
        'tennis_atp': 'ATP Tennis',
        'baseball_mlb': 'MLB',
        'icehockey_nhl': 'NHL'
    }
    
    # Minimum profit threshold (%)
    MIN_PROFIT_MARGIN = 1.0
    
    # Cache duration (seconds)
    CACHE_DURATION = 300  # 5 minutes

# Database setup
def init_db():
    conn = sqlite3.connect('arbitrage.db')
    cursor = conn.cursor()
    
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS opportunities (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            sport TEXT,
            match_teams TEXT,
            bookmaker1 TEXT,
            bookmaker2 TEXT,
            odds1 REAL,
            odds2 REAL,
            profit_margin REAL,
            stake1 REAL,
            stake2 REAL,
            potential_profit REAL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS cache (
            key TEXT PRIMARY KEY,
            data TEXT,
            expires_at TIMESTAMP
        )
    ''')
    
    conn.commit()
    conn.close()

# Cache manager
class CacheManager:
    @staticmethod
    def get(key: str) -> Optional[Dict]:
        conn = sqlite3.connect('arbitrage.db')
        cursor = conn.cursor()
        
        cursor.execute(
            'SELECT data FROM cache WHERE key = ? AND expires_at > ?',
            (key, datetime.now())
        )
        result = cursor.fetchone()
        conn.close()
        
        if result:
            return json.loads(result[0])
        return None
    
    @staticmethod
    def set(key: str, data: Dict, duration: int = Config.CACHE_DURATION):
        conn = sqlite3.connect('arbitrage.db')
        cursor = conn.cursor()
        
        expires_at = datetime.now() + timedelta(seconds=duration)
        cursor.execute(
            'INSERT OR REPLACE INTO cache (key, data, expires_at) VALUES (?, ?, ?)',
            (key, json.dumps(data), expires_at)
        )
        
        conn.commit()
        conn.close()

# Enhanced odds fetcher with multiple sources
class OddsFetcher:
    def __init__(self):
        self.session = None
        self.headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
    
    async def __aenter__(self):
        self.session = aiohttp.ClientSession(headers=self.headers)
        return self
    
    async def __aexit__(self, exc_type, exc_val, exc_tb):
        if self.session:
            await self.session.close()
    
    async def fetch_odds_api(self, sport: str, bookmakers: List[str]) -> List[Dict]:
        """Fetch from The Odds API"""
        bookmaker_str = ','.join(bookmakers[:10])  # API limit
        url = f"https://api.the-odds-api.com/v4/sports/{sport}/odds/"
        params = {
            'apiKey': Config.ODDS_API_KEY,
            'regions': 'us,eu',
            'markets': 'h2h',
            'bookmakers': bookmaker_str,
            'oddsFormat': 'decimal'
        }
        
        try:
            async with self.session.get(url, params=params) as response:
                if response.status == 200:
                    data = await response.json()
                    logger.info(f"Fetched {len(data)} events from Odds API for {sport}")
                    return data
                else:
                    logger.error(f"Odds API error: {response.status}")
                    return []
        except Exception as e:
            logger.error(f"Error fetching from Odds API: {e}")
            return []
    
    async def fetch_rapidapi_odds(self, sport: str) -> List[Dict]:
        """Fetch from RapidAPI sports odds"""
        url = "https://odds-api1.p.rapidapi.com/odds"
        headers = {
            "X-RapidAPI-Key": Config.RAPIDAPI_KEY,
            "X-RapidAPI-Host": "odds-api1.p.rapidapi.com"
        }
        params = {"sport": sport}
        
        try:
            async with self.session.get(url, headers=headers, params=params) as response:
                if response.status == 200:
                    data = await response.json()
                    logger.info(f"Fetched data from RapidAPI for {sport}")
                    return data.get('data', [])
                else:
                    logger.error(f"RapidAPI error: {response.status}")
                    return []
        except Exception as e:
            logger.error(f"Error fetching from RapidAPI: {e}")
            return []

# Enhanced arbitrage calculator
class ArbitrageCalculator:
    @staticmethod
    def calculate_stakes(odds1: float, odds2: float, total_stake: float = 1000) -> Dict:
        """Calculate optimal stakes for arbitrage opportunity"""
        stake1 = total_stake / (1 + (odds1 / odds2))
        stake2 = total_stake - stake1
        
        profit1 = (stake1 * odds1) - total_stake
        profit2 = (stake2 * odds2) - total_stake
        
        return {
            'stake1': round(stake1, 2),
            'stake2': round(stake2, 2),
            'profit1': round(profit1, 2),
            'profit2': round(profit2, 2),
            'guaranteed_profit': round(min(profit1, profit2), 2)
        }
    
    @staticmethod
    def find_arbitrage_opportunities(odds_data: List[Dict]) -> List[Dict]:
        """Find arbitrage opportunities in odds data"""
        opportunities = []
        
        # Group by match
        matches = {}
        for event in odds_data:
            if not event.get('bookmakers'):
                continue
                
            match_key = f"{event.get('sport_title', '')}-{'-'.join(event.get('teams', []))}"
            if match_key not in matches:
                matches[match_key] = {
                    'event': event,
                    'bookmaker_odds': {}
                }
            
            for bookmaker in event['bookmakers']:
                bm_name = bookmaker.get('title', bookmaker.get('key', ''))
                if bm_name and bookmaker.get('markets'):
                    for market in bookmaker['markets']:
                        if market.get('key') == 'h2h' and market.get('outcomes'):
                            outcomes = market['outcomes']
                            if len(outcomes) >= 2:
                                matches[match_key]['bookmaker_odds'][bm_name] = {
                                    'team1': outcomes[0].get('price', 0),
                                    'team2': outcomes[1].get('price', 0),
                                    'team1_name': outcomes[0].get('name', ''),
                                    'team2_name': outcomes[1].get('name', '')
                                }
        
        # Find arbitrage opportunities
        for match_key, match_data in matches.items():
            bookmakers = list(match_data['bookmaker_odds'].keys())
            
            for i, bm1 in enumerate(bookmakers):
                for bm2 in bookmakers[i+1:]:
                    odds1_data = match_data['bookmaker_odds'][bm1]
                    odds2_data = match_data['bookmaker_odds'][bm2]
                    
                    # Check both combinations
                    combinations = [
                        (odds1_data['team1'], odds2_data['team2'], odds1_data['team1_name'], odds2_data['team2_name']),
                        (odds1_data['team2'], odds2_data['team1'], odds1_data['team2_name'], odds2_data['team1_name'])
                    ]
                    
                    for odds1, odds2, team1_name, team2_name in combinations:
                        if odds1 > 0 and odds2 > 0:
                            implied_prob = (1/odds1) + (1/odds2)
                            
                            if implied_prob < 1:
                                profit_margin = ((1 - implied_prob) * 100)
                                
                                if profit_margin >= Config.MIN_PROFIT_MARGIN:
                                    stakes = ArbitrageCalculator.calculate_stakes(odds1, odds2)
                                    
                                    opportunities.append({
                                        'sport': match_data['event'].get('sport_title', ''),
                                        'match': f"{team1_name} vs {team2_name}",
                                        'commence_time': match_data['event'].get('commence_time', ''),
                                        'bookmaker1': bm1,
                                        'bookmaker2': bm2,
                                        'odds1': odds1,
                                        'odds2': odds2,
                                        'team1': team1_name,
                                        'team2': team2_name,
                                        'profit_margin': round(profit_margin, 2),
                                        'implied_probability': round(implied_prob * 100, 2),
                                        'stakes': stakes,
                                        'roi': round((stakes['guaranteed_profit'] / 1000) * 100, 2)
                                    })
        
        # Sort by profit margin (highest first)
        opportunities.sort(key=lambda x: x['profit_margin'], reverse=True)
        return opportunities

# Main arbitrage service
class ArbitrageService:
    @staticmethod
    async def get_opportunities(sport: str = None) -> List[Dict]:
        """Get arbitrage opportunities for specified sport or all sports"""
        cache_key = f"opportunities_{sport or 'all'}"
        cached_data = CacheManager.get(cache_key)
        
        if cached_data:
            logger.info(f"Returning cached data for {cache_key}")
            return cached_data
        
        all_opportunities = []
        sports_to_check = [sport] if sport else list(Config.SPORTS.keys())
        
        async with OddsFetcher() as fetcher:
            for sport_key in sports_to_check:
                try:
                    # Fetch from multiple sources
                    odds_data = await fetcher.fetch_odds_api(sport_key, Config.BOOKMAKERS)
                    
                    if odds_data:
                        opportunities = ArbitrageCalculator.find_arbitrage_opportunities(odds_data)
                        all_opportunities.extend(opportunities)
                        
                        # Store in database
                        ArbitrageService.store_opportunities(opportunities)
                        
                except Exception as e:
                    logger.error(f"Error processing {sport_key}: {e}")
        
        # Cache results
        CacheManager.set(cache_key, all_opportunities)
        
        logger.info(f"Found {len(all_opportunities)} arbitrage opportunities")
        return all_opportunities
    
    @staticmethod
    def store_opportunities(opportunities: List[Dict]):
        """Store opportunities in database"""
        conn = sqlite3.connect('arbitrage.db')
        cursor = conn.cursor()
        
        for opp in opportunities:
            cursor.execute('''
                INSERT INTO opportunities 
                (sport, match_teams, bookmaker1, bookmaker2, odds1, odds2, 
                 profit_margin, stake1, stake2, potential_profit)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ''', (
                opp.get('sport', ''),
                opp.get('match', ''),
                opp.get('bookmaker1', ''),
                opp.get('bookmaker2', ''),
                opp.get('odds1', 0),
                opp.get('odds2', 0),
                opp.get('profit_margin', 0),
                opp.get('stakes', {}).get('stake1', 0),
                opp.get('stakes', {}).get('stake2', 0),
                opp.get('stakes', {}).get('guaranteed_profit', 0)
            ))
        
        conn.commit()
        conn.close()

# HTML Templates (create templates/ directory)
HTML_TEMPLATE = '''
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sports Arbitrage Scanner Pro</title>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet">
    <style>
        .profit-high { background: linear-gradient(45deg, #28a745, #20c997); }
        .profit-medium { background: linear-gradient(45deg, #ffc107, #fd7e14); }
        .profit-low { background: linear-gradient(45deg, #6c757d, #495057); }
        .opportunity-card { transition: transform 0.2s; }
        .opportunity-card:hover { transform: translateY(-2px); }
        .bg-dark-custom { background: linear-gradient(135deg, #1e3c72, #2a5298); }
    </style>
</head>
<body class="bg-dark text-white">
    <nav class="navbar navbar-expand-lg bg-dark-custom">
        <div class="container">
            <a class="navbar-brand text-white" href="/">
                <i class="fas fa-chart-line me-2"></i>Arbitrage Scanner Pro
            </a>
            <div class="navbar-nav ms-auto">
                <a class="nav-link text-white" href="/history">
                    <i class="fas fa-history me-1"></i>History
                </a>
            </div>
        </div>
    </nav>

    <div class="container mt-4">
        <div class="row mb-4">
            <div class="col-md-8">
                <h2><i class="fas fa-crosshairs me-2"></i>Live Arbitrage Opportunities</h2>
                <p class="text-muted">Real-time scanning across 15+ bookmakers</p>
            </div>
            <div class="col-md-4">
                <div class="d-flex gap-2">
                    <select class="form-select" id="sportFilter">
                        <option value="">All Sports</option>
                        <option value="soccer_epl">Premier League</option>
                        <option value="americanfootball_nfl">NFL</option>
                        <option value="basketball_nba">NBA</option>
                        <option value="tennis_atp">ATP Tennis</option>
                        <option value="baseball_mlb">MLB</option>
                        <option value="icehockey_nhl">NHL</option>
                    </select>
                    <button class="btn btn-primary" onclick="refreshOpportunities()">
                        <i class="fas fa-sync-alt" id="refreshIcon"></i>
                    </button>
                </div>
            </div>
        </div>

        <div id="loadingIndicator" class="text-center my-5" style="display: none;">
            <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Loading...</span>
            </div>
            <p class="mt-2">Scanning bookmakers...</p>
        </div>

        <div id="opportunitiesContainer" class="row">
            <!-- Opportunities will be loaded here -->
        </div>

        <div id="noOpportunities" class="text-center my-5" style="display: none;">
            <i class="fas fa-search fa-3x text-muted mb-3"></i>
            <h4>No Arbitrage Opportunities Found</h4>
            <p class="text-muted">Try selecting a different sport or check back later.</p>
        </div>
    </div>

    <script src="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/js/bootstrap.bundle.min.js"></script>
    <script>
        let refreshInterval;

        function showLoading() {
            document.getElementById('loadingIndicator').style.display = 'block';
            document.getElementById('opportunitiesContainer').innerHTML = '';
            document.getElementById('noOpportunities').style.display = 'none';
        }

        function hideLoading() {
            document.getElementById('loadingIndicator').style.display = 'none';
        }

        function getProfitClass(margin) {
            if (margin >= 5) return 'profit-high';
            if (margin >= 2) return 'profit-medium';
            return 'profit-low';
        }

        function formatCurrency(amount) {
            return new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD'
            }).format(amount);
        }

        function renderOpportunities(opportunities) {
            hideLoading();
            const container = document.getElementById('opportunitiesContainer');
            
            if (opportunities.length === 0) {
                document.getElementById('noOpportunities').style.display = 'block';
                return;
            }

            container.innerHTML = opportunities.map(opp => `
                <div class="col-lg-6 col-xl-4 mb-4">
                    <div class="card opportunity-card h-100 bg-dark border-secondary">
                        <div class="card-header ${getProfitClass(opp.profit_margin)} text-white">
                            <div class="d-flex justify-content-between align-items-center">
                                <h6 class="mb-0"><i class="fas fa-trophy me-1"></i>${opp.sport}</h6>
                                <span class="badge bg-light text-dark">${opp.profit_margin}% profit</span>
                            </div>
                        </div>
                        <div class="card-body">
                            <h5 class="card-title text-primary">${opp.match}</h5>
                            
                            <div class="row mb-3">
                                <div class="col-6">
                                    <div class="text-center p-2 bg-secondary rounded">
                                        <small class="text-muted">${opp.bookmaker1}</small>
                                        <div class="fw-bold">${opp.odds1}</div>
                                        <small>${opp.team1}</small>
                                    </div>
                                </div>
                                <div class="col-6">
                                    <div class="text-center p-2 bg-secondary rounded">
                                        <small class="text-muted">${opp.bookmaker2}</small>
                                        <div class="fw-bold">${opp.odds2}</div>
                                        <small>${opp.team2}</small>
                                    </div>
                                </div>
                            </div>

                            <div class="row text-center">
                                <div class="col-4">
                                    <small class="text-muted">ROI</small>
                                    <div class="fw-bold text-success">${opp.roi}%</div>
                                </div>
                                <div class="col-4">
                                    <small class="text-muted">Profit</small>
                                    <div class="fw-bold text-success">${formatCurrency(opp.stakes.guaranteed_profit)}</div>
                                </div>
                                <div class="col-4">
                                    <small class="text-muted">Stakes</small>
                                    <div class="fw-bold">${formatCurrency(opp.stakes.stake1 + opp.stakes.stake2)}</div>
                                </div>
                            </div>
                        </div>
                        <div class="card-footer bg-transparent">
                            <small class="text-muted">
                                <i class="fas fa-clock me-1"></i>
                                ${opp.commence_time ? new Date(opp.commence_time).toLocaleString() : 'Time TBD'}
                            </small>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        async function loadOpportunities(sport = '') {
            showLoading();
            
            try {
                const response = await fetch(`/api/opportunities?sport=${sport}`);
                const data = await response.json();
                
                if (data.success) {
                    renderOpportunities(data.opportunities);
                } else {
                    throw new Error(data.error);
                }
            } catch (error) {
                hideLoading();
                console.error('Error loading opportunities:', error);
                document.getElementById('opportunitiesContainer').innerHTML = `
                    <div class="col-12">
                        <div class="alert alert-danger">
                            <i class="fas fa-exclamation-triangle me-2"></i>
                            Error loading opportunities: ${error.message}
                        </div>
                    </div>
                `;
            }
        }

        function refreshOpportunities() {
            const sport = document.getElementById('sportFilter').value;
            const icon = document.getElementById('refreshIcon');
            
            icon.classList.add('fa-spin');
            setTimeout(() => icon.classList.remove('fa-spin'), 2000);
            
            loadOpportunities(sport);
        }

        // Event listeners
        document.getElementById('sportFilter').addEventListener('change', function() {
            loadOpportunities(this.value);
        });

        // Auto-refresh every 5 minutes
        function startAutoRefresh() {
            refreshInterval = setInterval(() => {
                const sport = document.getElementById('sportFilter').value;
                loadOpportunities(sport);
            }, 300000); // 5 minutes
        }

        // Initial load
        document.addEventListener('DOMContentLoaded', function() {
            loadOpportunities();
            startAutoRefresh();
        });

        // Cleanup on page unload
        window.addEventListener('beforeunload', function() {
            if (refreshInterval) {
                clearInterval(refreshInterval);
            }
        });
    </script>
</body>
</html>
'''

# Flask routes
@app.route('/')
def home():
    return HTML_TEMPLATE

@app.route('/api/opportunities')
def api_opportunities():
    sport = request.args.get('sport')
    
    try:
        loop = asyncio.new_event_loop()
        asyncio.set_event_loop(loop)
        opportunities = loop.run_until_complete(ArbitrageService.get_opportunities(sport))
        
        return jsonify({
            'success': True,
            'count': len(opportunities),
            'opportunities': opportunities
        })
    except Exception as e:
        logger.error(f"Error in API: {e}")
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/sports')
def api_sports():
    return jsonify(Config.SPORTS)

@app.route('/history')
def history():
    conn = sqlite3.connect('arbitrage.db')
    cursor = conn.cursor()
    
    cursor.execute('''
        SELECT * FROM opportunities 
        ORDER BY created_at DESC 
        LIMIT 100
    ''')
    
    history_data = cursor.fetchall()
    conn.close()
    
    return render_template('history.html', history=history_data)

# requirements.txt
REQUIREMENTS_TXT = '''
flask==2.3.3
flask-cors==4.0.0
aiohttp==3.8.5
asyncio==3.4.3
sqlite3
pandas==2.0.3
requests==2.31.0
python-dotenv==1.0.0
gunicorn==21.2.0
'''

# .env template
ENV_TEMPLATE = '''
# API Keys - Get these from respective providers
ODDS_API_KEY=your_odds_api_key_here
RAPIDAPI_KEY=your_rapidapi_key_here

# Database
DATABASE_URL=sqlite:///arbitrage.db

# App Configuration
FLASK_ENV=development
FLASK_DEBUG=True
MIN_PROFIT_MARGIN=1.0
CACHE_DURATION=300
'''

# Docker configuration
DOCKERFILE = '''
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .

EXPOSE 5000

CMD ["gunicorn", "--bind", "0.0.0.0:5000", "app:app"]
'''

# Docker Compose for easy deployment
DOCKER_COMPOSE = '''
version: '3.8'

services:
  arbitrage-app:
    build: .
    ports:
      - "5000:5000"
    environment:
      - FLASK_ENV=production
      - ODDS_API_KEY=${ODDS_API_KEY}
      - RAPIDAPI_KEY=${RAPIDAPI_KEY}
    volumes:
      - ./data:/app/data
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - arbitrage-app
    restart: unless-stopped
'''

if __name__ == '__main__':
    print("🚀 Starting Sports Arbitrage Scanner...")
    print(f"📊 Tracking {len(Config.BOOKMAKERS)} bookmakers")
    print(f"⚽ Monitoring {len(Config.SPORTS)} sports")
    print(f"💰 Minimum profit threshold: {Config.MIN_PROFIT_MARGIN}%")
    
    app.run(debug=True, host='0.0.0.0', port=5000)