"use client";
import { Calendar, Heart, HandHeart, Play, Users } from "lucide-react";
import Link from "next/link";
import { Reveal, StatCard, useToast } from "@/components/ui";
import { events, fmtDate, sermons, verses } from "@/lib/data";
import { useAuth } from "@/lib/auth";

export default function MemberHome() {
  const { user } = useAuth();
  const toast = useToast();
  const v = verses[new Date().getDate() % verses.length];
  return (
    <div className="space-y-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-800 to-brand-950 p-6 text-white sm:p-10">
          <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-gold-500/30 blur-[80px]" />
          <p className="relative text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">Verse of the day</p>
          <p className="relative mt-3 max-w-2xl font-display text-2xl italic leading-snug sm:text-3xl">&ldquo;{v.text}&rdquo;</p>
          <p className="relative mt-3 text-sm text-white/60">{v.ref} · Blessings, {user?.name.split(" ")[0]}!</p>
        </div>
      </Reveal>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Sermons watched" value="12" icon={<Play size={20} />} hint="+3 this month" />
        <StatCard label="Small groups" value="2" icon={<Users size={20} />} delay={0.05} />
        <StatCard label="Given this year" value="$1,850" icon={<Heart size={20} />} delay={0.1} />
        <StatCard label="Prayers shared" value="5" icon={<HandHeart size={20} />} delay={0.15} />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal><div className="card p-6">
          <div className="mb-4 flex items-center justify-between"><h2 className="text-xl font-semibold">Upcoming events</h2><Link href="/events" className="text-sm font-semibold text-brand-600">See all</Link></div>
          <ul className="space-y-3">{events.slice(0, 4).map((e) => (
            <li key={e.id} className="flex items-center justify-between gap-3 rounded-xl border border-line p-3 transition hover:border-brand-400">
              <div className="flex items-center gap-3"><span className="rounded-lg bg-brand-500/10 p-2 text-brand-600"><Calendar size={16} /></span><div><p className="text-sm font-semibold">{e.title}</p><p className="text-xs text-muted">{fmtDate(e.date)} · {e.time}</p></div></div>
              <button onClick={() => toast("RSVP confirmed!")} className="btn-ghost !px-3 !py-1.5 text-xs">RSVP</button>
            </li>))}</ul>
        </div></Reveal>
        <Reveal delay={0.1}><div className="card p-6">
          <div className="mb-4 flex items-center justify-between"><h2 className="text-xl font-semibold">Continue watching</h2><Link href="/member/sermons" className="text-sm font-semibold text-brand-600">Library</Link></div>
          <ul className="space-y-3">{sermons.slice(0, 3).map((s, i) => (
            <li key={s.id} className="flex items-center gap-3">
              <span className="flex h-14 w-20 shrink-0 items-center justify-center rounded-xl text-white" style={{ background: `linear-gradient(135deg, hsl(${s.hue} 70% 30%), hsl(${s.hue + 40} 70% 55%))` }}><Play size={16} /></span>
              <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{s.title}</p><div className="mt-2 h-1.5 overflow-hidden rounded-full bg-brand-500/10"><div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-gold-500" style={{ width: `${[70, 35, 10][i]}%` }} /></div></div>
            </li>))}</ul>
        </div></Reveal>
      </div>
    </div>
  );
}
