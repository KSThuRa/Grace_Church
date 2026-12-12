"use client";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

export default function PageHero({ eyebrow, title, subtitle, children }: { eyebrow: string; title: string; subtitle?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800 pb-20 pt-36 text-white">
      <div className="absolute -right-20 top-10 h-72 w-72 animate-float rounded-full bg-gold-500/25 blur-[90px]" />
      <div className="absolute -left-20 bottom-0 h-72 w-72 animate-float rounded-full bg-brand-500/30 blur-[90px]" style={{ animationDelay: "2s" }} />
      <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
      <div className="container-x relative text-center">
        <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="eyebrow">{eyebrow}</motion.span>
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.7 }} className="mx-auto mt-5 max-w-3xl text-4xl font-semibold sm:text-5xl lg:text-6xl">{title}</motion.h1>
        {subtitle && <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.7 }} className="mx-auto mt-4 max-w-2xl text-base text-white/70 sm:text-lg">{subtitle}</motion.p>}
        {children}
      </div>
    </section>
  );
}
