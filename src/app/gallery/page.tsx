
"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Lightbox from "@/components/Lightbox";

const tabs = [
  { name: "All", emoji: "🎨", color: "from-purple-500 to-pink-500" },
  { name: "Weddings", emoji: "💍", color: "from-pink-500 to-rose-500" },
  { name: "Corporate", emoji: "🏢", color: "from-blue-500 to-indigo-500" },
  { name: "Concerts", emoji: "🎵", color: "from-orange-500 to-red-500" },
  { name: "Parties", emoji: "🎉", color: "from-green-500 to-emerald-500" },
] as const;

export default function GalleryPage() {
  const [active, setActive] = useState<string>("All");
  const [open, setOpen] = useState(false);
  const [img, setImg] = useState("");
  const [visibleCount, setVisibleCount] = useState(8); // Show 8 images initially

  // Simplified gallery data with images and descriptions
  const images = [
    {
      id: 1,
      src: "/next.svg",
      alt: "Elegant Wedding Ceremony",
      tag: "Weddings",
      description: "Beautiful outdoor wedding ceremony with stunning floral arrangements",
    },
    {
      id: 2,
      src: "/next.svg",
      alt: "Corporate Gala Event",
      tag: "Corporate",
      description: "Annual corporate gala with sophisticated lighting and decor",
    },
    {
      id: 3,
      src: "/next.svg",
      alt: "Live Concert Performance",
      tag: "Concerts",
      description: "Energetic live music performance with dynamic stage lighting",
    },
    {
      id: 4,
      src: "/next.svg",
      alt: "Birthday Party Celebration",
      tag: "Parties",
      description: "Colorful birthday party with creative themed decorations",
    },
    {
      id: 5,
      src: "/next.svg",
      alt: "Romantic Wedding Reception",
      tag: "Weddings",
      description: "Intimate wedding reception under starlit sky",
    },
    {
      id: 6,
      src: "/next.svg",
      alt: "Corporate Conference",
      tag: "Corporate",
      description: "Modern conference setup with innovative presentation design",
    },
    {
      id: 7,
      src: "/next.svg",
      alt: "Music Festival Stage",
      tag: "Concerts",
      description: "Main stage setup at annual music festival",
    },
    {
      id: 8,
      src: "/next.svg",
      alt: "Anniversary Celebration",
      tag: "Parties",
      description: "Golden anniversary celebration with elegant table settings",
    },
    {
      id: 9,
      src: "/next.svg",
      alt: "Garden Wedding Venue",
      tag: "Weddings",
      description: "Enchanting garden wedding with natural beauty",
    },
    {
      id: 10,
      src: "/next.svg",
      alt: "Product Launch Event",
      tag: "Corporate",
      description: "High-tech product launch with futuristic lighting",
    },
    {
      id: 11,
      src: "/next.svg",
      alt: "Jazz Concert Evening",
      tag: "Concerts",
      description: "Intimate jazz performance in cozy venue",
    },
    {
      id: 12,
      src: "/next.svg",
      alt: "Graduation Party",
      tag: "Parties",
      description: "Joyful graduation celebration with family and friends",
    }
  ];

  const filtered = active === "All" ? images : images.filter((img) => img.tag === active);
  const visibleImages = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const handleSeeMore = () => {
    setVisibleCount(prev => Math.min(prev + 8, filtered.length));
  };

  const handleCategoryChange = (category: string) => {
    setActive(category);
    setVisibleCount(8); // Reset to 8 when switching categories
  };

  const getActiveTab = () => tabs.find(tab => tab.name === active) || tabs[0];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const imageVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.8
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 10
      }
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background - Same as Navbar */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,59,48,0.30),transparent_50%),radial-gradient(circle_at_80%_30%,rgba(0,123,255,0.30),transparent_50%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.h1 
            className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4"
            animate={{ 
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            style={{ backgroundSize: "200% 200%" }}
          >
            📸 Our Gallery
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
          >
            Capturing life&apos;s most precious moments with artistic excellence and creative vision
          </motion.p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <div className="flex flex-wrap justify-center gap-3">
            {tabs.map((tab) => (
              <motion.button
                key={tab.name}
                onClick={() => handleCategoryChange(tab.name)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  tab.name === active
                    ? `bg-gradient-to-r ${tab.color} text-white shadow-lg shadow-purple-500/25`
                    : "bg-white/60 dark:bg-white/10 backdrop-blur-md border border-white/20 text-gray-700 dark:text-gray-300 hover:bg-white/80 dark:hover:bg-white/20"
                }`}
              >
                <span className="mr-2">{tab.emoji}</span>
                {tab.name}
                <span className="ml-2 text-sm opacity-75">
                  ({tab.name === "All" ? images.length : images.filter(img => img.tag === tab.name).length})
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Gallery Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {visibleImages.map((img) => (
              <motion.div
                key={img.id}
                variants={imageVariants}
                whileHover={{ 
                  y: -10,
                  scale: 1.03,
                  transition: { type: "spring", stiffness: 300 }
                }}
                className="group cursor-pointer"
                onClick={() => {
                  setImg(img.src);
                  setOpen(true);
                }}
              >
                <div className="relative bg-white/60 dark:bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-lg hover:shadow-2xl transition-all duration-300">
                  {/* Image Container */}
                  <div className="relative aspect-square bg-gray-200 dark:bg-gray-700 rounded-xl overflow-hidden mb-4">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  {/* Image Info */}
                  <div className="space-y-2">
                    <h3 className="font-semibold text-gray-800 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                      {img.alt}
                    </h3>
                    <p className="text-base text-gray-600 dark:text-gray-300">
                      {img.description}
                    </p>
                    
                    {/* Category Badge */}
                    <div className="pt-2">
                      <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r ${getActiveTab().color}/20 text-gray-700 dark:text-gray-300`}>
                        {getActiveTab().emoji} {img.tag}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* See More Button */}
        {hasMore && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex justify-center mt-12"
          >
            <motion.button
              onClick={handleSeeMore}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-semibold shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300 flex items-center gap-2"
            >
              <span>See More</span>
              <motion.span
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                ✨
              </motion.span>
              <span className="text-base opacity-75">
                ({filtered.length - visibleCount} more)
              </span>
            </motion.button>
          </motion.div>
        )}
      </div>

      <Lightbox 
        open={open} 
        src={img} 
        alt="Gallery Preview" 
        onClose={() => setOpen(false)} 
      />
    </div>
  );
}
