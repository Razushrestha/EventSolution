"use client";
import Countdown from "@/components/Countdown";
import Button from "@/components/Button";
import { motion } from "framer-motion";

type EventCategory = "Business" | "Wedding" | "Entertainment" | "Technology" | "Culture" | "Food";

interface Event {
  id: number;
  title: string;
  date: string;
  location: string;
  desc: string;
  category: EventCategory;
  price: string;
  attendees: number;
  image: string;
}

const events: Event[] = [
  { 
    id: 1, 
    title: "Summer Corporate Summit", 
    date: "2026-06-01T09:00:00", 
    location: "New York City", 
    desc: "Join industry leaders for a transformative day of insights, networking, and innovation.", 
    category: "Business",
    price: "$299",
    attendees: 150,
    image: "🏢"
  },
  { 
    id: 2, 
    title: "Autumn Wedding Gala", 
    date: "2026-10-12T17:00:00", 
    location: "Los Angeles", 
    desc: "An enchanting evening celebration filled with romance, elegance, and unforgettable moments.", 
    category: "Wedding",
    price: "$199",
    attendees: 200,
    image: "💒"
  },
  { 
    id: 3, 
    title: "Winter Concert Night", 
    date: "2026-12-05T19:30:00", 
    location: "Chicago", 
    desc: "Experience live performances from top artists in an intimate, magical winter setting.", 
    category: "Entertainment",
    price: "$89",
    attendees: 500,
    image: "🎵"
  },
  { 
    id: 4, 
    title: "Spring Tech Conference", 
    date: "2026-04-15T10:00:00", 
    location: "San Francisco", 
    desc: "Discover the latest in technology trends, AI innovations, and digital transformation.", 
    category: "Technology",
    price: "$399",
    attendees: 300,
    image: "💻"
  },
  { 
    id: 5, 
    title: "Art & Culture Festival", 
    date: "2026-08-20T14:00:00", 
    location: "Miami", 
    desc: "Immerse yourself in a vibrant celebration of art, music, and cultural diversity.", 
    category: "Culture",
    price: "$49",
    attendees: 800,
    image: "🎨"
  },
  { 
    id: 6, 
    title: "Gourmet Food Expo", 
    date: "2026-09-10T12:00:00", 
    location: "Las Vegas", 
    desc: "Taste exquisite cuisine from world-renowned chefs and culinary innovators.", 
    category: "Food",
    price: "$129",
    attendees: 400,
    image: "🍽️"
  }
];

