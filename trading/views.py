from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth import login
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from django.db import transaction
from decimal import Decimal
from .models import CryptoCurrency, ExchangeRate, Trade, PaymentMethod
from .forms import CustomUserCreationForm, TradeForm, ProofUploadForm

def home(request):
    """Homepage showing current exchange rates"""
    rates = ExchangeRate.objects.select_related('cryptocurrency').filter(
        cryptocurrency__is_active=True
    )
    return render(request, 'trading/home.html', {'rates': rates})

def register(request):
    """User registration"""
    if request.method == 'POST':
        form = CustomUserCreationForm(request.POST)
        if form.is_valid():
            user = form.save()
            # Create user profile
            from .models import UserProfile
            UserProfile.objects.create(
                user=user,
                phone_number=form.cleaned_data.get('phone_number', '')
            )
            login(request, user)
            messages.success(request, 'Registration successful!')
            return redirect('dashboard')
    else:
        form = CustomUserCreationForm()
    return render(request, 'registration/register.html', {'form': form})

@login_required
def dashboard(request):
    """User dashboard showing recent trades"""
    recent_trades = Trade.objects.filter(user=request.user)[:5]
    return render(request, 'trading/dashboard.html', {'recent_trades': recent_trades})

@login_required
def trade_history(request):
    """Complete trade history for user"""
    trades = Trade.objects.filter(user=request.user)
    return render(request, 'trading/trade_history.html', {'trades': trades})

@login_required
def create_trade(request, crypto_symbol, trade_type):
    """Create a new trade (buy/sell)"""
    cryptocurrency = get_object_or_404(CryptoCurrency, symbol=crypto_symbol, is_active=True)
    
    try:
        rate_obj = ExchangeRate.objects.get(cryptocurrency=cryptocurrency)
        current_rate = rate_obj.buy_rate if trade_type == 'BUY' else rate_obj.sell_rate
    except ExchangeRate.DoesNotExist:
        messages.error(request, f'Exchange rate not available for {crypto_symbol}')
        return redirect('home')
    
    if request.method == 'POST':
        form = TradeForm(request.POST)
        if form.is_valid():
            with transaction.atomic():
                trade = form.save(commit=False)
                trade.user = request.user
                trade.cryptocurrency = cryptocurrency
                trade.trade_type = trade_type
                trade.rate = current_rate
                trade.total_price = trade.amount * current_rate
                trade.save()
                
                messages.success(request, f'Trade request submitted successfully! Trade ID: {trade.id}')
                return redirect('dashboard')
    else:
        form = TradeForm()
    
    context = {
        'form': form,
        'cryptocurrency': cryptocurrency,
        'trade_type': trade_type,
        'current_rate': current_rate,
        'action': 'Buy' if trade_type == 'BUY' else 'Sell'
    }
    return render(request, 'trading/create_trade.html', context)

@login_required
def trade_detail(request, trade_id):
    """View individual trade details and upload proof"""
    trade = get_object_or_404(Trade, id=trade_id, user=request.user)
    
    if request.method == 'POST':
        form = ProofUploadForm(request.POST, request.FILES, instance=trade)
        if form.is_valid():
            form.save()
            messages.success(request, 'Proof of payment uploaded successfully!')
            return redirect('trade_detail', trade_id=trade.id)
    else:
        form = ProofUploadForm(instance=trade)
    
    return render(request, 'trading/trade_detail.html', {'trade': trade, 'form': form})

def about(request):
    """About us page"""
    return render(request, 'trading/about.html')

def contact(request):
    """Contact us page"""
    return render(request, 'trading/contact.html')

def terms(request):
    """Terms and conditions page"""
    return render(request, 'trading/terms.html')

