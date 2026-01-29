'use client';
import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';
import { ArrowDown, Code, Sparkles, Zap, Eye, Brain, Cpu, Rocket } from 'lucide-react';

// Enhanced particle system with multiple types
const createParticleConfigs = (count, type) => {
  return Array.from({ length: count }).map((_, i) => ({
    id: `${type}-${i}`,
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: type === 'energy' ? Math.random() * 8 + 4 : Math.random() * 20 + 10,
    duration: type === 'energy' ? 1 + Math.random() * 2 : 3 + Math.random() * 4,
    delay: Math.random() * 3,
    hue: type === 'energy' ? 200 + Math.random() * 80 : Math.random() * 360,
    speed: type === 'energy' ? 2 : 1,
    amplitude: Math.random() * 100 + 50,
  }));
};

const energyParticles = createParticleConfigs(25, 'energy');
const floatingParticles = createParticleConfigs(20, 'floating');
const quantumParticles = createParticleConfigs(15, 'quantum');

// DNA Helix component
const DNAHelix = ({ scrollYProgress }) => {
  const helixRotation = useTransform(scrollYProgress, [0, 1], [0, 720]);
  
  return (
    <motion.div
      className="absolute inset-0 pointer-events-none"
      style={{ rotateZ: helixRotation }}
    >
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-cyan-400 rounded-full"
          style={{
            left: '50%',
            top: '50%',
            x: Math.cos(i * 0.5) * 200,
            y: Math.sin(i * 0.5) * 100 + i * 20,
            filter: 'blur(1px)',
            boxShadow: '0 0 10px #06b6d4'
          }}
          animate={{
            scale: [0.5, 1.5, 0.5],
            opacity: [0.3, 1, 0.3],
            rotateZ: [0, 360]
          }}
          transition={{
            duration: 3,
            delay: i * 0.2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      ))}
    </motion.div>
  );
};

// Holographic Grid component
const HolographicGrid = () => {
  return (
    <div className="absolute inset-0 opacity-20 pointer-events-none">
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 255, 255, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 255, 0.3) 1px, transparent 1px),
            linear-gradient(rgba(255, 0, 255, 0.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 0, 255, 0.2) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px, 100px 100px, 50px 50px, 50px 50px',
          backgroundPosition: '0 0, 0 0, 25px 25px, 25px 25px'
        }}
        animate={{
          backgroundPosition: [
            '0 0, 0 0, 25px 25px, 25px 25px',
            '100px 100px, 100px 100px, 75px 75px, 75px 75px',
            '0 0, 0 0, 25px 25px, 25px 25px'
          ]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  );
};

// Neural Network Background
const NeuralNetwork = () => {
  const nodes = Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    connections: Math.floor(Math.random() * 3) + 1
  }));

  return (
    <div className="absolute inset-0 pointer-events-none opacity-30">
      <svg className="w-full h-full">
        {nodes.map((node, i) => (
          <g key={node.id}>
            {/* Connections */}
            {Array.from({ length: node.connections }).map((_, j) => {
              const targetIndex = (i + j + 1) % nodes.length;
              const target = nodes[targetIndex];
              return (
                <motion.line
                  key={`${i}-${j}`}
                  x1={`${node.x}%`}
                  y1={`${node.y}%`}
                  x2={`${target.x}%`}
                  y2={`${target.y}%`}
                  stroke="url(#neuralGradient)"
                  strokeWidth="1"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.6 }}
                  transition={{
                    duration: 2,
                    delay: i * 0.1,
                    repeat: Infinity,
                    repeatType: 'reverse'
                  }}
                />
              );
            })}
            {/* Nodes */}
            <motion.circle
              cx={`${node.x}%`}
              cy={`${node.y}%`}
              r="3"
              fill="url(#nodeGradient)"
              animate={{
                r: [2, 6, 2],
                opacity: [0.4, 1, 0.4]
              }}
              transition={{
                duration: 3,
                delay: i * 0.2,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            />
          </g>
        ))}
        <defs>
          <linearGradient id="neuralGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0" />
            <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="nodeGradient">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#06b6d4" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
};

