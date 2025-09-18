"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

// Removed duplicate Category type definition

interface BlogPost {
  slug: string;
  title: string;
  category: Category;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  featured: boolean;
}

const posts: BlogPost[] = [
  {
    slug: "ultimate-wedding-planning-guide-2026",
    title: "The Ultimate Wedding Planning Guide for 2026",
    category: "Wedding Planning",
    excerpt: "Discover the latest trends, essential checklists, and expert tips for planning your dream wedding in 2026.",
    author: "Sarah Johnson",
    date: "2025-09-15",
    readTime: "8 min read",
    image: "💒",
    featured: true
  },
  {
    slug: "corporate-event-networking-strategies",
    title: "10 Proven Networking Strategies for Corporate Events",
    category: "Corporate Events",
    excerpt: "Transform your corporate events into powerful networking opportunities with these expert-proven strategies.",
    author: "Michael Chen",
    date: "2025-09-12",
    readTime: "6 min read",
    image: "🤝",
    featured: false
  },
  {
    slug: "event-technology-trends-2026",
    title: "Revolutionary Event Technology Trends Shaping 2026",
    category: "Technology",
    excerpt: "Explore cutting-edge technologies that are revolutionizing the event industry and creating unforgettable experiences.",
    author: "Alex Rivera",
    date: "2025-09-10",
    readTime: "10 min read",
    image: "🚀",
    featured: true
  },
  {
    slug: "sustainable-event-planning-tips",
    title: "Eco-Friendly Event Planning: A Sustainable Approach",
    category: "Event Tips",
    excerpt: "Learn how to create stunning events while minimizing environmental impact with these practical sustainability tips.",
    author: "Emma Green",
    date: "2025-09-08",
    readTime: "7 min read",
    image: "🌱",
    featured: false
  },
  {
    slug: "behind-scenes-concert-production",
    title: "Behind the Scenes: Producing a 10,000-Person Concert",
    category: "Behind the Scenes",
    excerpt: "Go behind the curtain to see what it takes to orchestrate a massive concert production from start to finish.",
    author: "David Park",
    date: "2025-09-05",
    readTime: "12 min read",
    image: "🎵",
    featured: false
  },
  {
    slug: "venue-selection-ultimate-guide",
    title: "The Ultimate Guide to Perfect Venue Selection",
    category: "Event Tips",
    excerpt: "Master the art of venue selection with insider tips, checklists, and common pitfalls to avoid.",
    author: "Lisa Wang",
    date: "2025-09-03",
    readTime: "9 min read",
    image: "🏛️",
    featured: false
  },
  {
    slug: "event-catering-trends-2026",
    title: "Hottest Event Catering Trends Taking Over 2026",
    category: "Trends",
    excerpt: "From molecular gastronomy to sustainable sourcing, discover the catering trends that will wow your guests.",
    author: "Chef Marco",
    date: "2025-09-01",
    readTime: "5 min read",
    image: "🍽️",
    featured: false
  },
  {
    slug: "virtual-hybrid-event-best-practices",
    title: "Virtual & Hybrid Events: Best Practices for 2026",
    category: "Technology",
    excerpt: "Navigate the future of events with proven strategies for creating engaging virtual and hybrid experiences.",
    author: "Nina Rodriguez",
    date: "2025-08-28",
    readTime: "11 min read",
    image: "💻",
    featured: true
  }
];

const categories = ["All", "Event Tips", "Wedding Planning", "Corporate Events", "Behind the Scenes", "Trends", "Technology"] as const;

type Category = typeof categories[number];

const categoryColors: Record<Category, string> = {
  "All": "from-gray-500 to-slate-600",
  "Event Tips": "from-blue-500 to-cyan-500",
  "Wedding Planning": "from-pink-500 to-rose-500", 
  "Corporate Events": "from-purple-500 to-indigo-500",
  "Behind the Scenes": "from-green-500 to-emerald-500",
  "Trends": "from-orange-500 to-red-500",
  "Technology": "from-teal-500 to-blue-500"
};

