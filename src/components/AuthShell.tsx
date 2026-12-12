"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import type { ReactNode } from "react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { verses } from "@/lib/data";

export default function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  const v = verses[1];
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-brand-950 via-brand-900 to-brand-700 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-20 top-1/4 h-80 w-80 animate-float rounded-full bg-gold-500/30 blur-[100px]" />
        <Logo light />
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }} className="relative">
          <p className="font-display text-4xl italic leading-snug">&ldquo;{v.text}&rdquo;</p>
          <p className="mt-4 text-sm font-semibold tracking-widest text-gold-300">{v.ref.toUpperCase()}</p>
        </motion.div>
        <p className="relative text-xs text-white/50">© Grace Community Church</p>
      </div>
      <div className="relative flex items-center justify-center p-6 sm:p-12">
        <div className="absolute right-4 top-4"><ThemeToggle /></div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <div className="mb-8 lg:hidden"><Logo /></div>
          <h1 className="text-3xl font-semibold sm:text-4xl">{title}</h1>
          <p className="mt-2 text-muted">{subtitle}</p>
          <div className="mt-8">{children}</div>
          <p className="mt-8 text-center text-sm text-muted"><Link href="/" className="hover:text-brand-600">← Back to website</Link></p>
        </motion.div>
      </div>
    </div>
  );
}
