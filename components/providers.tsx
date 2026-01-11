"use client";

import * as React from "react";
import { SessionProvider } from "next-auth/react";
import { Toaster } from "sonner";
import { PageTransition } from "@/components/motion/page-transition";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <PageTransition />
      {children}
      <Toaster
        position="top-center"
        richColors
        closeButton
        toastOptions={{
          style: {
            background: "rgba(18,18,24,0.92)",
            border: "1px solid rgba(140,90,255,0.22)",
            color: "white"
          }
        }}
      />
    </SessionProvider>
  );
}

