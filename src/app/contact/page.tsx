"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';

type FormData = {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
};

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log(data);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      reset();
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-red-50">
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
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-200/30 to-pink-300/30 rounded-full blur-3xl"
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
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-pink-200/30 to-red-300/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            y: [-10, 10, -10],
            x: [-5, 5, -5],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/3 right-1/4 w-64 h-64 bg-gradient-to-br from-red-200/20 to-pink-300/20 rounded-full blur-2xl"
        />
      </div>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-6"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <span className="brand-gradient-text">
                Get In Touch
              </span>
            </motion.h1>
            
            <motion.p
              className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Ready to create something extraordinary together? We&apos;re here to bring your vision to life with passion and precision.
            </motion.p>

            <motion.div
              className="flex flex-wrap justify-center gap-8 mb-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              {[
                { icon: "🌟", text: "Award-Winning Team" },
                { icon: "⚡", text: "24/7 Support" },
                { icon: "🎯", text: "100% Satisfaction" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-3 bg-white/60 backdrop-blur-sm px-6 py-3 rounded-full border border-white/50 shadow-lg"
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className="font-medium text-gray-700">{item.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 md:p-10 shadow-2xl border border-white/50 relative overflow-hidden">
                {/* Form Background Pattern */}
                <div className="absolute inset-0 bg-gradient-to-br from-violet-50/50 via-transparent to-indigo-50/50 rounded-3xl" />
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500 via-purple-500 to-indigo-500 rounded-t-3xl" />
                
                <div className="relative z-10">
                  <motion.h2
                    className="text-3xl md:text-4xl font-bold mb-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                      Let&apos;s Start a Conversation
                    </span>
                  </motion.h2>
                  
                  <motion.p
                    className="text-gray-600 mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    Share your ideas with us and we&apos;ll turn them into reality
                  </motion.p>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Name Field */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      <label className="flex items-center text-gray-700 text-base font-semibold mb-3">
                        <motion.span
                          className="text-violet-500 mr-2 text-lg"
                          whileHover={{ scale: 1.2, rotate: 10 }}
                        >
                          👤
                        </motion.span>
                        Full Name
                      </label>
                      <motion.input
                        {...register("name", { required: "Name is required" })}
                        whileFocus={{ scale: 1.02 }}
                        className={`w-full px-6 py-4 bg-gradient-to-r from-gray-50 to-blue-50/70 border-2 rounded-2xl focus:outline-none focus:ring-4 focus:ring-violet-500/20 focus:border-violet-500 transition-all duration-300 ${
                          errors.name ? "border-red-400" : "border-gray-200/70 hover:border-violet-300"
                        }`}
                        placeholder="Enter your full name"
                        type="text"
                      />
                      {errors.name && (
                        <motion.p
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="text-red-500 text-base mt-2 flex items-center gap-1"
                        >
                          <span>⚠️</span>
                          {errors.name.message}
                        </motion.p>
                      )}
                    </motion.div>

                    {/* Email Field */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <label className="flex items-center text-gray-700 text-base font-semibold mb-3">
                        <motion.span
                          className="text-pink-500 mr-2 text-lg"
                          whileHover={{ scale: 1.2, rotate: -10 }}
                        >
                          ✉️
                        </motion.span>
                        Email Address
                      </label>
                      <motion.input
                        type="email"
                        {...register("email", {
                          required: "Email is required",
                          pattern: {
                            value: /^\S+@\S+$/i,
                            message: "Please enter a valid email"
                          }
                        })}
                        whileFocus={{ scale: 1.02 }}
                        className={`w-full px-6 py-4 bg-gradient-to-r from-gray-50 to-blue-50/70 border-2 rounded-2xl focus:outline-none focus:ring-4 focus:ring-violet-500/20 focus:border-violet-500 transition-all duration-300 ${
                          errors.email ? "border-red-400" : "border-gray-200/70 hover:border-violet-300"
                        }`}
                        placeholder="your.email@example.com"
                      />
                      {errors.email && (
                        <motion.p
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="text-red-500 text-base mt-2 flex items-center gap-1"
                        >
                          <span>⚠️</span>
                          {errors.email.message}
                        </motion.p>
                      )}
                    </motion.div>

                    {/* Phone Field */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                    >
                      <label className="flex items-center text-gray-700 text-base font-semibold mb-3">
                        <motion.span
                          className="text-blue-500 mr-2 text-lg"
                          whileHover={{ scale: 1.2, rotate: 15 }}
                        >
                          📞
                        </motion.span>
                        Phone Number (Optional)
                      </label>
                      <motion.input
                        type="tel"
                        {...register("phone")}
                        whileFocus={{ scale: 1.02 }}
                        className="w-full px-6 py-4 bg-gradient-to-r from-gray-50 to-blue-50/70 border-2 border-gray-200/70 rounded-2xl focus:outline-none focus:ring-4 focus:ring-violet-500/20 focus:border-violet-500 hover:border-violet-300 transition-all duration-300"
                        placeholder="+1 (555) 123-4567"
                      />
                    </motion.div>

                    {/* Subject Field */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 }}
                    >
                      <label className="flex items-center text-gray-700 text-base font-semibold mb-3">
                        <motion.span
                          className="text-indigo-500 mr-2 text-lg"
                          whileHover={{ scale: 1.2, rotate: -15 }}
                        >
                          🎯
                        </motion.span>
                        Subject
                      </label>
                      <motion.input
                        {...register("subject", { required: "Subject is required" })}
                        whileFocus={{ scale: 1.02 }}
                        className={`w-full px-6 py-4 bg-gradient-to-r from-gray-50 to-blue-50/70 border-2 rounded-2xl focus:outline-none focus:ring-4 focus:ring-violet-500/20 focus:border-violet-500 transition-all duration-300 ${
                          errors.subject ? "border-red-400" : "border-gray-200/70 hover:border-violet-300"
                        }`}
                        placeholder="What can we help you with?"
                      />
                      {errors.subject && (
                        <motion.p
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="text-red-500 text-base mt-2 flex items-center gap-1"
                        >
                          <span>⚠️</span>
                          {errors.subject.message}
                        </motion.p>
                      )}
                    </motion.div>

                    {/* Message Field */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8 }}
                    >
                      <label className="flex items-center text-gray-700 text-base font-semibold mb-3">
                        <motion.span
                          className="text-green-500 mr-2 text-lg"
                          whileHover={{ scale: 1.2, rotate: 10 }}
                        >
                          💭
                        </motion.span>
                        Message
                      </label>
                      <motion.textarea
                        rows={6}
                        {...register("message", { required: "Message is required" })}
                        whileFocus={{ scale: 1.02 }}
                        className={`w-full px-6 py-4 bg-gradient-to-r from-gray-50 to-blue-50/70 border-2 rounded-2xl focus:outline-none focus:ring-4 focus:ring-violet-500/20 focus:border-violet-500 transition-all duration-300 resize-none ${
                          errors.message ? "border-red-400" : "border-gray-200/70 hover:border-violet-300"
                        }`}
                        placeholder="Tell us about your project, goals, and how we can help bring your vision to life..."
                      />
                      {errors.message && (
                        <motion.p
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="text-red-500 text-base mt-2 flex items-center gap-1"
                        >
                          <span>⚠️</span>
                          {errors.message.message}
                        </motion.p>
                      )}
                    </motion.div>

                    {/* Submit Button */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.9 }}
                      className="pt-4"
                    >
                      <motion.button
                        type="submit"
                        disabled={isSubmitted}
                        whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(139, 92, 246, 0.3)" }}
                        whileTap={{ scale: 0.95 }}
                        className={`w-full py-4 px-8 text-lg font-semibold text-white rounded-2xl transition-all duration-300 ${
                          isSubmitted 
                            ? "bg-green-500 cursor-not-allowed"
                            : "bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 hover:from-violet-700 hover:via-purple-700 hover:to-indigo-700 shadow-lg"
                        }`}
                      >
                        {isSubmitted ? (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex items-center justify-center gap-2"
                          >
                            <span>✅</span>
                            Message Sent Successfully!
                          </motion.div>
                        ) : (
                          <motion.div className="flex items-center justify-center gap-2">
                            <span>🚀</span>
                            Send Message
                          </motion.div>
                        )}
                      </motion.button>
                    </motion.div>
                  </form>
                </div>
              </div>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h3 className="text-3xl md:text-4xl font-bold mb-6">
                  <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                    Let&apos;s Connect
                  </span>
                </h3>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  We&apos;re excited to hear about your project and explore how we can work together to create something amazing.
                </p>
              </motion.div>

              {/* Contact Cards */}
              <div className="space-y-6">
                {[
                  {
                    icon: "📍",
                    title: "Visit Our Office",
                    content: "123 Creative Street, Design District, City 12345",
                    gradient: "from-rose-100 to-pink-100",
                    textGradient: "from-rose-500 to-pink-500",
                    iconBg: "text-rose-500"
                  },
                  {
                    icon: "📞",
                    title: "Call Us",
                    content: "+1 (555) 123-4567",
                    link: "tel:+15551234567",
                    gradient: "from-blue-100 to-cyan-100",
                    textGradient: "from-blue-500 to-cyan-500",
                    iconBg: "text-blue-500"
                  },
                  {
                    icon: "✉️",
                    title: "Email Us",
                    content: "hello@yourdomain.com",
                    link: "mailto:hello@yourdomain.com",
                    gradient: "from-purple-100 to-violet-100",
                    textGradient: "from-purple-500 to-violet-500",
                    iconBg: "text-purple-500"
                  },
                  {
                    icon: "🕒",
                    title: "Business Hours",
                    content: "Mon-Fri: 9AM-6PM\nSat-Sun: 10AM-4PM",
                    gradient: "from-emerald-100 to-teal-100",
                    textGradient: "from-emerald-500 to-teal-500",
                    iconBg: "text-emerald-500"
                  }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/50 hover:shadow-2xl transition-all duration-300 cursor-pointer"
                  >
                    <div className="flex items-start space-x-4">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                        className={`flex-shrink-0 w-12 h-12 bg-gradient-to-r ${item.gradient} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                      >
                        <span className={`text-xl ${item.iconBg}`}>{item.icon}</span>
                      </motion.div>
                      <div className="flex-1">
                        <h4 className={`font-bold text-lg mb-2 bg-gradient-to-r ${item.textGradient} bg-clip-text text-transparent`}>
                          {item.title}
                        </h4>
                        {item.link ? (
                          <a
                            href={item.link}
                            className="text-gray-700 hover:text-violet-600 transition-colors duration-200 font-medium"
                          >
                            {item.content}
                          </a>
                        ) : (
                          <p className="text-gray-700 whitespace-pre-line">
                            {item.content}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Social Media */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="pt-8"
              >
                <h4 className="text-xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                    Follow Us
                  </span>
                </h4>
                <div className="flex space-x-4">
                  {[
                    { name: "Facebook", icon: "📘", color: "from-blue-500 to-blue-600" },
                    { name: "Twitter", icon: "🐦", color: "from-sky-400 to-blue-500" },
                    { name: "Instagram", icon: "📷", color: "from-pink-500 to-purple-600" },
                    { name: "LinkedIn", icon: "💼", color: "from-blue-600 to-blue-700" }
                  ].map((social, index) => (
                    <motion.a
                      key={social.name}
                      href="#"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.9 + index * 0.1 }}
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      whileTap={{ scale: 0.9 }}
                      className={`w-12 h-12 bg-gradient-to-r ${social.color} rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300`}
                    >
                      <span className="text-lg">{social.icon}</span>
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Enhanced Map & Location Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ 
              rotate: 360,
              scale: [1, 1.1, 1],
            }}
            transition={{ 
              duration: 30, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="absolute -top-32 -right-32 w-64 h-64 bg-gradient-to-br from-violet-200/20 to-blue-300/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ 
              rotate: -360,
              y: [0, -20, 0],
            }}
            transition={{ 
              duration: 25, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="absolute -bottom-20 -left-20 w-80 h-80 bg-gradient-to-br from-blue-200/15 to-indigo-300/15 rounded-full blur-2xl"
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-100 to-blue-100 px-6 py-3 rounded-full mb-6 border border-violet-200/50"
            >
              <span className="text-2xl">📍</span>
              <span className="text-base font-semibold text-violet-700">Visit Our Creative Hub</span>
            </motion.div>
            
            <h3 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Find Us Here
              </span>
            </h3>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Located in the heart of the creative district, we&apos;re easy to find and always ready to welcome you with open arms.
            </p>
          </motion.div>

          {/* Main Content Grid - Parallel Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Left Side - Location Info Cards */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="space-y-6"
            >
              {[
                {
                  icon: "🏢",
                  title: "Our Address",
                  subtitle: "EventSolutions Nepal",
                  content: "Creative District, Kathmandu\nNepal - 44600",
                  color: "from-blue-500 to-cyan-500",
                  bgColor: "from-blue-50 to-cyan-50"
                },
                {
                  icon: "🕒",
                  title: "Business Hours",
                  subtitle: "Always Available",
                  content: "Mon-Fri: 9:00 AM - 8:00 PM\nSat-Sun: 10:00 AM - 6:00 PM\nEmergency: 24/7 Support",
                  color: "from-violet-500 to-purple-500",
                  bgColor: "from-violet-50 to-purple-50"
                },
                {
                  icon: "🚗",
                  title: "Getting Here",
                  subtitle: "Easy Access",
                  content: "Free Parking Available\nNear Bus Stop & Metro\nUber/Taxi Friendly Zone",
                  color: "from-emerald-500 to-teal-500",
                  bgColor: "from-emerald-50 to-teal-50"
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 20px 40px -12px rgba(0,0,0,0.1)"
                  }}
                  className={`bg-gradient-to-br ${item.bgColor} rounded-2xl p-6 shadow-lg border border-white/70 backdrop-blur-sm hover:shadow-xl transition-all duration-300`}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white text-2xl shadow-lg shrink-0`}>
                      {item.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-lg font-bold text-gray-900 mb-1">{item.title}</h4>
                      <p className="text-base font-medium text-gray-600 mb-2">{item.subtitle}</p>
                      <p className="text-base text-gray-700 whitespace-pre-line leading-relaxed">{item.content}</p>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Quick Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                className="grid grid-cols-2 gap-4"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-violet-600 to-purple-600 text-white px-6 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <span className="text-lg">📱</span>
                  <span className="text-base">Call Now</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <span className="text-lg">🧭</span>
                  <span className="text-base">Get Directions</span>
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Right Side - Enhanced Map Container */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="h-full"
            >
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-4 shadow-2xl border border-white/70 overflow-hidden h-full flex flex-col">
                <div className="relative rounded-2xl overflow-hidden shadow-xl group flex-1">
                  {/* Map Header */}
                  <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-r from-violet-600/95 to-indigo-600/95 backdrop-blur-sm p-4">
                    <div className="flex items-center justify-between text-white">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                          <span className="text-lg">📍</span>
                        </div>
                        <div>
                          <h4 className="font-bold text-base">EventSolutions Nepal</h4>
                          <p className="text-base text-white/90">Creative District, Kathmandu</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="px-3 py-1 bg-white/20 rounded-full">
                          <span className="text-base font-medium">📍 We&apos;re Here</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Map */}
                  <iframe
                    title="EventSolutions Nepal Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.1494097847377!2d85.31486931506217!3d27.717245882797896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb190a29d96461%3A0x393a8c28085b6c1c!2sKathmandu%2044600%2C%20Nepal!5e0!3m2!1sen!2sus!4v1643723200000!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: '600px' }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full transition-all duration-300 group-hover:scale-105"
                  />

                  {/* Map Overlay Effects */}
                  <div className="absolute inset-0 bg-gradient-to-t from-violet-900/10 via-transparent to-transparent pointer-events-none" />
                  
                  {/* Floating Action Button */}
                  <motion.button
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 1, type: "spring" }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="absolute bottom-6 right-6 bg-gradient-to-r from-violet-600 to-purple-600 text-white p-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Additional Location Features */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              {
                icon: "🌟",
                title: "Premium Facilities",
                description: "State-of-the-art meeting rooms, complimentary refreshments, and comfortable waiting areas.",
                color: "from-yellow-400 to-orange-500"
              },
              {
                icon: "🔒",
                title: "Safe & Secure",
                description: "24/7 security, CCTV surveillance, and secure parking for complete peace of mind.",
                color: "from-green-400 to-emerald-500"
              },
              {
                icon: "♿",
                title: "Fully Accessible",
                description: "Wheelchair accessible, elevator access, and facilities designed for everyone's comfort.",
                color: "from-blue-400 to-cyan-500"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ y: -5 }}
                className="text-center p-6 bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg`}>
                  {feature.icon}
                </div>
                <h5 className="text-lg font-bold text-gray-900 mb-3">{feature.title}</h5>
                <p className="text-base text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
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
              <motion.div
                animate={{
                  scale: [1.1, 1, 1.1],
                  rotate: [360, 180, 0],
                }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute bottom-8 left-8 w-20 h-20 bg-blue-100/20 rounded-full blur-2xl"
              />

              <div className="relative z-10">
                <motion.h3
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent"
                >
                  Ready to Get Started?
                </motion.h3>
                
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-xl mb-8 text-gray-600 max-w-2xl mx-auto"
                >
                  Join thousands of satisfied clients who chose us to bring their visions to life. Your next great project starts with a simple conversation.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="flex flex-wrap justify-center gap-4"
                >
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(147, 51, 234, 0.2)" }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Start Your Project
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="border-2 border-purple-600/50 text-purple-600 px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-purple-50 transition-all duration-300"
                  >
                    View Our Work
                  </motion.button>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="mt-8 flex flex-wrap justify-center gap-6 text-base text-gray-600"
                >
                  {["✅ Free Consultation", "✅ 24/7 Support", "✅ Money-Back Guarantee"].map((item, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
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
