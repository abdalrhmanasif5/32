"use client";

import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";

export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 120, damping: 20, mass: 0.8 });

  useEffect(() => {
    if (inView) mv.set(value);
  }, [inView, mv, value]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const unsub = spring.on("change", (latest) => {
      el.textContent = `${Math.round(latest)}${suffix}`;
    });
    return () => unsub();
  }, [spring, suffix]);

  return <motion.span ref={ref} />;
}

