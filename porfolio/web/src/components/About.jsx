'use client';
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Coffee, Heart, Rocket } from 'lucide-react';

export default function About() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Adjusted transformations for profile picture only
  const imageX = useTransform(scrollYProgress, [0, 0.8, 1], ["0%", "-50%", "-50%"]); // Reduced movement
  const imageY = useTransform(scrollYProgress, [0, 0.8, 1], ["0%", "-20%", "-20%"]);
  const imageRotate = useTransform(scrollYProgress, [0, 0.8, 1], [0, -10, -10]); // Reduced rotation
  const imageOpacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 0.8, 0.8]); // Higher opacity

  return (
    <section ref={containerRef} className="py-32 px-6 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Profile section with animation on image only */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image with smoother, less extreme animation */}
          <motion.div
            className="relative"
            style={{
              x: imageX,
              y: imageY,
              rotate: imageRotate,
              opacity: imageOpacity,
            }}
          >
            <motion.div
              className="w-80 h-80 mx-auto relative"
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-xl opacity-50" />
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/20 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&q=80"
                  alt="Developer"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Static content (no animations) */}
          <div className="space-y-6">
            <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              About Me
            </h2>

            <p className="text-xl text-gray-300 leading-relaxed">
              I'm a passionate developer who thrives on turning complex problems into elegant solutions. 
              With over 5 years of experience, I've worked with startups and Fortune 500 companies to 
              build applications that make a real difference.
            </p>

            <p className="text-lg text-gray-400">
              When I'm not coding, you'll find me exploring new technologies, contributing to open source, 
              or sharing knowledge with the developer community.
            </p>

            {/* Static stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              {[
                { icon: Coffee, number: '500+', label: 'Cups of Coffee' },
                { icon: Heart, number: '50+', label: 'Happy Clients' },
                { icon: Rocket, number: '100+', label: 'Projects Launched' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <stat.icon className="w-8 h-8 mx-auto mb-2 text-blue-400" />
                  <div className="text-2xl font-bold text-white">{stat.number}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}