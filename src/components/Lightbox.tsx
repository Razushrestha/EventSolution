"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Lightbox({ open, src, alt, onClose }: { open: boolean; src: string; alt: string; onClose: () => void; }) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm grid place-items-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <motion.img
            onClick={(e) => e.stopPropagation()}
            src={src}
            alt={alt}
            className="max-h-[85dvh] max-w-[90vw] rounded-lg shadow-2xl"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
