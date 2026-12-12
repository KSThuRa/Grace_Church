"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function IntroLoader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("grace_intro") === "1"; } catch {}
    if (seen) { setShow(false); return; }
    const t = setTimeout(() => { setShow(false); try { sessionStorage.setItem("grace_intro", "1"); } catch {} }, 2800);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div key="intro" className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-brand-950 text-white"
          exit={{ y: "-100%" }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}>
          <div className="absolute h-[520px] w-[520px] animate-glow rounded-full bg-brand-600/30 blur-[120px]" />
          <div className="absolute h-72 w-72 translate-x-24 translate-y-24 animate-glow rounded-full bg-gold-500/20 blur-[100px]" />
          <svg viewBox="0 0 100 120" className="relative h-28 w-24" fill="none" stroke="#e9c46a" strokeWidth="3" strokeLinecap="round">
            <motion.path d="M50 8 V112" initial={{ pathLength: 0 } as any} animate={{ pathLength: 1 } as any} transition={{ duration: 1.1, ease: "easeInOut" }} />
            <motion.path d="M22 38 H78" initial={{ pathLength: 0 } as any} animate={{ pathLength: 1 } as any} transition={{ duration: 0.9, delay: 0.7, ease: "easeInOut" }} />
          </svg>
          <motion.h1 className="relative mt-6 font-display text-3xl font-semibold tracking-wide sm:text-4xl"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.8 }}>
            Grace Community Church
          </motion.h1>
          <motion.p className="relative mt-2 text-sm tracking-[0.3em] text-gold-300 uppercase"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 0.8 }}>
            Come as you are
          </motion.p>
          <div className="relative mt-10 h-1 w-48 overflow-hidden rounded-full bg-white/10">
            <motion.div className="h-full rounded-full bg-gradient-to-r from-brand-400 to-gold-400" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 2.4, ease: "easeInOut" }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
