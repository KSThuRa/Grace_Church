"use client";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Calendar, Clock, Heart, MapPin, Play, Quote, Users, HandHeart, Baby, Zap, Music, Globe } from "lucide-react";
import Link from "next/link";
import { Counter, Reveal, useToast } from "@/components/ui";
import { church, events, fmtDate, ministries, sermons, testimonials, verses } from "@/lib/data";

const icons: Record<string, typeof Users> = { Baby, Zap, Music, Globe, Users, HandHeart };

export default function Home() {
  const toast = useToast();
  const v = verses[0];
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800 pt-28 text-white">
        <div className="absolute -right-24 top-20 h-96 w-96 animate-float rounded-full bg-gold-500/25 blur-[110px]" />
        <div className="absolute -left-24 bottom-10 h-96 w-96 animate-float rounded-full bg-brand-500/40 blur-[110px]" style={{ animationDelay: "3s" }} />
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
        <div className="absolute right-[8%] top-1/2 hidden -translate-y-1/2 animate-spin-slow opacity-10 lg:block">
          <svg width="520" height="520" viewBox="0 0 100 100" fill="none" stroke="#e9c46a" strokeWidth=".4"><circle cx="50" cy="50" r="48" /><circle cx="50" cy="50" r="36" /><path d="M50 2V98M2 50H98" /></svg>
        </div>
        <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-[1.2fr_.8fr]">
          <div>
            <motion.span initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.6 }} className="eyebrow">✦ Welcome home</motion.span>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.75, duration: 0.8 }} className="mt-6 text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
              Come as you are.<br /><span className="bg-gradient-to-r from-gold-300 to-gold-500 bg-clip-text text-transparent">Leave transformed.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.95, duration: 0.8 }} className="mt-6 max-w-xl text-lg text-white/70">
              Grace Community is a church family in the heart of the city, loving God, loving people, and serving the world with the hope of Jesus.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.1, duration: 0.8 }} className="mt-9 flex flex-wrap gap-3">
              <Link href="/register" className="btn-gold">Plan your visit <ArrowRight size={16} /></Link>
              <Link href="/sermons" className="btn border border-white/25 bg-white/5 text-white backdrop-blur hover:bg-white/15"><Play size={16} /> Watch latest sermon</Link>
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.92, y: 40 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: 3.2, duration: 0.9 }} className="glass rounded-3xl p-6 shadow-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">Service Times</p>
            <div className="mt-4 space-y-3">
              {church.services.map((s) => (
                <div key={s.name} className="flex items-center gap-3 rounded-2xl bg-white/10 p-4 transition hover:bg-white/15">
                  <span className="rounded-xl bg-gold-400/20 p-2.5 text-gold-300"><Clock size={18} /></span>
                  <div><p className="font-semibold">{s.name}</p><p className="text-sm text-white/60">{s.time}</p></div>
                </div>
              ))}
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm text-white/60"><MapPin size={14} className="text-gold-400" />{church.address}</p>
          </motion.div>
        </div>
      </section>

      {/* VERSE MARQUEE */}
      <div className="overflow-hidden border-y border-line bg-card py-4">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
          {[...verses, ...verses, ...verses, ...verses].map((x, i) => (
            <span key={i} className="flex items-center gap-12 font-display text-lg italic text-muted">&ldquo;{x.text}&rdquo; <b className="font-sans text-xs not-italic tracking-widest text-gold-600">{x.ref.toUpperCase()}</b><span className="text-gold-500">✦</span></span>
          ))}
        </div>
      </div>

      {/* STATS */}
      <section className="container-x grid grid-cols-2 gap-6 py-20 lg:grid-cols-4">
        {[["Members & families", 1200, "+", Users], ["Weekly small groups", 48, "", Heart], ["Years of ministry", 32, "", BookOpen], ["Meals served yearly", 15000, "+", HandHeart]].map(([l, n, s, I], i) => {
          const Icon = I as typeof Users;
          return (
            <Reveal key={String(l)} delay={i * 0.08}>
              <div className="card-hover p-6 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500/15 to-gold-400/25 text-brand-600"><Icon size={22} /></span>
                <p className="mt-4 font-display text-4xl font-semibold"><Counter to={n as number} suffix={s as string} /></p>
                <p className="mt-1 text-sm text-muted">{l as string}</p>
              </div>
            </Reveal>
          );
        })}
      </section>

      {/* WELCOME */}
      <section className="container-x grid items-center gap-12 pb-24 lg:grid-cols-2">
        <Reveal>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-gold-500 shadow-2xl">
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(#fff 1.5px, transparent 1.5px)", backgroundSize: "22px 22px" }} />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center text-white">
              <Quote size={36} className="text-gold-300" />
              <p className="mt-4 font-display text-2xl italic leading-snug sm:text-3xl">{v.text}</p>
              <p className="mt-4 text-sm font-semibold tracking-widest text-gold-300">{v.ref.toUpperCase()}</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <span className="eyebrow">Who we are</span>
          <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">A place to <span className="text-gradient">belong</span>, believe and become</h2>
          <p className="mt-5 leading-relaxed text-muted">We are a diverse, multi-generational church committed to the Bible, to prayer, and to one another. Whether you&apos;re exploring faith for the first time or have walked with Jesus for decades, there&apos;s a seat for you here.</p>
          <ul className="mt-6 space-y-3">
            {["Bible-centered, practical teaching", "Warm community and life-giving small groups", "Ministries for kids, youth and families"].map((t) => (
              <li key={t} className="flex items-center gap-3 text-sm font-medium"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold-400/20 text-xs text-gold-600">✓</span>{t}</li>
            ))}
          </ul>
          <Link href="/about" className="btn-primary mt-8">Our story <ArrowRight size={16} /></Link>
        </Reveal>
      </section>

      {/* LATEST SERMONS */}
      <section className="bg-brand-500/5 py-24">
        <div className="container-x">
          <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div><span className="eyebrow">Latest messages</span><h2 className="mt-4 text-4xl font-semibold">Hear the Word</h2></div>
            <Link href="/sermons" className="btn-ghost">All sermons <ArrowRight size={16} /></Link>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {sermons.slice(0, 3).map((s, i) => (
              <Reveal key={s.id} delay={i * 0.1}>
                <div className="card-hover group overflow-hidden">
                  <div className="relative flex aspect-video items-center justify-center" style={{ background: `linear-gradient(135deg, hsl(${s.hue} 70% 30%), hsl(${s.hue + 40} 70% 55%))` }}>
                    <button onClick={() => toast(`Playing “${s.title}”`)} aria-label="Play" className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-brand-800 shadow-xl transition group-hover:scale-110"><Play size={22} className="ml-0.5" /></button>
                    <span className="absolute bottom-3 right-3 rounded-full bg-black/40 px-2.5 py-0.5 text-xs text-white backdrop-blur">{s.duration}</span>
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-widest text-gold-600">{s.series} · {fmtDate(s.date)}</p>
                    <h3 className="mt-2 text-xl font-semibold">{s.title}</h3>
                    <p className="mt-1 text-sm text-muted">{s.speaker} · {s.verse}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section className="container-x py-24">
        <Reveal className="mb-12 text-center"><span className="eyebrow">Mark your calendar</span><h2 className="mt-4 text-4xl font-semibold">Upcoming events</h2></Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          {events.slice(0, 3).map((e, i) => {
            const d = new Date(e.date + "T12:00:00");
            return (
              <Reveal key={e.id} delay={i * 0.1}>
                <div className="card-hover flex gap-5 p-5">
                  <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-brand-700 to-brand-600 text-white">
                    <span className="text-xs uppercase tracking-widest text-gold-300">{d.toLocaleDateString("en-US", { month: "short" })}</span>
                    <span className="font-display text-3xl font-semibold leading-none">{d.getDate()}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold leading-snug">{e.title}</h3>
                    <p className="mt-2 flex items-center gap-1.5 text-sm text-muted"><Clock size={14} />{e.time}</p>
                    <p className="flex items-center gap-1.5 text-sm text-muted"><MapPin size={14} />{e.location}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
        <div className="mt-10 text-center"><Link href="/events" className="btn-primary"><Calendar size={16} /> View all events</Link></div>
      </section>

      {/* MINISTRIES */}
      <section className="bg-brand-500/5 py-24">
        <div className="container-x">
          <Reveal className="mb-12 text-center"><span className="eyebrow">Get involved</span><h2 className="mt-4 text-4xl font-semibold">Ministries for every season</h2></Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ministries.map((m, i) => {
              const Icon = icons[m.icon] ?? Users;
              return (
                <Reveal key={m.name} delay={i * 0.07}>
                  <div className="card-hover group p-6">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white"><Icon size={22} /></span>
                    <h3 className="mt-4 text-xl font-semibold">{m.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{m.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container-x py-24">
        <Reveal className="mb-12 text-center"><span className="eyebrow">Stories of grace</span><h2 className="mt-4 text-4xl font-semibold">Life at Grace</h2></Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className="card-hover h-full p-6">
                <Quote className="text-gold-500" />
                <blockquote className="mt-3 leading-relaxed text-muted">{t.text}</blockquote>
                <figcaption className="mt-5 border-t border-line pt-4"><p className="font-semibold">{t.name}</p><p className="text-xs text-muted">{t.role}</p></figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-800 to-brand-950 px-6 py-16 text-center text-white sm:px-16">
            <div className="absolute -right-10 -top-10 h-60 w-60 rounded-full bg-gold-500/30 blur-[80px]" />
            <h2 className="relative text-3xl font-semibold sm:text-5xl">We saved you a seat.</h2>
            <p className="relative mx-auto mt-4 max-w-xl text-white/70">Create a free account to access member resources, join a small group, and stay connected all week long.</p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/register" className="btn-gold">Join the family</Link>
              <Link href="/contact" className="btn border border-white/25 text-white hover:bg-white/10">Ask a question</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
