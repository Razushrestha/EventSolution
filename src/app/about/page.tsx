"use client";

import { motion } from "framer-motion";

export default function AboutPage() {
  const team = [
    { name: "Ava Patel", role: "Creative Director", description: "Visionary leader with 10+ years in creative direction and brand storytelling." },
    { name: "James Lee", role: "Operations Lead", description: "Expert in logistics and operations, ensuring seamless event execution." },
    { name: "Sophia Chen", role: "Event Manager", description: "Master coordinator who brings creative visions to life with precision." },
    { name: "Noah Smith", role: "Technical Producer", description: "Technology wizard specializing in AV systems and digital experiences." },
    { name: "Emma Wilson", role: "Marketing Director", description: "Strategic marketing expert with expertise in digital campaigns and branding." },
    { name: "Lucas Brown", role: "Stage Designer", description: "Creative stage architect who transforms venues into spectacular experiences." },
    { name: "Maya Rodriguez", role: "Sound Engineer", description: "Audio perfectionist ensuring crystal-clear sound for every event." },
    { name: "Ethan Davis", role: "Lighting Designer", description: "Master of ambiance, creating magical atmospheres through innovative lighting." },
    { name: "Zoe Taylor", role: "Client Relations", description: "Relationship builder who ensures exceptional client satisfaction and communication." },
    { name: "Oliver Martinez", role: "Production Manager", description: "Detail-oriented manager coordinating all aspects of event production." },
    { name: "Lily Johnson", role: "Catering Coordinator", description: "Culinary coordinator ensuring delicious experiences for every guest." },
    { name: "Ryan Anderson", role: "Security Chief", description: "Safety expert ensuring secure and protected event environments." },
    { name: "Grace White", role: "Vendor Relations", description: "Partnership specialist managing relationships with trusted suppliers." },
    { name: "Aiden Clark", role: "Transport Manager", description: "Logistics coordinator handling all transportation and equipment delivery." },
    { name: "Chloe Lewis", role: "Social Media Manager", description: "Digital storyteller capturing and sharing event magic across platforms." },
    { name: "Mason Walker", role: "Budget Analyst", description: "Financial expert optimizing costs while maintaining quality standards." },
    { name: "Isabella Hall", role: "Venue Scout", description: "Location specialist finding perfect spaces for every event vision." },
    { name: "Jackson Young", role: "Backup Systems Lead", description: "Reliability expert ensuring seamless backup solutions for all technical needs." },
    { name: "Mia King", role: "Guest Experience Manager", description: "Hospitality expert creating memorable experiences for every attendee." },
    { name: "Alexander Wright", role: "Documentation Specialist", description: "Visual storyteller capturing professional event photography and videography." },
    { name: "Charlotte Green", role: "Sustainability Coordinator", description: "Environmental advocate implementing eco-friendly practices in event planning." },
    { name: "Benjamin Adams", role: "Innovation Lead", description: "Technology pioneer exploring cutting-edge solutions for future events." },
    { name: "Amelia Baker", role: "Quality Assurance", description: "Standards guardian ensuring excellence in every aspect of event delivery." },
    { name: "William Turner", role: "Emergency Response", description: "Crisis management expert prepared for any unexpected situations." },
    { name: "Harper Scott", role: "Cultural Consultant", description: "Diversity specialist ensuring inclusive and culturally sensitive event experiences." }
  ];

  const timeline = [
    { year: "2014", title: "The Seed", text: "Initial concept and business planning phase" },
    { year: "2015", title: "First Roots", text: "Company registration and initial funding secured" },
    { year: "2016", title: "Early Growth", text: "First team members and office space established" },
    { year: "2017", title: "Sprouting Up", text: "First clients acquired and services launched" },
    { year: "2018", title: "Young Plant", text: "50+ successful events and team expansion" },
    { year: "2019", title: "Branch Out", text: "Founded Eventify with industry transformation vision" },
    { year: "2020", title: "Strong Roots", text: "First 100 events delivered despite global challenges" },
    { year: "2021", title: "Growing Tall", text: "Digital innovation and virtual event solutions" },
    { year: "2022", title: "Full Bloom", text: "500+ events and multi-city operations launched" },
    { year: "2023", title: "Bearing Fruit", text: "Expanded to concerts and large-scale entertainment" },
    { year: "2024", title: "Harvest Time", text: "Industry partnerships and technology integration" },
    { year: "2025", title: "New Season", text: "Award for best event organizer and future expansion" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="py-20 relative bg-gradient-to-br from-purple-50 via-pink-50 to-red-50">
        {/* Animated Background Elements like contact page */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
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
              x: [0, 100, 0],
              y: [0, -50, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-1/3 right-1/4 w-64 h-64 bg-gradient-to-br from-rose-200/20 to-pink-300/20 rounded-full blur-2xl"
          />
        </div>

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="p-12 text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl font-bold text-gray-900 mb-6"
            >
              About <span className="brand-gradient-text">Eventify</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed"
            >
              We are a passionate team of event professionals dedicated to creating unforgettable experiences that bring people together and make memories that last a lifetime.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white p-8 rounded-lg shadow-sm"
            >
              <h2 className="text-3xl font-bold text-blue-600 mb-4">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed">
                To create extraordinary events that exceed expectations and build lasting connections. We believe every event is an opportunity to tell a story and create meaningful experiences.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-8 rounded-lg shadow-sm"
            >
              <h2 className="text-3xl font-bold text-blue-600 mb-4">Our Vision</h2>
              <p className="text-gray-600 leading-relaxed">
                To be the leading event management company known for innovation, creativity, and flawless execution. We aim to set new standards in the event industry.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="py-16 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-center text-gray-900 mb-4"
          >
            Meet Our <span className="text-blue-600">Amazing Team</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center text-gray-600 mb-12 text-lg"
          >
            25 talented professionals working together to create magical events
          </motion.p>
          
          {/* First Row - Scrolling Right */}
          <div className="mb-8 overflow-hidden">
            <motion.div
              className="flex gap-6"
              animate={{
                x: [0, -2000]
              }}
              transition={{
                duration: 40,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              {/* First 13 team members + duplicates for seamless loop */}
              {[...team.slice(0, 13), ...team.slice(0, 13)].map((member, index) => (
                <motion.div
                  key={`row1-${member.name}-${index}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: (index % 13) * 0.05 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="flex-shrink-0 w-64 bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
                    <span className="text-xl font-bold text-white">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">{member.name}</h3>
                  <p className="text-blue-600 font-semibold mb-3 text-center text-base">{member.role}</p>
                  <p className="text-gray-600 text-sm text-center leading-relaxed">{member.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Second Row - Scrolling Left */}
          <div className="overflow-hidden">
            <motion.div
              className="flex gap-6"
              animate={{
                x: [-2000, 0]
              }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              {/* Last 12 team members + duplicates for seamless loop */}
              {[...team.slice(13, 25), ...team.slice(13, 25)].map((member, index) => (
                <motion.div
                  key={`row2-${member.name}-${index}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: (index % 12) * 0.05 + 0.3 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="flex-shrink-0 w-64 bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl shadow-lg border border-green-100 hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
                    <span className="text-xl font-bold text-white">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">{member.name}</h3>
                  <p className="text-green-600 font-semibold mb-3 text-center text-base">{member.role}</p>
                  <p className="text-gray-600 text-sm text-center leading-relaxed">{member.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Team Stats */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="mt-12 bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 text-white text-center"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <motion.div 
                  className="text-4xl font-bold mb-2"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  25+
                </motion.div>
                <p className="text-blue-100">Team Members</p>
              </div>
              <div>
                <motion.div 
                  className="text-4xl font-bold mb-2"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                >
                  1000+
                </motion.div>
                <p className="text-blue-100">Events Delivered</p>
              </div>
              <div>
                <motion.div 
                  className="text-4xl font-bold mb-2"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                >
                  100%
                </motion.div>
                <p className="text-blue-100">Client Satisfaction</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Journey */}
      <section className="py-12 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-center text-gray-900 mb-4"
          >
            Our <span className="text-green-600">Growth Journey</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center text-gray-600 mb-12 text-lg"
          >
            From seed to flourishing success - 12 years of growth
          </motion.p>
          
          <div className="relative">
            {/* Animated Growth Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-amber-200 via-green-400 to-green-600 rounded-full opacity-30"></div>
            
            {/* Animated Growing Line */}
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: "100%" }}
              transition={{ duration: 3, delay: 0.5, ease: "easeInOut" }}
              className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-amber-400 via-green-500 to-green-700 rounded-full"
            />
            
            <div className="space-y-8">
              {timeline.map((event, index) => {
                const plantStages = [
                  { icon: "🌱", bgColor: "bg-amber-100", borderColor: "border-amber-300", shadowColor: "shadow-amber-200/50" },
                  { icon: "🌱", bgColor: "bg-amber-100", borderColor: "border-amber-300", shadowColor: "shadow-amber-200/50" },
                  { icon: "🌿", bgColor: "bg-green-100", borderColor: "border-green-300", shadowColor: "shadow-green-200/50" },
                  { icon: "🌿", bgColor: "bg-green-100", borderColor: "border-green-300", shadowColor: "shadow-green-200/50" },
                  { icon: "🌿", bgColor: "bg-green-200", borderColor: "border-green-400", shadowColor: "shadow-green-300/50" },
                  { icon: "🌳", bgColor: "bg-green-200", borderColor: "border-green-400", shadowColor: "shadow-green-300/50" },
                  { icon: "🌳", bgColor: "bg-green-300", borderColor: "border-green-500", shadowColor: "shadow-green-400/50" },
                  { icon: "🌳", bgColor: "bg-green-300", borderColor: "border-green-500", shadowColor: "shadow-green-400/50" },
                  { icon: "🌸", bgColor: "bg-pink-100", borderColor: "border-pink-300", shadowColor: "shadow-pink-200/50" },
                  { icon: "🍎", bgColor: "bg-red-100", borderColor: "border-red-300", shadowColor: "shadow-red-200/50" },
                  { icon: "🍎", bgColor: "bg-red-100", borderColor: "border-red-300", shadowColor: "shadow-red-200/50" },
                  { icon: "🌰", bgColor: "bg-orange-100", borderColor: "border-orange-300", shadowColor: "shadow-orange-200/50" }
                ];
                
                const currentStage = plantStages[index];
                
                return (
                  <motion.div
                    key={event.year}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80, scale: 0.9 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ 
                      duration: 0.6, 
                      delay: index * 0.15 + 1,
                      type: "spring",
                      bounce: 0.2
                    }}
                    className={`relative flex items-center ${
                      index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                    }`}
                  >
                    {/* Plant Icon Node */}
                    <motion.div
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ 
                        duration: 0.4, 
                        delay: index * 0.15 + 1.2,
                        type: "spring",
                        bounce: 0.4
                      }}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`absolute left-1/2 transform -translate-x-1/2 w-12 h-12 ${currentStage.bgColor} ${currentStage.borderColor} border-3 rounded-full flex items-center justify-center z-10 ${currentStage.shadowColor} shadow-lg`}
                    >
                      <motion.span 
                        className="text-2xl"
                        animate={{ 
                          y: [0, -2, 0],
                          rotate: [0, 3, -3, 0]
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                          repeatType: "reverse",
                          delay: index * 0.3
                        }}
                      >
                        {currentStage.icon}
                      </motion.span>
                    </motion.div>
                    
                    {/* Content Card */}
                    <div className={`w-5/12 ${index % 2 === 0 ? 'pr-12' : 'pl-12'}`}>
                      <motion.div
                        whileHover={{ scale: 1.02, y: -3 }}
                        transition={{ duration: 0.2 }}
                        className="bg-white p-5 rounded-xl shadow-lg border border-gray-100 relative overflow-hidden"
                      >
                        {/* Subtle background gradient */}
                        <div className={`absolute inset-0 ${currentStage.bgColor} opacity-10 rounded-xl`}></div>
                        
                        <div className="relative z-10">
                          <div className="flex items-center justify-between mb-3">
                            <motion.div 
                              className="text-2xl font-bold text-green-600"
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ delay: index * 0.15 + 1.5 }}
                            >
                              {event.year}
                            </motion.div>
                            
                            {/* Growth indicator dots */}
                            <motion.div
                              className="flex items-center gap-1"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: index * 0.15 + 1.7 }}
                            >
                              {[...Array(Math.min(index + 1, 5))].map((_, i) => (
                                <motion.div
                                  key={i}
                                  className="w-1.5 h-1.5 bg-green-400 rounded-full"
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  transition={{ delay: index * 0.15 + 1.7 + i * 0.05 }}
                                />
                              ))}
                            </motion.div>
                          </div>
                          
                          <motion.h3 
                            className="text-lg font-bold text-gray-900 mb-2"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.15 + 1.6 }}
                          >
                            {event.title}
                          </motion.h3>
                          
                          <motion.p 
                            className="text-gray-600 text-base leading-relaxed"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.15 + 1.8 }}
                          >
                            {event.text}
                          </motion.p>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
            
            {/* Animated creatures */}
            <motion.div
              className="absolute top-16 right-16 text-xl"
              animate={{
                x: [0, 15, -8, 0],
                y: [0, -10, 8, 0],
                rotate: [0, 8, -8, 0]
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              🦋
            </motion.div>
            
            <motion.div
              className="absolute bottom-20 left-16 text-xl"
              animate={{
                x: [0, -20, 12, 0],
                y: [0, 8, -15, 0],
                rotate: [0, -12, 12, 0]
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
            >
              🐝
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: "500+", label: "Events Organized" },
              { number: "50K+", label: "Happy Clients" },
              { number: "10+", label: "Years Experience" },
              { number: "25+", label: "Team Members" }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-6"
              >
                <div className="text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white/90 backdrop-blur-md border-y border-gray-200/50 text-gray-900 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 via-white/80 to-blue-50/50">
          <motion.div
            className="absolute top-10 left-10 w-32 h-32 bg-purple-100/20 rounded-full blur-xl"
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-10 right-10 w-24 h-24 bg-blue-100/20 rounded-full blur-xl"
            animate={{
              x: [0, -80, 0],
              y: [0, -30, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
          />
          <motion.div
            className="absolute top-1/2 left-1/3 w-20 h-20 bg-purple-100/10 rounded-full blur-xl"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-600 bg-clip-text text-transparent"
          >
            Ready to Create Unforgettable Events?
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl mb-8 text-gray-600 max-w-2xl mx-auto leading-relaxed"
          >
            Let&apos;s work together to bring your event vision to life.
          </motion.p>
          
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 20px 40px rgba(147, 51, 234, 0.2)"
            }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Contact Us Today
          </motion.button>

          {/* Decorative elements */}
          <motion.div 
            className="mt-12 flex justify-center space-x-8 opacity-60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <motion.div 
              className="text-4xl"
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              🎉
            </motion.div>
            <motion.div 
              className="text-4xl"
              animate={{ 
                y: [0, -8, 0],
                rotate: [0, -5, 5, 0]
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
            >
              🎭
            </motion.div>
            <motion.div 
              className="text-4xl"
              animate={{ 
                y: [0, -12, 0],
                rotate: [0, 8, -8, 0]
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
            >
              🎪
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
