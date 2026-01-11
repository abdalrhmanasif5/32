"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";

export function PageTransition() {
  const pathname = usePathname();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        className="pointer-events-none fixed inset-0 z-[60]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0 }}
        exit={{ opacity: 1 }}
        transition={{ duration: 0.18, ease: "easeOut" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/15 to-black/35" />
      </motion.div>
    </AnimatePresence>
  );
}

