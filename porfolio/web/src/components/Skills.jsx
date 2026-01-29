
'use client';
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Code, Smartphone, Palette, Database, Cloud, Zap } from 'lucide-react';

// Pre-generate particle configurations
const particleConfigs = Array.from({ length: 20 }).map(() => ({
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  duration: 3 + Math.random() * 2,
  delay: Math.random() * 2,
}));

const skills = [
  { icon: Code, name: 'Frontend Development', level: 95, color: 'from-blue-400 to-blue-600' },
  { icon: Smartphone, name: 'Mobile Development', level: 90, color: 'from-green-400 to-green-600' },
  { icon: Database, name: 'Backend Systems', level: 88, color: 'from-purple-400 to-purple-600' },
  { icon: Palette, name: 'UI/UX Design', level: 85, color: 'from-pink-400 to-pink-600' },
  { icon: Cloud, name: 'Cloud Architecture', level: 82, color: 'from-cyan-400 to-cyan-600' },
  { icon: Zap, name: 'Performance Optimization', level: 92, color: 'from-yellow-400 to-yellow-600' },
];

export default function Skills() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Pre-calculate transforms at the top level
  const titleY = useTransform(scrollYProgress, [0, 0.5, 1], ["0%", "0%", "100%"]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1, 0]);

  // Create exit transforms for each skill
  const skillExits = [
    {
      x: useTransform(scrollYProgress, [0.3, 1], ["0%", "-200%"]),
      y: useTransform(scrollYProgress, [0.3, 1], ["0%", "-150%"]),
      rotate: useTransform(scrollYProgress, [0.3, 1], [0, -180])
    },
    {
      x: useTransform(scrollYProgress, [0.3, 1], ["0%", "200%"]),
      y: useTransform(scrollYProgress, [0.3, 1], ["0%", "-100%"]),
      rotate: useTransform(scrollYProgress, [0.3, 1], [0, 180])
    },
    {
      x: useTransform(scrollYProgress, [0.3, 1], ["0%", "-150%"]),
      y: useTransform(scrollYProgress, [0.3, 1], ["0%", "200%"]),
      rotate: useTransform(scrollYProgress, [0.3, 1], [0, 270])
    },
    {
      x: useTransform(scrollYProgress, [0.3, 1], ["0%", "250%"]),
      y: useTransform(scrollYProgress, [0.3, 1], ["0%", "150%"]),
      rotate: useTransform(scrollYProgress, [0.3, 1], [0, -270])
    },
    {
      x: useTransform(scrollYProgress, [0.3, 1], ["0%", "-300%"]),
      y: useTransform(scrollYProgress, [0.3, 1], ["0%", "-50%"]),
      rotate: useTransform(scrollYProgress, [0.3, 1], [0, 360])
    },
    {
      x: useTransform(scrollYProgress, [0.3, 1], ["0%", "180%"]),
      y: useTransform(scrollYProgress, [0.3, 1], ["0%", "250%"]),
      rotate: useTransform(scrollYProgress, [0.3, 1], [0, -360])
    },
  ];

  const skillOpacity = useTransform(scrollYProgress, [0.3, 0.7, 1], [1, 0.5, 0]);

  // Background particles transforms
  const particleTransforms = Array.from({ length: 20 }).map(() => ({
    x: useTransform(scrollYProgress, [0, 1], [`${Math.random() * 200 - 100}px`, `${Math.random() * 400 - 200}px`]),
    y: useTransform(scrollYProgress, [0, 1], [`${Math.random() * 200 - 100}px`, `${Math.random() * 400 - 200}px`]),
  }));

  return (
    <section ref={containerRef} className="py-32 px-6 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Animated background particles */}
      {particleConfigs.map((config, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-blue-500/30 rounded-full"
          style={{
            left: config.left,
            top: config.top,
            x: particleTransforms[i].x,
            y: particleTransforms[i].y,
          }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: config.duration,
            repeat: Infinity,
            delay: config.delay,
          }}
        />
      ))}

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Title that moves differently */}
        <motion.div
          className="text-center mb-20"
          style={{
            y: titleY,
            opacity: titleOpacity,
          }}
        >
          <h2 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
        </motion.div>

        {/* Skills that scatter in different directions */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => {
            const exitTransform = skillExits[index % skillExits.length];

            return (
              <motion.div
                key={skill.name}
                className="group relative p-6 bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl border border-gray-700/50 backdrop-blur-sm"
                initial={{ 
                  opacity: 0, 
                  y: 100,
                  scale: 0.8,
                  rotate: Math.random() * 20 - 10
                }}
                whileInView={{ 
                  opacity: 1, 
                  y: 0,
                  scale: 1,
                  rotate: 0
                }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.1,
                  ease: 'easeOut'
                }}
                style={{
                  x: exitTransform.x,
                  y: exitTransform.y,
                  rotate: exitTransform.rotate,
                  opacity: skillOpacity,
                }}
                whileHover={{ 
                  scale: 1.05,
                  y: -10,
                  transition: { duration: 0.3 }
                }}
              >
                {/* Background glow on hover */}
                <div className={`absolute inset-0 bg-gradient-to-r ${skill.color} opacity-0 group-hover:opacity-20 rounded-2xl transition-opacity duration-300`} />
                
                {/* Icon */}
                <motion.div
                  className="relative z-10 mb-4"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className={`w-16 h-16 bg-gradient-to-r ${skill.color} rounded-xl flex items-center justify-center shadow-lg`}>
                    <skill.icon className="w-8 h-8 text-white" />
                  </div>
                </motion.div>

                {/* Skill name */}
                <h3 className="text-xl font-bold mb-4 relative z-10">{skill.name}</h3>

                {/* Progress bar */}
                <div className="relative z-10">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-400">Proficiency</span>
                    <span className="text-sm font-bold">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                    <motion.div
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
                    />
                  </div>
                </div>

                {/* Floating particles around the card */}
                <motion.div
                  className="absolute -top-2 -right-2 w-4 h-4 bg-blue-400 rounded-full opacity-60"
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0.6, 1, 0.6],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.3,
                  }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
