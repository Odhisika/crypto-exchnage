'use client'
'use client'
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ExternalLink, Github, Zap } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Neural Dashboard',
    description: 'AI-powered analytics platform with real-time data visualization',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop&q=80',
    tags: ['React', 'D3.js', 'Python', 'TensorFlow'],
    color: 'from-blue-500 to-cyan-400',
  },
  {
    id: 2,
    title: 'Crypto Exchange',
    description: 'High-frequency trading platform with advanced security',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&h=400&fit=crop&q=80',
    tags: ['Next.js', 'WebSocket', 'Blockchain', 'Redis'],
    color: 'from-purple-500 to-pink-400',
  },
  {
    id: 3,
    title: 'AR Fashion App',
    description: 'Virtual try-on experience using augmented reality',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop&q=80',
    tags: ['React Native', 'ARKit', 'Three.js', 'Firebase'],
    color: 'from-green-500 to-emerald-400',
  },
  {
    id: 4,
    title: 'Space Explorer',
    description: 'Interactive 3D visualization of our solar system',
    image: 'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=600&h=400&fit=crop&q=80',
    tags: ['Three.js', 'WebGL', 'NASA API', 'GSAP'],
    color: 'from-indigo-500 to-purple-400',
  },
];

export default function Projects() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Pre-calculate all transforms at the top level
  const titleY = useTransform(scrollYProgress, [0, 0.3, 1], ["0%", "0%", "-200%"]);
  const titleX = useTransform(scrollYProgress, [0, 0.3, 1], ["0%", "0%", "-100%"]);
  const titleRotate = useTransform(scrollYProgress, [0, 0.3, 1], [0, 0, -45]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [1, 1, 0.5, 0]);

  // Exit directions for each project
  const exitDirections = [
    { x: useTransform(scrollYProgress, [0.5, 1], ["0%", "150%"]), y: useTransform(scrollYProgress, [0.5, 1], ["0%", "-100%"]) },
    { x: useTransform(scrollYProgress, [0.5, 1], ["0%", "-150%"]), y: useTransform(scrollYProgress, [0.5, 1], ["0%", "-100%"]) },
    { x: useTransform(scrollYProgress, [0.5, 1], ["0%", "150%"]), y: useTransform(scrollYProgress, [0.5, 1], ["0%", "100%"]) },
    { x: useTransform(scrollYProgress, [0.5, 1], ["0%", "-150%"]), y: useTransform(scrollYProgress, [0.5, 1], ["0%", "100%"]) },
  ];

  const projectRotates = [
    useTransform(scrollYProgress, [0.5, 1], [0, 180]),
    useTransform(scrollYProgress, [0.5, 1], [0, -180]),
    useTransform(scrollYProgress, [0.5, 1], [0, 270]),
    useTransform(scrollYProgress, [0.5, 1], [0, -270]),
  ];

  const projectOpacity = useTransform(scrollYProgress, [0.5, 0.8, 1], [1, 0.5, 0]);

  return (
    <section ref={containerRef} id="projects" className="py-32 px-6 relative min-h-screen">
      {/* Title that flies away */}
      <motion.div
        className="text-center mb-20"
        style={{
          y: titleY,
          x: titleX,
          rotate: titleRotate,
          opacity: titleOpacity,
        }}
      >
        <h2 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
          Featured Work
        </h2>
        <p className="text-xl text-gray-400 mt-4">Projects that define the future</p>
      </motion.div>

      {/* Projects grid with flying animations */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => {
          // Initial entrance directions
          const directions = [
            { x: [-100, 0], y: [-50, 0] }, // From top-left
            { x: [100, 0], y: [-50, 0] },  // From top-right  
            { x: [-100, 0], y: [50, 0] },  // From bottom-left
            { x: [100, 0], y: [50, 0] }    // From bottom-right
          ];

          const direction = directions[index % 4];
          const exitTransforms = exitDirections[index % 4];
          const rotateTransform = projectRotates[index % 4];

          return (
            <motion.div
              key={project.id}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 to-black border border-gray-800"
              initial={{ 
                x: direction.x[0], 
                y: direction.y[0], 
                opacity: 0,
                scale: 0.8,
                rotate: index % 2 === 0 ? -10 : 10
              }}
              whileInView={{ 
                x: direction.x[1], 
                y: direction.y[1], 
                opacity: 1,
                scale: 1,
                rotate: 0
              }}
              transition={{ 
                duration: 1, 
                delay: index * 0.2,
                ease: 'easeOut'
              }}
              style={{
                x: exitTransforms.x,
                y: exitTransforms.y,
                rotate: rotateTransform,
                opacity: projectOpacity,
              }}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
            >
              {/* Background glow */}
              <div className={`absolute inset-0 bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
              
              {/* Project image */}
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />
                
                {/* Floating action buttons */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <motion.button
                    className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <ExternalLink className="w-4 h-4" />
                  </motion.button>
                  <motion.button
                    className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Github className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>

              {/* Project content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <motion.span
                      key={tag}
                      className="px-3 py-1 bg-white/10 rounded-full text-sm font-medium"
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 + tagIndex * 0.05 }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Lightning bolt effect on hover */}
              <motion.div
                className="absolute top-2 left-2 opacity-0 group-hover:opacity-100"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <Zap className="w-6 h-6 text-yellow-400" />
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