// Quantum Particle component
const QuantumParticle = ({ config, scrollYProgress }) => {
  const x = useTransform(scrollYProgress, [0, 1], [0, config.amplitude]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -config.amplitude * 2]);
  const rotation = useTransform(scrollYProgress, [0, 1], [0, 1080]);

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${config.left}%`,
        top: `${config.top}%`,
        x,
        y,
        rotateZ: rotation
      }}
      animate={{
        scale: [0, 1, 0],
        opacity: [0, 1, 0],
        rotateX: [0, 360],
        rotateY: [0, 360]
      }}
      transition={{
        duration: config.duration,
        delay: config.delay,
        repeat: Infinity,
        ease: 'easeInOut'
      }}
    >
      <div
        className="rounded-full"
        style={{
          width: config.size,
          height: config.size,
          background: `conic-gradient(from 0deg, hsl(${config.hue}, 80%, 60%), hsl(${config.hue + 120}, 80%, 60%), hsl(${config.hue + 240}, 80%, 60%), hsl(${config.hue}, 80%, 60%))`,
          filter: 'blur(2px)',
          boxShadow: `0 0 20px hsla(${config.hue}, 80%, 60%, 0.8)`
        }}
      />
    </motion.div>
  );
};

// Matrix Rain effect
const MatrixRain = () => {
  const [drops, setDrops] = useState([]);

  useEffect(() => {
    const newDrops = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      chars: '01'.split(''),
      speed: 1 + Math.random() * 2
    }));
    setDrops(newDrops);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden">
      {drops.map((drop) => (
        <motion.div
          key={drop.id}
          className="absolute text-green-400 font-mono text-sm"
          style={{ left: `${drop.x}%` }}
          animate={{ y: ['-100vh', '100vh'] }}
          transition={{
            duration: 10 / drop.speed,
            repeat: Infinity,
            ease: 'linear'
          }}
        >
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="opacity-75" style={{ animationDelay: `${i * 100}ms` }}>
              {drop.chars[Math.floor(Math.random() * drop.chars.length)]}
            </div>
          ))}
        </motion.div>
      ))}
    </div>
  );
};

// Holographic Profile Image
const HolographicProfile = () => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      className="relative w-40 h-40 mx-auto mb-8"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.1, rotateY: 15, rotateX: 5 }}
    >
      {/* Holographic rings */}
      {Array.from({ length: 3 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute inset-0 rounded-full border-2"
          style={{
            borderColor: `hsl(${180 + i * 60}, 70%, 50%)`,
            transform: `scale(${1 + i * 0.3})`,
            filter: 'blur(1px)'
          }}
          animate={{
            rotate: [0, 360],
            borderColor: [
              `hsl(${180 + i * 60}, 70%, 50%)`,
              `hsl(${240 + i * 60}, 70%, 50%)`,
              `hsl(${300 + i * 60}, 70%, 50%)`,
              `hsl(${180 + i * 60}, 70%, 50%)`
            ]
          }}
          transition={{
            rotate: { duration: 10 + i * 2, repeat: Infinity, ease: 'linear' },
            borderColor: { duration: 5, repeat: Infinity }
          }}
        />
      ))}
      
      {/* Profile container */}
      <motion.div
        className="relative w-full h-full rounded-full overflow-hidden"
        style={{
          background: 'conic-gradient(from 0deg, #06b6d4, #8b5cf6, #ec4899, #06b6d4)',
          padding: '4px'
        }}
        animate={{ rotate: isHovered ? 360 : 0 }}
        transition={{ duration: 2 }}
      >
        <div className="w-full h-full rounded-full overflow-hidden bg-gray-900">
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&q=80"
            alt="Profile"
            className="w-full h-full object-cover"
            style={{
              filter: isHovered ? 'hue-rotate(180deg) saturate(150%)' : 'none',
              transition: 'filter 0.5s ease'
            }}
          />
        </div>
      </motion.div>

      {/* Floating tech icons */}
      {[Brain, Cpu, Zap, Eye].map((Icon, i) => (
        <motion.div
          key={i}
          className="absolute text-cyan-400"
          style={{
            top: '50%',
            left: '50%',
            x: Math.cos(i * Math.PI / 2) * 100,
            y: Math.sin(i * Math.PI / 2) * 100
          }}
          animate={{
            x: Math.cos(i * Math.PI / 2) * 120,
            y: Math.sin(i * Math.PI / 2) * 120,
            rotate: [0, 360],
            scale: [1, 1.3, 1]
          }}
          transition={{
            duration: 4,
            delay: i * 0.5,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        >
          <Icon className="w-6 h-6" style={{ filter: 'drop-shadow(0 0 10px #06b6d4)' }} />
        </motion.div>
      ))}
    </motion.div>
  );
};

// Glitch Text Component
const GlitchText = ({ children, className = '' }) => {
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.15) {
        setIsGlitching(true);
        setTimeout(() => setIsGlitching(false), 200);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative ${className}`}>
      <motion.div
        className={isGlitching ? 'opacity-0' : 'opacity-100'}
        transition={{ duration: 0.1 }}
      >
        {children}
      </motion.div>
      
      <AnimatePresence>
        {isGlitching && (
          <>
            <motion.div
              className="absolute inset-0 text-red-500 mix-blend-screen"
              initial={{ x: 0 }}
              animate={{ x: [-3, 3, -2, 2, 0] }}
              transition={{ duration: 0.2 }}
              style={{ filter: 'blur(1px)' }}
            >
              {children}
            </motion.div>
            <motion.div
              className="absolute inset-0 text-cyan-400 mix-blend-screen"
              initial={{ x: 0 }}
              animate={{ x: [3, -3, 2, -2, 0] }}
              transition={{ duration: 0.2, delay: 0.05 }}
              style={{ filter: 'blur(1px)' }}
            >
              {children}
            </motion.div>
            <motion.div
              className="absolute inset-0 text-green-400 mix-blend-screen"
              initial={{ x: 0 }}
              animate={{ x: [2, -2, 3, -3, 0] }}
              transition={{ duration: 0.2, delay: 0.1 }}
              style={{ filter: 'blur(0.5px)' }}
            >
              {children}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function UltraAnimatedHero() {
  const ref = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [lightningActive, setLightningActive] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  // Advanced transforms
  const y = useSpring(useTransform(scrollYProgress, [0, 1], [0, -300]), { stiffness: 100, damping: 20 });
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0.3]);
  const scale = useSpring(useTransform(scrollYProgress, [0, 1], [1, 1.8]), { stiffness: 80, damping: 15 });
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [0, -30]);

  // Mouse-following effects
  const mouseMoveX = useSpring(useTransform(mouseX, [-1, 1], [-50, 50]));
  const mouseMoveY = useSpring(useTransform(mouseY, [-1, 1], [-30, 30]));

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set((clientX / innerWidth - 0.5) * 2);
      mouseY.set((clientY / innerHeight - 0.5) * 2);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Lightning effect
  useEffect(() => {
    const triggerLightning = () => {
      setLightningActive(true);
      setTimeout(() => setLightningActive(false), 150);
    };

    const interval = setInterval(() => {
      if (Math.random() < 0.3) triggerLightning();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      ref={ref} 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ perspective: '2000px' }}
    >
      {/* Lightning flash */}
      <AnimatePresence>
        {lightningActive && (
          <motion.div
            className="absolute inset-0 bg-white pointer-events-none z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.7, 0] }}
            transition={{ duration: 0.15 }}
          />
        )}
      </AnimatePresence>

      {/* Dynamic background with multiple layers */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: useTransform(scrollYProgress, [0, 1], [
            'radial-gradient(circle at 30% 20%, rgba(6, 182, 212, 0.3), transparent 50%), radial-gradient(circle at 70% 80%, rgba(139, 92, 246, 0.3), transparent 50%), linear-gradient(135deg, rgba(0, 0, 0, 0.8), rgba(20, 20, 40, 0.9))',
            'radial-gradient(circle at 80% 70%, rgba(236, 72, 153, 0.4), transparent 50%), radial-gradient(circle at 20% 30%, rgba(34, 197, 94, 0.3), transparent 50%), linear-gradient(225deg, rgba(40, 0, 80, 0.8), rgba(0, 40, 80, 0.9))'
          ]),
          scale
        }}
        animate={{
          background: [
            'radial-gradient(circle at 30% 20%, rgba(6, 182, 212, 0.3), transparent 50%)',
            'radial-gradient(circle at 70% 80%, rgba(139, 92, 246, 0.3), transparent 50%)',
            'radial-gradient(circle at 50% 50%, rgba(236, 72, 153, 0.3), transparent 50%)',
            'radial-gradient(circle at 30% 20%, rgba(6, 182, 212, 0.3), transparent 50%)'
          ]
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      {/* Neural Network Background */}
      <NeuralNetwork />

      {/* Holographic Grid */}
      <HolographicGrid />

      {/* Matrix Rain */}
      <MatrixRain />

      {/* DNA Helix */}
      <DNAHelix scrollYProgress={scrollYProgress} />

      {/* Advanced Particle Systems */}
      {energyParticles.map((config) => (
        <motion.div
          key={config.id}
          className="absolute rounded-full"
          style={{
            left: `${config.left}%`,
            top: `${config.top}%`,
            width: config.size,
            height: config.size,
            background: `radial-gradient(circle, hsl(${config.hue}, 100%, 70%), transparent)`,
            filter: 'blur(3px)',
            x: mouseMoveX,
            y: mouseMoveY
          }}
          animate={{
            x: [0, 100, -50, 0],
            y: [0, -80, 60, 0],
            scale: [0.5, 2, 0.8, 0.5],
            opacity: [0.3, 1, 0.6, 0.3]
          }}
          transition={{
            duration: config.duration * config.speed,
            delay: config.delay,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      ))}

      {/* Quantum Particles */}
      {quantumParticles.map((config) => (
        <QuantumParticle key={config.id} config={config} scrollYProgress={scrollYProgress} />
      ))}

      {/* Main Content */}
      <motion.div
        className="text-center z-20 px-6 relative"
        style={{
          y,
          opacity,
          rotateX,
          rotateY,
          x: lightningActive ? Math.random() * 10 - 5 : 0
        }}
      >
        {/* Holographic Profile */}
        <HolographicProfile />

        {/* Ultra-animated title */}
        <motion.div
          initial={{ scale: 0, rotateX: -90, opacity: 0 }}
          animate={{ scale: 1, rotateX: 0, opacity: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
        >
          <GlitchText className="text-6xl md:text-8xl lg:text-9xl font-black mb-6">
            <motion.h1
              className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent relative"
              style={{
                filter: 'drop-shadow(0 0 20px rgba(6, 182, 212, 0.5))'
              }}
              animate={{
                backgroundPosition: ['0%', '100%', '0%'],
                textShadow: [
                  '0 0 20px rgba(6, 182, 212, 0.5)',
                  '0 0 40px rgba(139, 92, 246, 0.8)',
                  '0 0 60px rgba(236, 72, 153, 0.6)',
                  '0 0 20px rgba(6, 182, 212, 0.5)'
                ]
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              FRANCIS
              <motion.span 
                className="block text-5xl md:text-7xl lg:text-8xl mt-2"
                animate={{ 
                  color: ['#06b6d4', '#8b5cf6', '#ec4899', '#06b6d4'],
                  scale: [1, 1.05, 1]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                GANYO
              </motion.span>
            </motion.h1>
          </GlitchText>
        </motion.div>

        {/* Animated subtitle */}
        <motion.p
          className="text-xl md:text-3xl text-gray-300 mb-12 max-w-4xl mx-auto"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <motion.span
            animate={{
              backgroundImage: [
                'linear-gradient(45deg, #06b6d4, #8b5cf6)',
                'linear-gradient(45deg, #ec4899, #06b6d4)',
                'linear-gradient(45deg, #8b5cf6, #ec4899)',
                'linear-gradient(45deg, #06b6d4, #8b5cf6)'
              ]
            }}
            transition={{ duration: 5, repeat: Infinity }}
            className="bg-clip-text text-transparent bg-gradient-to-r"
          >
            Architecting the future with quantum-level precision and boundless innovation
          </motion.span>
        </motion.p>

        {/* Ultra-animated buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-8 justify-center items-center"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          {/* Primary button */}
          <motion.button
            onClick={scrollToProjects}
            className="group relative px-10 py-5 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 rounded-full font-bold text-xl shadow-2xl overflow-hidden"
            whileHover={{ scale: 1.1, rotateX: 15, rotateY: 15 }}
            whileTap={{ scale: 0.9 }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Animated background layers */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"
              animate={{
                background: [
                  'linear-gradient(45deg, #06b6d4, #3b82f6, #8b5cf6)',
                  'linear-gradient(225deg, #8b5cf6, #ec4899, #06b6d4)',
                  'linear-gradient(45deg, #06b6d4, #3b82f6, #8b5cf6)'
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            
            {/* Holographic border */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: 'conic-gradient(from 0deg, transparent, #ffffff, transparent)',
                padding: '2px',
                mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                maskComposite: 'xor'
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            />

            <span className="relative z-10 flex items-center gap-3">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              >
                <Rocket className="w-6 h-6" />
              </motion.div>
              View My Universe
              <motion.div
                className="w-2 h-2 bg-white rounded-full"
                animate={{
                  scale: [1, 2, 1],
                  opacity: [1, 0.5, 1]
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </span>

            {/* Particle burst on hover */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              whileHover={{
                background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)'
              }}
            />
          </motion.button>

          {/* Secondary button */}
          <motion.button
            className="group relative px-10 py-5 border-2 border-cyan-400 rounded-full font-bold text-xl backdrop-blur-sm overflow-hidden"
            whileHover={{ 
              scale: 1.1, 
              borderColor: '#8b5cf6',
              boxShadow: '0 0 30px rgba(139, 92, 246, 0.6)'
            }}
            whileTap={{ scale: 0.9 }}
          >
            {/* Animated background */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20"
              initial={{ x: '-100%' }}
              whileHover={{ x: '100%' }}
              transition={{ duration: 0.6 }}
            />
            
            <span className="relative z-10 flex items-center gap-3 text-white">
              <motion.div
                animate={{ 
                  rotateY: [0, 180, 360],
                  scale: [1, 1.2, 1]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Code className="w-6 h-6" />
              </motion.div>
              Explore Code
            </span>
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer"
        onClick={scrollToProjects}
        animate={{ y: [0, 15, 0], scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="flex flex-col items-center">
          <span className="text-sm text-gray-400 mb-2">Scroll to explore</span>
          <ArrowDown className="w-6 h-6 text-white" />
        </div>
      </motion.div>
    </section>
  );
}