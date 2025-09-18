"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
];

const socialLinks = [
  { label: "Twitter", href: "#", icon: "𝕏", color: "from-gray-800 to-black" },
  { label: "Instagram", href: "#", icon: "📷", color: "from-pink-500 to-purple-600" },
  { label: "Facebook", href: "#", icon: "f", color: "from-blue-600 to-blue-800" },
  { label: "LinkedIn", href: "#", icon: "in", color: "from-blue-500 to-blue-700" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    alert("Thanks for subscribing! 🎉");
    setEmail("");
    setIsSubmitting(false);
  };

  return (
    <footer className="relative mt-32 bg-gradient-to-br from-gray-50 to-white border-t border-gray-100 overflow-hidden">
      {/* Enhanced animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Enhanced floating particles with varied movements */}
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute rounded-full"
            style={{
              width: `${1 + Math.random() * 3}px`,
              height: `${1 + Math.random() * 3}px`,
              left: `${10 + (i * 3)}%`,
              top: `${20 + (i * 3)}%`,
            }}
            initial={{
              background: i % 4 === 0 ? '#3B82F6' : 
                         i % 4 === 1 ? '#EF4444' : 
                         i % 4 === 2 ? '#8B5CF6' : '#FFFFFF',
              opacity: 0.3 + Math.random() * 0.4,
            }}
            animate={{
              x: [0, Math.random() * 300 - 150, Math.random() * 200 - 100, 0],
              y: [0, Math.random() * 200 - 100, Math.random() * 150 - 75, 0],
              scale: [1, 1.5 + Math.random() * 1, 0.8 + Math.random() * 0.7, 1],
              opacity: [0.3, 0.9, 0.4, 0.3],
              rotate: [0, 180 * Math.random(), 360, 0],
            }}
            transition={{
              duration: 8 + Math.random() * 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
          />
        ))}

        {/* Animated gradient orbs with enhanced movement */}
        <motion.div
          className="absolute top-1/4 left-1/5 w-48 h-48 rounded-full bg-gradient-to-r from-blue-400/25 to-indigo-400/25 blur-3xl"
          animate={{
            scale: [1, 1.4, 0.9, 1.2, 1],
            opacity: [0.2, 0.5, 0.3, 0.6, 0.2],
            x: [0, 60, -40, 30, 0],
            y: [0, -30, 40, -20, 0],
            rotate: [0, 90, 180, 270, 360],
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "easeInOut",
            times: [0, 0.25, 0.5, 0.75, 1]
          }}
        />

        <motion.div
          className="absolute bottom-1/3 right-1/4 w-56 h-56 rounded-full bg-gradient-to-r from-red-400/20 to-pink-400/20 blur-3xl"
          animate={{
            scale: [1, 0.7, 1.5, 0.8, 1],
            opacity: [0.15, 0.4, 0.2, 0.5, 0.15],
            x: [0, -50, 70, -30, 0],
            y: [0, 50, -35, 25, 0],
            rotate: [0, -120, 240, -180, 360],
          }}
          transition={{ 
            duration: 18, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 2
          }}
        />

        <motion.div
          className="absolute top-2/3 left-1/2 w-40 h-40 rounded-full bg-gradient-to-r from-purple-400/25 to-blue-400/25 blur-2xl"
          animate={{
            scale: [1, 1.3, 0.6, 1.1, 1],
            opacity: [0.2, 0.6, 0.3, 0.4, 0.2],
            x: [0, 40, -60, 20, 0],
            y: [0, -40, 30, -15, 0],
          }}
          transition={{ 
            duration: 15, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 4
          }}
        />

        {/* Animated lines/connections */}
        <motion.div
          className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-blue-400/30 to-transparent"
          animate={{
            opacity: [0, 0.6, 0],
            scaleX: [0, 1, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Enhanced Brand Section */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 30, rotateX: 20 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="mb-8">
              <motion.div
                className="relative group mb-6"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <motion.h3 
                  className="text-3xl font-bold accent-gradient-text"
                  animate={{
                    textShadow: [
                      "0 0 0px rgba(59, 130, 246, 0)",
                      "0 0 10px rgba(59, 130, 246, 0.3)",
                      "0 0 20px rgba(239, 68, 68, 0.2)",
                      "0 0 10px rgba(59, 130, 246, 0.3)",
                      "0 0 0px rgba(59, 130, 246, 0)"
                    ]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  Eventify
                </motion.h3>
                
                {/* Floating sparkles around brand name */}
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={`sparkle-${i}`}
                    className="absolute text-blue-400 text-sm pointer-events-none"
                    style={{
                      left: `${20 + (i * 15)}%`,
                      top: `${10 + (i * 8)}%`,
                    }}
                    animate={{
                      scale: [0, 1.2, 0],
                      opacity: [0, 1, 0],
                      rotate: [0, 180, 360],
                    }}
                    transition={{
                      duration: 2 + Math.random() * 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.3,
                    }}
                  >
                    ✨
                  </motion.div>
                ))}
              </motion.div>
              
              <motion.p 
                className="text-[var(--content-text)] text-sm leading-relaxed max-w-sm"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 }}
                animate={{
                  filter: ["blur(0px)", "blur(0.5px)", "blur(0px)"]
                }}
                whileHover={{
                  filter: "blur(0px)",
                  transition: { duration: 0.3 }
                }}
              >
                We craft unforgettable experiences for weddings, corporate events, concerts, and parties. 
                Every moment matters, every detail counts.
              </motion.p>
            </div>
            
            {/* Enhanced Social Icons with advanced animations */}
            <motion.div 
              className="flex items-center gap-4"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              {socialLinks.map((social, index) => (
                <motion.div
                  key={social.label}
                  className="relative"
                  initial={{ opacity: 0, scale: 0, rotate: -180 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.15,
                    type: "spring",
                    stiffness: 200,
                    damping: 15
                  }}
                >
                  <motion.a
                    href={social.href}
                    aria-label={social.label}
                    className={`relative w-14 h-14 rounded-full bg-gradient-to-r ${social.color} text-white text-lg font-bold shadow-lg overflow-hidden group cursor-pointer`}
                    whileHover={{ 
                      scale: 1.15, 
                      rotate: 10,
                      y: -4,
                      boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
                    }}
                    whileTap={{ scale: 0.9, rotate: -5 }}
                    animate={{
                      y: [0, -2, 0],
                    }}
                    transition={{
                      y: {
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.5,
                      }
                    }}
                  >
                    <div className="absolute inset-0 grid place-items-center z-10">
                      <motion.span
                        className="text-xl"
                        animate={{ 
                          rotateY: [0, 360],
                          scale: [1, 1.1, 1]
                        }}
                        transition={{
                          rotateY: { duration: 4, repeat: Infinity, ease: "linear" },
                          scale: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: index * 0.3 }
                        }}
                      >
                        {social.icon}
                      </motion.span>
                    </div>
                    
                    {/* Enhanced hover effect with gradient */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 rounded-full"
                      initial={{ scale: 0, opacity: 0 }}
                      whileHover={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                    
                    {/* Enhanced ripple effect */}
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-white/40"
                      animate={{
                        scale: [1, 1.4, 1],
                        opacity: [0.8, 0, 0.8],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.4,
                      }}
                    />
                    
                    {/* Orbiting particles */}
                    <motion.div
                      className="absolute w-1 h-1 bg-white/80 rounded-full"
                      animate={{
                        rotate: [0, 360],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "linear",
                        delay: index * 0.2,
                      }}
                      style={{
                        transformOrigin: "28px 28px",
                        left: "20px",
                        top: "8px",
                      }}
                    />
                    
                    {/* Shine effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full rounded-full transition-transform duration-700"
                      initial={false}
                    />
                  </motion.a>
                  
                  {/* Floating label on hover */}
                  <motion.div
                    className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-sm px-2 py-1 rounded opacity-0 pointer-events-none whitespace-nowrap"
                    whileHover={{ opacity: 1, y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    {social.label}
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Quick Links */}
          <motion.nav
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold accent-gradient-text mb-6">Quick Links</h4>
            <ul className="space-y-3" role="list">
              {links.map((link, index) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <Link 
                    href={link.href}
                    className="inline-flex items-center gap-2 text-[var(--content-text)] hover:text-accent-blue transition-colors duration-300 group"
                  >
                    <motion.span
                      className="w-1 h-1 rounded-full bg-gradient-to-r from-blue-400 to-purple-400"
                      whileHover={{ scale: 2, x: 4 }}
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                      {link.label}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.nav>

          {/* Contact Info */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-lg font-semibold accent-gradient-text mb-6">Get in Touch</h4>
            <div className="space-y-4 text-sm text-[var(--content-text)]">
              <motion.div 
                className="flex items-center gap-3 group"
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-500/10 to-purple-500/10 grid place-items-center group-hover:from-blue-500/20 group-hover:to-purple-500/20 transition-all duration-300">
                  📧
                </div>
                <span>hello@eventify.com</span>
              </motion.div>
              
              <motion.div 
                className="flex items-center gap-3 group"
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-500/10 to-purple-500/10 grid place-items-center group-hover:from-blue-500/20 group-hover:to-purple-500/20 transition-all duration-300">
                  📞
                </div>
                <span>+1 (555) 123-4567</span>
              </motion.div>
              
              <motion.div 
                className="flex items-center gap-3 group"
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-500/10 to-purple-500/10 grid place-items-center group-hover:from-blue-500/20 group-hover:to-purple-500/20 transition-all duration-300">
                  📍
                </div>
                <span>New York, NY 10001</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Enhanced Newsletter Section */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            <motion.h4 
              className="text-lg font-semibold accent-gradient-text mb-6"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              Newsletter
            </motion.h4>
            
            <motion.p 
              className="text-sm text-gray-500 mb-6"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Get updates on upcoming events and exclusive offers.
            </motion.p>
            
            <form className="space-y-4" onSubmit={handleSubmit}>
              <motion.div 
                className="relative group"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <motion.input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300 transition-all duration-300"
                  placeholder="your@email.com"
                  whileFocus={{ 
                    scale: 1.03,
                    borderColor: "#3B82F6",
                    boxShadow: "0 0 0 4px rgba(59, 130, 246, 0.1)"
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                />
                
                {/* Animated border gradient */}
                <motion.div 
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-red-500/10 -z-10 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300"
                  animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                
                {/* Floating input indicator */}
                <motion.div
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-400 opacity-0 group-focus-within:opacity-100"
                  animate={{
                    x: [0, 3, 0],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  ✉️
                </motion.div>
              </motion.div>
              
              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold text-sm shadow-lg disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden relative group"
                whileHover={{ 
                  scale: 1.03, 
                  y: -2,
                  boxShadow: "0 10px 25px rgba(59, 130, 246, 0.3)"
                }}
                whileTap={{ scale: 0.97 }}
                animate={{
                  backgroundPosition: isSubmitting ? ["0% 50%", "100% 50%", "0% 50%"] : "0% 50%",
                }}
                transition={{ 
                  scale: { type: "spring", stiffness: 400, damping: 25 },
                  backgroundPosition: { duration: 2, repeat: isSubmitting ? Infinity : 0, ease: "linear" }
                }}
              >
                <motion.span 
                  className="relative z-10 flex items-center justify-center gap-2"
                  animate={isSubmitting ? {
                    opacity: [1, 0.7, 1],
                  } : {}}
                  transition={{
                    duration: 1,
                    repeat: isSubmitting ? Infinity : 0,
                    ease: "easeInOut"
                  }}
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      />
                      Subscribing...
                    </>
                  ) : (
                    <>
                      Subscribe
                      <motion.span
                        animate={{
                          x: [0, 3, 0],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        →
                      </motion.span>
                    </>
                  )}
                </motion.span>
                
                {/* Enhanced button shine effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                  initial={false}
                />
                
                {/* Pulsing border effect */}
                <motion.div
                  className="absolute inset-0 rounded-xl border-2 border-white/30"
                  animate={{
                    opacity: [0, 0.6, 0],
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </motion.button>
            </form>
            
            {/* Success animation elements */}
            <motion.div
              className="absolute -top-4 -right-4 pointer-events-none"
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: [0, 1.2, 1, 0],
                opacity: [0, 1, 1, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                repeatDelay: 5,
              }}
            >
              🎉
            </motion.div>
          </motion.div>
        </div>

        {/* Enhanced Bottom Border with advanced animations */}
        <motion.div
          className="mt-16 pt-8 border-t border-gray-200 relative"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {/* Animated border line */}
          <motion.div
            className="absolute top-0 left-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent"
            initial={{ width: "0%" }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
          />
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <motion.p 
              className="text-sm text-gray-400 flex items-center gap-2"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              © 2025 Eventify. All Rights Reserved. Made with 
              <motion.span
                className="text-red-500"
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  repeatDelay: 3,
                }}
              >
                ❤️
              </motion.span> 
              for unforgettable moments.
            </motion.p>
            
            <motion.div 
              className="flex items-center gap-6 text-sm text-gray-400"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <motion.div whileHover={{ scale: 1.05, color: "#3B82F6" }} transition={{ duration: 0.2 }}>
                <Link href="/privacy" className="hover:text-accent-blue transition-colors duration-300 relative group">
                  Privacy Policy
                  <motion.div
                    className="absolute -bottom-1 left-0 w-0 h-px bg-blue-400 group-hover:w-full transition-all duration-300"
                    initial={false}
                  />
                </Link>
              </motion.div>
              
              <motion.div 
                className="w-1 h-1 rounded-full bg-gray-300"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              <motion.div whileHover={{ scale: 1.05, color: "#3B82F6" }} transition={{ duration: 0.2 }}>
                <Link href="/terms" className="hover:text-accent-blue transition-colors duration-300 relative group">
                  Terms of Service
                  <motion.div
                    className="absolute -bottom-1 left-0 w-0 h-px bg-blue-400 group-hover:w-full transition-all duration-300"
                    initial={false}
                  />
                </Link>
              </motion.div>
            </motion.div>
          </div>
          
          {/* Floating "Back to top" indicator */}
          <motion.div
            className="absolute -top-6 right-0 opacity-30"
            animate={{
              y: [0, -5, 0],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <motion.button
              className="text-blue-400 text-sm hover:text-blue-600 transition-colors duration-300"
              whileHover={{ 
                scale: 1.1,
                y: -2
              }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              ↑ Top
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
}