export default function BlogPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<(typeof categories)[number]>("All");

  const filtered = useMemo(() => {
    return posts.filter((p) =>
      (cat === "All" || p.category === cat) &&
      (p.title.toLowerCase().includes(q.toLowerCase()) || 
       p.excerpt.toLowerCase().includes(q.toLowerCase()) ||
       p.author.toLowerCase().includes(q.toLowerCase()))
    );
  }, [q, cat]);

  const featuredPosts = filtered.filter(p => p.featured);
  const regularPosts = filtered.filter(p => !p.featured);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-pink-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-200/20 to-pink-300/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            rotate: -360,
            scale: [1.2, 1, 1.2],
          }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-blue-200/20 to-indigo-300/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, 120, 0],
            y: [0, -60, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/3 right-1/4 w-60 h-60 bg-gradient-to-br from-green-200/15 to-emerald-300/15 rounded-full blur-2xl"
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
                className="text-6xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent mb-6"
                animate={{ 
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                Event Insights Blog
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed"
              >
                Discover expert insights, trends, and behind-the-scenes stories from the world of event planning and management.
              </motion.p>
              
              {/* Floating Blog Icons */}
              <div className="mt-8 flex justify-center space-x-6">
                {["✍️", "📝", "💡", "📖", "🎯"].map((icon, index) => (
                  <motion.div
                    key={index}
                    className="text-4xl"
                    animate={{
                      y: [0, -15, 0],
                      rotate: [0, 8, -8, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      delay: index * 0.4,
                      ease: "easeInOut"
                    }}
                  >
                    {icon}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Search and Filter Section */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-white/60 backdrop-blur-xl border border-white/20 rounded-3xl p-8 mb-16 shadow-xl"
            >
              <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
                {/* Search Input */}
                <motion.div 
                  className="flex-1 max-w-md relative"
                  whileFocus={{ scale: 1.02 }}
                >
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="text-2xl">🔍</span>
                  </div>
                  <input
                    type="search"
                    placeholder="Search articles, authors, topics..."
                    className="w-full pl-14 pr-4 py-4 rounded-2xl border border-gray-200/50 bg-white/70 backdrop-blur-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent transition-all duration-300"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    aria-label="Search posts"
                  />
                </motion.div>

                {/* Category Filters */}
                <div className="flex gap-3 flex-wrap justify-center">
                  {categories.map((c, index) => (
                    <motion.button
                      key={c}
                      onClick={() => setCat(c)}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className={`px-6 py-3 rounded-2xl text-base font-semibold transition-all duration-300 ${
                        c === cat
                          ? `text-white bg-gradient-to-r ${categoryColors[c]} shadow-lg`
                          : "bg-white/50 text-gray-700 border border-gray-200/50 hover:bg-white/70 hover:shadow-md"
                      }`}
                    >
                      {c}
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Featured Posts */}
            {featuredPosts.length > 0 && (
              <motion.section 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="mb-16"
              >
                <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                  ⭐ Featured Articles
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {featuredPosts.slice(0, 2).map((post, index) => (
                    <motion.article
                      key={post.slug}
                      initial={{ opacity: 0, y: 30, scale: 0.95 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ 
                        delay: index * 0.2,
                        duration: 0.6,
                        type: "spring",
                        bounce: 0.2
                      }}
                      whileHover={{ 
                        y: -8, 
                        scale: 1.02,
                        rotateX: 5,
                      }}
                      className="group bg-white/70 backdrop-blur-xl border border-white/20 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 relative"
                    >
                      {/* Featured Badge */}
                      <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow-lg z-10">
                        FEATURED ⭐
                      </div>

                      {/* Gradient Background */}
                      <div className={`h-48 bg-gradient-to-br ${categoryColors[post.category]} relative overflow-hidden`}>
                        <motion.div 
                          className="absolute inset-0 bg-black/20"
                          whileHover={{ opacity: 0.3 }}
                          transition={{ duration: 0.3 }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <motion.span 
                            className="text-8xl opacity-60"
                            animate={{ 
                              rotate: [0, 10, -10, 0],
                              scale: [1, 1.1, 1]
                            }}
                            transition={{ 
                              duration: 6,
                              repeat: Infinity,
                              ease: "easeInOut",
                              delay: index * 0.3
                            }}
                          >
                            {post.image}
                          </motion.span>
                        </div>
                      </div>

                      <div className="p-8">
                        {/* Category & Date */}
                        <div className="flex items-center justify-between mb-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold text-white bg-gradient-to-r ${categoryColors[post.category]}`}>
                            {post.category}
                          </span>
                          <span className="text-base text-gray-500">{post.date}</span>
                        </div>

                        {/* Title */}
                        <motion.h3 
                          className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 transition-all duration-300"
                        >
                          {post.title}
                        </motion.h3>

                        {/* Excerpt */}
                        <p className="text-gray-600 mb-6 leading-relaxed">
                          {post.excerpt}
                        </p>

                        {/* Author & Read Time */}
                        <div className="flex items-center justify-between mb-6">
                          <div className="flex items-center">
                            <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center mr-3">
                              <span className="text-white font-bold text-base">
                                {post.author.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <span className="text-base text-gray-700 font-medium">{post.author}</span>
                          </div>
                          <span className="text-base text-gray-500">{post.readTime}</span>
                        </div>

                        {/* Read More Link */}
                        <Link href={`/blog/${post.slug}`}>
                          <motion.div
                            whileHover={{ x: 5 }}
                            className="inline-flex items-center text-purple-600 hover:text-purple-700 font-semibold transition-colors duration-300"
                          >
                            Read Full Article 
                            <motion.span 
                              className="ml-2 text-xl"
                              animate={{ x: [0, 5, 0] }}
                              transition={{ duration: 1.5, repeat: Infinity }}
                            >
                              →
                            </motion.span>
                          </motion.div>
                        </Link>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </motion.section>
            )}

            {/* Regular Posts Grid */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                📚 All Articles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {regularPosts.map((post, index) => (
                  <motion.article
                    key={post.slug}
                    initial={{ opacity: 0, y: 40, scale: 0.9 }}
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
                    }}
                    className="group bg-white/70 backdrop-blur-xl border border-white/20 rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    {/* Image Header */}
                    <div className={`h-40 bg-gradient-to-br ${categoryColors[post.category]} relative overflow-hidden`}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.span 
                          className="text-6xl opacity-70"
                          whileHover={{ 
                            rotate: 360,
                            scale: 1.2
                          }}
                          transition={{ duration: 0.5 }}
                        >
                          {post.image}
                        </motion.span>
                      </div>
                    </div>

                    <div className="p-6">
                      {/* Category */}
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold text-white bg-gradient-to-r ${categoryColors[post.category]} mb-3 inline-block`}>
                        {post.category}
                      </span>

                      {/* Title */}
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors duration-300">
                        {post.title}
                      </h3>

                      {/* Excerpt */}
                      <p className="text-gray-600 text-base mb-4 leading-relaxed">
                        {post.excerpt}
                      </p>

                      {/* Meta Info */}
                      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                        <span>{post.author}</span>
                        <span>{post.readTime}</span>
                      </div>

                      {/* Read More */}
                      <Link href={`/blog/${post.slug}`}>
                        <motion.div
                          whileHover={{ x: 3 }}
                          className="inline-flex items-center text-purple-600 hover:text-purple-700 font-medium text-base transition-colors duration-300"
                        >
                          Read More 
                          <span className="ml-1">→</span>
                        </motion.div>
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </div>
            </motion.section>

            {/* Newsletter Signup CTA */}
            <motion.section 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mt-20 bg-gradient-to-r from-white/10 via-purple-600/20 to-white/10 backdrop-blur-lg border border-white/30 rounded-3xl p-12 text-center shadow-2xl"
            >
              <motion.h2 
                className="text-4xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent"
                animate={{
                  scale: [1, 1.05, 1]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity
                }}
              >
                Stay Updated! 📬
              </motion.h2>
              <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-700">
                Get the latest event planning tips, industry insights, and exclusive content delivered straight to your inbox.
              </p>
              <motion.div 
                className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
                whileHover={{ scale: 1.02 }}
              >
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-4 rounded-2xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 backdrop-blur-sm bg-white/80 border border-white/30"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-purple-600 to-purple-700 text-white font-bold py-4 px-8 rounded-2xl hover:from-purple-700 hover:to-purple-800 transition-all duration-300 shadow-lg"
                >
                  Subscribe ✨
                </motion.button>
              </motion.div>
            </motion.section>
          </div>
        </section>
      </div>
    </div>
  );
}