const categoryColors: Record<EventCategory, string> = {
  "Business": "from-blue-500 to-cyan-500",
  "Wedding": "from-pink-500 to-rose-500", 
  "Entertainment": "from-purple-500 to-indigo-500",
  "Technology": "from-green-500 to-emerald-500",
  "Culture": "from-orange-500 to-red-500",
  "Food": "from-yellow-500 to-orange-500"
};

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-20 -right-20 w-60 h-60 bg-gradient-to-br from-purple-200/20 to-pink-300/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            rotate: -360,
            scale: [1.1, 1, 1.1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-20 -left-20 w-80 h-80 bg-gradient-to-br from-blue-200/20 to-cyan-300/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -80, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 right-1/3 w-40 h-40 bg-gradient-to-br from-green-200/20 to-emerald-300/20 rounded-full blur-2xl"
        />
      </div>

      <div className="relative z-10">
        {/* Hero Section */}
        <section className="pt-20 pb-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <motion.h1 
                className="text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-6"
                animate={{ 
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                Upcoming Events
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed"
              >
                Discover extraordinary experiences that await you. From corporate summits to magical celebrations, find your perfect event.
              </motion.p>
              
              {/* Floating Event Icons */}
              <div className="mt-8 flex justify-center space-x-8">
                {["🎭", "🎪", "🎨", "🎵", "🍾"].map((icon, index) => (
                  <motion.div
                    key={index}
                    className="text-4xl"
                    animate={{
                      y: [0, -20, 0],
                      rotate: [0, 10, -10, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.3,
                      ease: "easeInOut"
                    }}
                  >
                    {icon}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Stats Section */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
            >
              {[
                { number: "6", label: "Upcoming Events", icon: "📅" },
                { number: "2400+", label: "Expected Attendees", icon: "👥" },
                { number: "6", label: "Different Categories", icon: "🎯" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white/60 backdrop-blur-lg border border-white/20 rounded-2xl p-8 text-center shadow-lg"
                >
                  <div className="text-4xl mb-4">{stat.icon}</div>
                  <motion.div 
                    className="text-4xl font-bold text-gray-900 mb-2"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                  >
                    {stat.number}
                  </motion.div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Events Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {events.map((event, index) => (
                <motion.article
                  key={event.id}
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ 
                    delay: index * 0.1,
                    duration: 0.6,
                    type: "spring",
                    bounce: 0.3
                  }}
                  whileHover={{ 
                    y: -10, 
                    scale: 1.02,
                    rotateY: 5,
                  }}
                  className="group bg-white/70 backdrop-blur-xl border border-white/20 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 relative"
                >
                  {/* Category Badge */}
                  <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-white text-sm font-semibold bg-gradient-to-r ${categoryColors[event.category]} shadow-lg z-10`}>
                    {event.category}
                  </div>

                  {/* Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${categoryColors[event.category]} opacity-5 group-hover:opacity-10 transition-opacity duration-300`} />

                  <div className="p-8 relative z-10">
                    {/* Event Icon */}
                    <motion.div 
                      className="text-6xl mb-6 text-center"
                      animate={{ 
                        rotate: [0, 5, -5, 0],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{ 
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.2
                      }}
                    >
                      {event.image}
                    </motion.div>

                    {/* Event Title */}
                    <motion.h2 
                      className="text-2xl font-bold text-gray-900 mb-4 text-center group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300"
                    >
                      {event.title}
                    </motion.h2>

                    {/* Event Description */}
                    <p className="text-gray-600 mb-6 text-center leading-relaxed">
                      {event.desc}
                    </p>

                    {/* Event Details */}
                    <div className="space-y-3 mb-6">
                      <motion.div 
                        className="flex items-center justify-between bg-gray-50/50 rounded-xl p-3"
                        whileHover={{ scale: 1.02 }}
                      >
                        <div className="flex items-center">
                          <span className="text-2xl mr-3">📅</span>
                          <span className="font-medium text-gray-700">
                            {new Date(event.date).toLocaleDateString('en-US', { 
                              weekday: 'short', 
                              year: 'numeric', 
                              month: 'short', 
                              day: 'numeric' 
                            })}
                          </span>
                        </div>
                        <span className="text-base text-gray-500">
                          {new Date(event.date).toLocaleTimeString('en-US', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </span>
                      </motion.div>

                      <motion.div 
                        className="flex items-center justify-between bg-gray-50/50 rounded-xl p-3"
                        whileHover={{ scale: 1.02 }}
                      >
                        <div className="flex items-center">
                          <span className="text-2xl mr-3">📍</span>
                          <span className="font-medium text-gray-700">{event.location}</span>
                        </div>
                      </motion.div>

                      <div className="grid grid-cols-2 gap-3">
                        <motion.div 
                          className="flex items-center bg-gray-50/50 rounded-xl p-3"
                          whileHover={{ scale: 1.02 }}
                        >
                          <span className="text-xl mr-2">💰</span>
                          <span className="font-bold text-green-600">{event.price}</span>
                        </motion.div>
                        <motion.div 
                          className="flex items-center bg-gray-50/50 rounded-xl p-3"
                          whileHover={{ scale: 1.02 }}
                        >
                          <span className="text-xl mr-2">👥</span>
                          <span className="font-medium text-gray-600">{event.attendees}</span>
                        </motion.div>
                      </div>
                    </div>

                    {/* Countdown */}
                    <div className="mb-6 bg-gradient-to-r from-gray-50/50 to-white/50 rounded-2xl p-4">
                      <Countdown date={event.date} />
                    </div>

                    {/* Reserve Button */}
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform">
                        Reserve Your Seat ✨
                      </Button>
                    </motion.div>
                  </div>

                  {/* Hover Effect Particles */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-white rounded-full"
                        style={{
                          left: `${20 + i * 15}%`,
                          top: `${30 + i * 10}%`,
                        }}
                        animate={{
                          y: [-10, -30, -10],
                          opacity: [0, 1, 0],
                          scale: [0, 1, 0]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.2,
                          ease: "easeInOut"
                        }}
                      />
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>

            {/* Call to Action */}
            <motion.section 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mt-20 text-center bg-white/60 backdrop-blur-xl border border-white/20 rounded-3xl p-12 shadow-xl"
            >
              <motion.h2 
                className="text-4xl font-bold text-gray-900 mb-6"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                }}
              >
                Don&apos;t Miss Out! 🎉
              </motion.h2>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Join thousands of others at our incredible events. Book early to secure the best prices and experiences.
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button className="bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 text-white font-bold py-4 px-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                  View All Events 🚀
                </Button>
              </motion.div>
            </motion.section>
          </div>
        </section>
      </div>
    </div>
  );
}
