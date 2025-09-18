"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Button from "@/components/Button";

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-pink-50 to-red-50">
        {/* Enhanced background with floating elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute -top-20 -right-20 w-96 h-96 bg-gradient-to-br from-purple-300 to-pink-300 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              rotate: [360, 180, 0],
              opacity: [0.15, 0.25, 0.15],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute -bottom-20 -left-20 w-80 h-80 bg-gradient-to-br from-pink-300 to-red-300 rounded-full blur-3xl"
          />
          
          {/* Floating sparkle elements */}
          <motion.div
            animate={{
              y: [-20, 20, -20],
              x: [-10, 10, -10],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-1/4 left-1/4 w-3 h-3 bg-purple-400 rounded-full"
          />
          <motion.div
            animate={{
              y: [20, -20, 20],
              x: [10, -10, 10],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-1/3 right-1/3 w-4 h-4 bg-pink-400 rounded-full"
          />
          <motion.div
            animate={{
              y: [-15, 15, -15],
              x: [15, -15, 15],
              opacity: [0.5, 0.9, 0.5],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute bottom-1/3 left-1/2 w-2 h-2 bg-red-400 rounded-full"
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold leading-tight mb-8">
            Create <span className="brand-gradient-text">Magical</span>
            <br />
            <span className="brand-gradient-text">Moments</span> That Last
          </h1>
          <p className="text-xl sm:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed mb-10">
            From intimate celebrations to grand spectacles, we transform your vision into 
            <span className="brand-gradient-text font-semibold"> unforgettable experiences</span> with 
            meticulous attention to every detail.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link href="/contact">
              <Button className="px-8 py-4 text-lg font-semibold shadow-2xl rounded-2xl">
                Start Planning Now
              </Button>
            </Link>
            <Link href="/gallery" className="px-8 py-4 text-lg font-semibold text-purple-700 bg-white/80 backdrop-blur-sm border border-purple-200 rounded-2xl">
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 opacity-40" />
        
        {/* Subtle background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.02, 0.05, 0.02],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-1/4 right-10 w-64 h-64 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.1, 1, 1.1],
              opacity: [0.03, 0.06, 0.03],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute bottom-1/4 left-10 w-72 h-72 bg-gradient-to-br from-pink-200 to-red-200 rounded-full blur-3xl"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-purple-100 text-purple-700 text-base font-semibold mb-6">
              OUR SERVICES
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Complete Event <span className="brand-gradient-text">Solutions</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From concept to execution, we handle every detail to make your event unforgettable.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "💝",
                title: "Weddings",
                description: "Dream weddings tailored to your love story"
              },
              {
                icon: "🏢",
                title: "Corporate Events",
                description: "Professional meetings and conferences"
              },
              {
                icon: "🎉",
                title: "Celebrations",
                description: "Birthdays, anniversaries, and parties"
              },
              {
                icon: "🎭",
                title: "Entertainment",
                description: "Concerts, shows, and performances"
              }
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-purple-200 transform hover:-translate-y-2"
              >
                <motion.div 
                  className="text-4xl mb-6"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  {service.icon}
                </motion.div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-purple-700 transition-colors duration-300">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-24 bg-gradient-to-br from-purple-25 via-pink-25 to-red-25 relative overflow-hidden" style={{background: 'linear-gradient(135deg, #faf7ff 0%, #fdf2f8 50%, #fef7f7 100%)'}}>
        {/* Subtle background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.03, 0.08, 0.03],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full blur-3xl"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-2 rounded-full bg-white/80 text-purple-700 text-base font-semibold mb-6">
                ABOUT US
              </span>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                10+ Years of Creating <span className="brand-gradient-text">Memorable Events</span>
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                We are passionate event planners dedicated to bringing your vision to life. 
                With over a decade of experience, we&apos;ve successfully organized hundreds of events, 
                from intimate gatherings to grand celebrations.
              </p>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Our team of creative professionals ensures every detail is perfect, 
                so you can focus on enjoying your special moment.
              </p>
              <Link href="/about">
                <Button className="px-8 py-4 text-lg font-semibold rounded-2xl">
                  Learn More About Us
                </Button>
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-white rounded-3xl p-8 shadow-2xl">
                <div className="grid grid-cols-2 gap-6 text-center">
                  <div>
                    <div className="text-3xl font-bold brand-gradient-text">500+</div>
                    <div className="text-gray-600 text-base">Events Completed</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold brand-gradient-text">100%</div>
                    <div className="text-gray-600 text-base">Client Satisfaction</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold brand-gradient-text">50+</div>
                    <div className="text-gray-600 text-base">Vendor Partners</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold brand-gradient-text">24/7</div>
                    <div className="text-gray-600 text-base">Support Available</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Portfolio/Gallery Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-purple-100 text-purple-700 text-base font-semibold mb-6">
              OUR WORK
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Recent Event <span className="brand-gradient-text">Highlights</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Take a look at some of our most memorable events and celebrations.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Elegant Wedding Reception",
                category: "Wedding",
                image: "🌸"
              },
              {
                title: "Corporate Gala Night",
                category: "Corporate",
                image: "✨"
              },
              {
                title: "Birthday Celebration",
                category: "Party",
                image: "🎂"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-100 to-pink-100 aspect-square flex items-center justify-center text-6xl hover:scale-105 transition-transform duration-300">
                  {item.image}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                </div>
                <div className="mt-4">
                  <div className="text-base text-purple-600 font-semibold">{item.category}</div>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-purple-700 transition-colors">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Link href="/gallery">
              <Button className="px-8 py-4 text-lg font-semibold rounded-2xl">
                View Full Gallery
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gradient-to-br from-purple-50 via-pink-50 to-red-50 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.05, 0.15, 0.05],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-10 right-10 w-48 h-48 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full blur-2xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.08, 0.18, 0.08],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute bottom-10 left-10 w-56 h-56 bg-gradient-to-br from-pink-200 to-red-200 rounded-full blur-2xl"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-white/80 text-purple-700 text-base font-semibold mb-6">
              TESTIMONIALS
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              What Our <span className="brand-gradient-text">Clients Say</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Don&apos;t just take our word for it - hear from our satisfied clients.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah & Michael",
                event: "Wedding",
                text: "Absolutely perfect! They made our dream wedding come true with every detail executed flawlessly.",
                rating: 5
              },
              {
                name: "Tech Corp Inc.",
                event: "Corporate Event",
                text: "Professional, reliable, and creative. Our annual conference was a huge success thanks to their team.",
                rating: 5
              },
              {
                name: "Emma Johnson",
                event: "Birthday Party",
                text: "My 30th birthday party was magical! The decoration and coordination were beyond my expectations.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">&ldquo;{testimonial.text}&rdquo;</p>
                <div className="border-t pt-4">
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-base text-purple-600">{testimonial.event}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-24 bg-gradient-to-br from-purple-100 via-pink-100 to-red-100 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-purple-300 to-pink-300 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.1, 1, 1.1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-br from-pink-300 to-red-300 rounded-full blur-3xl"
          />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-8">
              Ready to Plan Your <span className="brand-gradient-text">Dream Event?</span>
            </h2>
            <p className="text-xl text-gray-700 mb-10 max-w-2xl mx-auto leading-relaxed">
              Contact us today for a free consultation and let&apos;s create something extraordinary together.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/contact">
                <Button className="px-10 py-4 text-lg font-bold rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-300">
                  Get Free Consultation
                </Button>
              </Link>
              <Link href="/gallery" className="px-10 py-4 text-lg font-semibold text-purple-700 bg-white/80 backdrop-blur-sm border-2 border-purple-200 rounded-2xl hover:bg-white hover:border-purple-300 hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                View Our Portfolio
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
