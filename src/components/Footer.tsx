"use client";
import { Facebook, Instagram, Mail, MapPin, Phone, Send, Youtube } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";
import { church } from "@/lib/data";
import { useToast } from "./ui";

export default function Footer() {
  const toast = useToast();
  const [email, setEmail] = useState("");
  return (
    <footer className="relative mt-24 overflow-hidden bg-brand-950 text-white/80">
      <div className="absolute -top-32 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-brand-600/30 blur-[100px]" />
      <div className="container-x relative grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">{church.tagline} A welcoming family following Jesus together.</p>
          <div className="mt-5 flex gap-2">
            {[Facebook, Instagram, Youtube].map((I, i) => (
              <a key={i} href="#" aria-label="social" className="rounded-full bg-white/10 p-2.5 transition hover:-translate-y-1 hover:bg-gold-400 hover:text-brand-950"><I size={16} /></a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="mb-4 font-sans text-sm font-semibold uppercase tracking-widest text-gold-400">Explore</h4>
          <ul className="space-y-2 text-sm">
            {[["About", "/about"], ["Sermons", "/sermons"], ["Events", "/events"], ["Ministries", "/ministries"], ["Give", "/give"]].map(([l, h]) => (
              <li key={h}><Link href={h} className="transition hover:text-gold-300">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-sans text-sm font-semibold uppercase tracking-widest text-gold-400">Visit</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-gold-400" />{church.address}</li>
            <li className="flex gap-2"><Phone size={16} className="mt-0.5 shrink-0 text-gold-400" />{church.phone}</li>
            <li className="flex gap-2"><Mail size={16} className="mt-0.5 shrink-0 text-gold-400" />{church.email}</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-sans text-sm font-semibold uppercase tracking-widest text-gold-400">Stay Connected</h4>
          <form onSubmit={(e) => { e.preventDefault(); toast("Thanks for subscribing!"); setEmail(""); }} className="flex gap-2">
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" className="w-full rounded-full border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white outline-none placeholder:text-white/50 focus:border-gold-400" />
            <button aria-label="Subscribe" className="rounded-full bg-gold-400 p-3 text-brand-950 transition hover:bg-gold-300"><Send size={16} /></button>
          </form>
          <p className="mt-3 text-xs text-white/50">Weekly encouragement. No spam.</p>
        </div>
      </div>
      <div className="relative border-t border-white/10 py-6 text-center text-xs text-white/50">© {new Date().getFullYear()} {church.name}. All rights reserved.</div>
    </footer>
  );
}
