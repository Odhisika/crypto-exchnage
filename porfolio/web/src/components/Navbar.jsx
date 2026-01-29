'use client';
import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', '100vh start'],
  });

  // Scroll-based shadow opacity
  const shadowOpacity = useTransform(scrollYProgress, [0, 0.1], [0, 0.3]);

  const navLinks = [
    { href: '#projects', label: 'Projects' },
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <motion.header
      ref={ref}
      className="sticky top-0 z-50 w-full bg-background/40 backdrop-blur-xl border-b border-white/10  overflow-hidden"
      style={{
        boxShadow: useTransform(
          shadowOpacity,
          (value) => `0 4px 20px rgba(0, 0, 0, ${value})`
        ),
      }}
    >
      {/* Glowing border effect with moving lights */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.5), transparent) 0% 0% / 300% 100%,
            linear-gradient(270deg, transparent, rgba(147, 51, 234, 0.5), transparent) 100% 100% / 300% 100%
          `,
          animation: 'glowMove 8s linear infinite',
        }}
      />
      <style jsx>{`
        @keyframes glowMove {
          0% {
            background-position: 0% 0%, 100% 100%;
          }
          50% {
            background-position: 300% 0%, -200% 100%;
          }
          100% {
            background-position: 0% 0%, 100% 100%;
          }
        }
      `}</style>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 relative z-10">
        {/* Animated Logo */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          whileHover={{ scale: 1.05, color: '#60a5fa' }}
        >
          <Link href="#" className="font-bold text-lg bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Francis.dev
          </Link>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="hidden sm:flex items-center gap-8 text-sm">
          {navLinks.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              className="relative text-muted-foreground hover:text-foreground"
              whileHover={{ scale: 1.1, color: '#93c5fd' }}
              transition={{ duration: 0.3 }}
            >
              {link.label}
              <motion.span
                className="absolute left-0 bottom-[-4px] w-full h-[2px] bg-gradient-to-r from-blue-500 to-purple-600"
                initial={{ scaleX: 0, originX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              />
            </motion.a>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <motion.button
          className="sm:hidden text-foreground"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </motion.button>

        {/* Desktop Right Section */}
        <div className="hidden sm:flex items-center gap-4">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 15 }}
            transition={{ duration: 0.3 }}
          >
            <ThemeToggle />
          </motion.div>
          <motion.a
            href="#contact"
            className="inline-flex h-10 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-6 text-sm font-medium text-white shadow-lg hover:shadow-blue-500/50"
            whileHover={{
              scale: 1.05,
              rotateX: 10,
              rotateY: 10,
              boxShadow: '0 0 20px rgba(59, 130, 246, 0.8)',
            }}
            whileTap={{ scale: 0.95 }}
          >
            Hire Me
          </motion.a>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.nav
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: isMenuOpen ? 'auto' : 0, opacity: isMenuOpen ? 1 : 0 }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
        className="sm:hidden bg-background/90 backdrop-blur-xl border-t border-white/10 overflow-hidden"
      >
        <div className="flex flex-col items-center gap-4 py-4">
          {navLinks.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              className="text-lg text-muted-foreground hover:text-foreground"
              whileHover={{ scale: 1.1, color: '#93c5fd' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </motion.a>
          ))}
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <ThemeToggle />
          </motion.div>
          <motion.a
            href="#contact"
            className="inline-flex h-10 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-6 text-sm font-medium text-white shadow-lg hover:shadow-blue-500/50"
            whileHover={{
              scale: 1.05,
              rotateX: 10,
              rotateY: 10,
              boxShadow: '0 0 20px rgba(59, 130, 246, 0.8)',
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMenuOpen(false)}
          >
            Hire Me
          </motion.a>
        </div>
      </motion.nav>
    </motion.header>
  );
}