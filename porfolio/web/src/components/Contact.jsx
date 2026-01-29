'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';

// Pre-generate particle configurations for SSR compatibility
const particleConfigs = Array.from({ length: 10 }).map(() => ({
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  size: Math.random() * 15 + 5,
  duration: 3 + Math.random() * 4,
  delay: Math.random() * 2,
  hue: Math.random() * 360,
}));

export default function Contact() {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for the field when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // Basic validation
  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setIsSubmitting(true);
    // Simulate form submission (replace with API call)
    setTimeout(() => {
      console.log('Form submitted:', formData);
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  // Split heading text into letters for staggered animation
  const headingText = "Let’s build something great".split('');
  const paragraphText = "I’m available for freelance and full-time roles. Reach out and I’ll reply soon.".split('');

  return (
    <section id="contact" className="container mx-auto px-6 py-20 relative overflow-hidden bg-background/20 backdrop-blur-xl rounded-xl border border-white/10">
      {/* Animated background with subtle particles */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            'linear-gradient(135deg, rgba(30, 58, 138, 0.1), rgba(147, 51, 234, 0.1))',
            'linear-gradient(135deg, rgba(255, 51, 102, 0.2), rgba(0, 255, 255, 0.2))',
            'linear-gradient(135deg, rgba(30, 58, 138, 0.1), rgba(147, 51, 234, 0.1))',
          ],
        }}
        transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
      />
      {particleConfigs.map((config, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute rounded-full"
          style={{
            left: config.left,
            top: config.top,
            width: config.size,
            height: config.size,
            background: `hsl(${config.hue}, 70%, 50%)`,
            boxShadow: `0 0 15px hsla(${config.hue}, 70%, 50%, 0.3)`,
            filter: 'blur(5px)',
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.5, 0.8, 0.5],
            y: [0, 20, 0],
          }}
          transition={{
            duration: config.duration,
            repeat: Infinity,
            delay: config.delay,
            ease: 'easeInOut',
          }}
        />
      ))}

      <div className="mx-auto max-w-2xl text-center relative z-10">
        {/* Animated heading with glitch effect */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-4xl font-semibold tracking-tight bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent relative"
        >
          {headingText.map((letter, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{
                textShadow: [
                  '0 0 8px rgba(255,255,255,0.8)',
                  '2px 2px 10px rgba(255,0,0,0.5), -2px -2px 10px rgba(0,255,255,0.5)',
                  '0 0 8px rgba(255,255,255,0.8)',
                ],
                transition: { duration: 0.3, repeat: Infinity, repeatType: 'mirror' },
              }}
            >
              {letter === ' ' ? '\u00A0' : letter}
            </motion.span>
          ))}
          <span className="absolute inset-0 text-blue-400 opacity-20 mix-blend-overlay translate-x-1 translate-y-1">
            Let’s build something great
          </span>
          <span className="absolute inset-0 text-pink-400 opacity-20 mix-blend-overlay -translate-x-1 -translate-y-1">
            Let’s build something great
          </span>
        </motion.h2>

        {/* Animated paragraph with letter stagger */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-3 text-muted-foreground"
        >
          {paragraphText.map((letter, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.02 }}
            >
              {letter === ' ' ? '\u00A0' : letter}
            </motion.span>
          ))}
        </motion.p>

        {/* Contact Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          onSubmit={handleSubmit}
          className="mt-8 max-w-lg mx-auto space-y-4"
        >
          <motion.div
            className="relative"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              className={`w-full p-3 rounded-lg bg-background/10 border ${errors.name ? 'border-red-500' : 'border-white/20'} text-foreground focus:outline-none focus:border-blue-500 transition-all duration-300`}
            />
            {errors.name && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-red-500 text-sm mt-1"
              >
                {errors.name}
              </motion.p>
            )}
            <motion.div
              className="absolute inset-0 pointer-events-none border border-blue-500/50 rounded-lg"
              animate={{ borderColor: ['rgba(59,130,246,0.5)', 'rgba(147,51,234,0.5)', 'rgba(59,130,246,0.5)'] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </motion.div>

          <motion.div
            className="relative"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              className={`w-full p-3 rounded-lg bg-background/10 border ${errors.email ? 'border-red-500' : 'border-white/20'} text-foreground focus:outline-none focus:border-blue-500 transition-all duration-300`}
            />
            {errors.email && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-red-500 text-sm mt-1"
              >
                {errors.email}
              </motion.p>
            )}
            <motion.div
              className="absolute inset-0 pointer-events-none border border-blue-500/50 rounded-lg"
              animate={{ borderColor: ['rgba(59,130,246,0.5)', 'rgba(147,51,234,0.5)', 'rgba(59,130,246,0.5)'] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </motion.div>

          <motion.div
            className="relative"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              rows="4"
              className={`w-full p-3 rounded-lg bg-background/10 border ${errors.message ? 'border-red-500' : 'border-white/20'} text-foreground focus:outline-none focus:border-blue-500 transition-all duration-300`}
            />
            {errors.message && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-red-500 text-sm mt-1"
              >
                {errors.message}
              </motion.p>
            )}
            <motion.div
              className="absolute inset-0 pointer-events-none border border-blue-500/50 rounded-lg"
              animate={{ borderColor: ['rgba(59,130,246,0.5)', 'rgba(147,51,234,0.5)', 'rgba(59,130,246,0.5)'] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </motion.div>

          <motion.button
            type="submit"
            disabled={isSubmitting}
            className={`w-full h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium flex items-center justify-center relative overflow-hidden ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
            whileHover={{
              scale: 1.05,
              rotateX: 10,
              rotateY: 10,
              boxShadow: '0 0 20px rgba(59, 130, 246, 0.8)',
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            {isSubmitting ? 'Sending...' : 'Send Message'}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              whileHover={{
                scale: [1, 2, 0],
                opacity: [0, 1, 0],
                background: 'radial-gradient(circle, rgba(255,255,255,0.5) 0%, transparent 70%)',
                transition: { duration: 0.5 },
              }}
            />
          </motion.button>
        </motion.form>

        {/* Contact Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-6 flex items-center justify-center gap-4"
        >
          <motion.a
            href="mailto:you@email.com"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-6 text-sm font-medium text-white shadow-lg relative overflow-hidden"
            whileHover={{
              scale: 1.05,
              rotateX: 10,
              rotateY: 10,
              boxShadow: '0 0 20px rgba(59, 130, 246, 0.8)',
            }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              initial={{ rotate: 0 }}
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <Mail className="h-5 w-5" />
            </motion.div>
            Email me
            <motion.div
              className="absolute inset-0 pointer-events-none"
              whileHover={{
                scale: [1, 2, 0],
                opacity: [0, 1, 0],
                background: 'radial-gradient(circle, rgba(255,255,255,0.5) 0%, transparent 70%)',
                transition: { duration: 0.5 },
              }}
            />
          </motion.a>

          <motion.a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-background/10 px-6 text-sm font-medium text-foreground shadow-lg relative overflow-hidden"
            whileHover={{
              scale: 1.05,
              rotateX: 10,
              rotateY: 10,
              boxShadow: '0 0 20px rgba(59, 130, 246, 0.8)',
            }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              initial={{ rotate: 0 }}
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <Github className="h-5 w-5" />
            </motion.div>
            GitHub
            <motion.div
              className="absolute inset-0 pointer-events-none"
              whileHover={{
                scale: [1, 2, 0],
                opacity: [0, 1, 0],
                background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)',
                transition: { duration: 0.5 },
              }}
            />
          </motion.a>

          <motion.a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-background/10 px-6 text-sm font-medium text-foreground shadow-lg relative overflow-hidden"
            whileHover={{
              scale: 1.05,
              rotateX: 10,
              rotateY: 10,
              boxShadow: '0 0 20px rgba(59, 130, 246, 0.8)',
            }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              initial={{ rotate: 0 }}
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <Linkedin className="h-5 w-5" />
            </motion.div>
            LinkedIn
            <motion.div
              className="absolute inset-0 pointer-events-none"
              whileHover={{
                scale: [1, 2, 0],
                opacity: [0, 1, 0],
                background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)',
                transition: { duration: 0.5 },
              }}
            />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}