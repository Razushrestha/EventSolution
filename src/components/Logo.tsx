"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Logo() {
  return (
    <motion.div whileHover={{ scale: 1.03 }} className="select-none">
      <Link href="/" aria-label="Eventify home" className="block">
        <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-[#FF3B30] to-[#007BFF] bg-clip-text text-transparent">
          Eventify
        </span>
      </Link>
    </motion.div>
  );
}
