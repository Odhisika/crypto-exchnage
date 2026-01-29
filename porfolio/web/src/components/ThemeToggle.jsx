'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Moon } from 'lucide-react';

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Ensure dark mode is applied
    document.documentElement.classList.add('dark');
  }, []);

  if (!mounted) {
    return <div className="w-10 h-10 rounded-full bg-gray-700 animate-pulse" />;
  }

  return (
    <motion.div
      className="relative w-10 h-10 rounded-full bg-gradient-to-r from-slate-700 to-slate-800 shadow-lg overflow-hidden"
      whileHover={{ scale: 1.1, rotate: 15 }}
      whileTap={{ scale: 0.9 }}
      animate={{
        boxShadow: [
          '0 0 0px rgba(59, 130, 246, 0)',
          '0 0 20px rgba(59, 130, 246, 0.3)',
          '0 0 0px rgba(59, 130, 246, 0)'
        ],
      }}
      transition={{ duration: 3, repeat: Infinity }}
    >
      {/* Background gradient animation */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500"
        animate={{
          background: [
            'linear-gradient(45deg, #3b82f6, #8b5cf6)',
            'linear-gradient(225deg, #8b5cf6, #ec4899)',
            'linear-gradient(45deg, #ec4899, #3b82f6)',
            'linear-gradient(45deg, #3b82f6, #8b5cf6)'
          ],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {/* Icon container */}
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        <motion.div
          initial={{ scale: 0, rotate: 90 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
          <Moon className="w-5 h-5 text-blue-600" />
        </motion.div>
      </div>

      {/* Hover effect */}
      <motion.div
        className="absolute inset-0 bg-black/20"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
      />
    </motion.div>
  );
}