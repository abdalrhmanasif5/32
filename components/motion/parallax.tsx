"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import * as React from "react";

export function Parallax({
  children,
  amount = 14
}: {
  children: React.ReactNode;
  amount?: number;
}) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, amount]);
  return <motion.div style={{ y }}>{children}</motion.div>;
}

