"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const services = [
  {
    id: 1,
    title: "Wedding Events",
    description: "From intimate ceremonies to grand celebrations, we create magical wedding experiences that reflect your unique love story.",
    icon: "💒",
    features: ["Ceremony Planning", "Reception Design", "Vendor Coordination", "Bridal Support"],
    color: "from-pink-500 to-rose-500",
    bgColor: "from-pink-50 to-rose-50"
  },
  {
    id: 2,
    title: "Corporate Events",
    description: "Professional corporate gatherings that leave lasting impressions on your clients, employees, and stakeholders.",
    icon: "🏢",
    features: ["Conference Management", "Team Building", "Product Launches", "Awards Ceremonies"],
    color: "from-blue-500 to-indigo-500",
    bgColor: "from-blue-50 to-indigo-50"
  },
  {
    id: 3,
    title: "Birthday Parties",
    description: "Unforgettable birthday celebrations tailored to create joy and lasting memories for all ages.",
    icon: "🎂",
    features: ["Theme Planning", "Decoration Setup", "Entertainment", "Catering Service"],
    color: "from-yellow-500 to-orange-500",
    bgColor: "from-yellow-50 to-orange-50"
  },
  {
    id: 4,
    title: "Cultural Events",
    description: "Authentic cultural celebrations that honor traditions while creating modern, engaging experiences.",
    icon: "🎭",
    features: ["Festival Planning", "Cultural Shows", "Traditional Decor", "Authentic Cuisine"],
    color: "from-purple-500 to-violet-500",
    bgColor: "from-purple-50 to-violet-50"
  },
  {
    id: 5,
    title: "Concert & Shows",
    description: "Large-scale entertainment events with professional staging, sound, and crowd management.",
    icon: "🎵",
    features: ["Stage Design", "Sound Systems", "Lighting Setup", "Artist Coordination"],
    color: "from-green-500 to-emerald-500",
    bgColor: "from-green-50 to-emerald-50"
  },
  {
    id: 6,
    title: "Private Parties",
    description: "Exclusive private gatherings designed to create intimate and memorable experiences for your guests.",
    icon: "🍾",
    features: ["Venue Selection", "Custom Themes", "Premium Catering", "Personal Service"],
    color: "from-teal-500 to-cyan-500",
    bgColor: "from-teal-50 to-cyan-50"
  }
];

const processSteps = [
  {
    step: "01",
    title: "Consultation",
    description: "We start with understanding your vision, requirements, and budget to create the perfect event plan.",
    icon: "💬"
  },
  {
    step: "02", 
    title: "Planning",
    description: "Our team develops detailed timelines, vendor lists, and design concepts tailored to your needs.",
    icon: "📋"
  },
  {
    step: "03",
    title: "Coordination",
    description: "We manage all vendors, logistics, and timeline coordination to ensure seamless execution.",
    icon: "🤝"
  },
  {
    step: "04",
    title: "Execution",
    description: "On event day, our professional team handles everything so you can enjoy your special moment.",
    icon: "✨"
  }
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-200/20 to-pink-300/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            rotate: -360,
            scale: [1.1, 1, 1.1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-blue-200/20 to-indigo-300/20 rounded-full blur-3xl"
        />
      </div>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-pink-100 px-6 py-3 rounded-full mb-6 border border-purple-200/50"
            >
              <span className="text-2xl">🎉</span>
              <span className="text-base font-semibold text-purple-700">Professional Event Services</span>
            </motion.div>

            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-6"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent">
                Our Services
              </span>
            </motion.h1>
            
            <motion.p
              className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              From intimate gatherings to grand celebrations, we specialize in creating extraordinary experiences that exceed expectations and create lasting memories.
            </motion.p>

            <motion.div
              className="flex flex-wrap justify-center gap-8 mb-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <span className="flex items-center gap-2 text-base text-gray-600">
                <span className="text-lg">🏆</span>
                500+ Events Completed
              </span>
              <span className="flex items-center gap-2 text-base text-gray-600">
                <span className="text-lg">⭐</span>
                98% Client Satisfaction
              </span>
              <span className="flex items-center gap-2 text-base text-gray-600">
                <span className="text-lg">🎯</span>
                Expert Team
              </span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              What We Offer
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive event management services tailored to bring your vision to life with precision and creativity.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ 
                  y: -10,
                  boxShadow: "0 20px 40px -12px rgba(0,0,0,0.15)"
                }}
                className={`bg-gradient-to-br ${service.bgColor} rounded-3xl p-8 shadow-lg border border-white/70 backdrop-blur-sm hover:shadow-xl transition-all duration-300`}
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white text-2xl shadow-lg mb-6`}>
                  {service.icon}
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-base text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-base text-gray-700">
                      <span className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full bg-gradient-to-r ${service.color} text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300`}
                >
                  Learn More
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 backdrop-blur-sm relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Our Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We follow a proven 4-step process to ensure your event is flawlessly executed from concept to celebration.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center relative"
              >
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg mx-auto">
                    {step.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center text-white text-base font-bold shadow-lg">
                    {step.step}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-base text-gray-600 leading-relaxed">{step.description}</p>
                
                {index < processSteps.length - 1 && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.2 + 0.5 }}
                    className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-purple-300 to-pink-300 origin-left"
                  />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-white/90 backdrop-blur-md border border-white/30 rounded-3xl p-12 md:p-16 text-gray-900 shadow-2xl relative overflow-hidden">
              {/* Background Effects */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 via-white/80 to-blue-50/50 rounded-3xl" />
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute top-8 right-8 w-16 h-16 bg-purple-100/30 rounded-full blur-xl"
              />

              <div className="relative z-10">
                <motion.h3
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent"
                >
                  Ready to Start Planning?
                </motion.h3>
                
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="text-xl mb-8 text-gray-600 max-w-2xl mx-auto"
                >
                  Let&apos;s discuss your event vision and create something extraordinary together. Contact us today for a free consultation.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 }}
                  className="flex flex-wrap justify-center gap-4"
                >
                  <Link href="/contact">
                    <motion.button
                      whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(147, 51, 234, 0.2)" }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      Get Free Consultation
                    </motion.button>
                  </Link>
                  
                  <Link href="/gallery">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="border-2 border-purple-600/50 text-purple-600 px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-purple-50 transition-all duration-300"
                    >
                      View Our Portfolio
                    </motion.button>
                  </Link>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 }}
                  className="mt-8 flex flex-wrap justify-center gap-6 text-base text-gray-600"
                >
                  {["✅ Free Consultation", "✅ Custom Planning", "✅ Professional Team"].map((item, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.9 + index * 0.1 }}
                      className="flex items-center gap-2"
                    >
                      {item}
                    </motion.span>
                  ))}
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}