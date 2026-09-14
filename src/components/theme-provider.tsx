"use client";

import {ThemeProvider, ThemeProviderProps} from "next-themes";
import {MotionConfig} from "framer-motion";
import {useState, useEffect} from "react";
import {EASE_OUT} from "@/lib/motion";

export default function Providers({children, ...props}: ThemeProviderProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // `reducedMotion="user"` makes every framer-motion animation honour the OS setting.
  const withMotion = (
    <MotionConfig reducedMotion="user" transition={{ease: EASE_OUT}}>
      {children}
    </MotionConfig>
  );

  if (!mounted) {
    return withMotion; // Render children without ThemeProvider during SSR
  }

  return <ThemeProvider {...props}>{withMotion}</ThemeProvider>; // Wrap children with ThemeProvider after mount
}