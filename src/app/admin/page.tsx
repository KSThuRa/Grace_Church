"use client";
import { motion } from "framer-motion";
import { Calendar, DollarSign, HandHeart, Plus, Users } from "lucide-react";
import Link from "next/link";
import { Avatar, Counter, PageHeading, Reveal, StatCard } from "@/components/ui";
import { attendance, donations, fmtDate, members, money, prayers } from "@/lib/data";

export default function AdminHome() {
  const max = Math.max(...attendance.map((a) => a.v));
  const total = donations.reduce((s, d) => s + d.amount, 0);
  return (
    <>
      <PageHeading title="Overview" subtitle="How your church family is doing this month." action={<Link href="/admin/events" className="btn-primary"><Plus size={16} /> New event</Link>} />
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard label="Total members" value={<Counter to={members.length * 200} />} icon={<Users size={20} />} hint="+4.2% this month" />
        <StatCard label="Giving (recent)" value={money(total)} icon={<DollarSign size={20} />} hint="+12% vs last month" delay={0.05} />
        <StatCard label="Upcoming events" value="6" icon={<Calendar size={20} />} delay={0.1} />
        <StatCard label="Open prayers" value={prayers.filter((p) => p.status !== "Answered").length} icon={<HandHeart size={20} />} delay={0.15} />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Reveal><div className="card p-6">
          <h2 className="text-xl font-semibold">Weekly attendance</h2><p className="text-sm text-muted">Average Sunday attendance, last 6 months</p>
          <div className="mt-6 flex h-56 items-end gap-3 sm:gap-5">
            {attendance.map((a, i) => (
              <div key={a.m} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-xs font-semibold text-muted">{a.v}</span>
                <motion.div initial={{ height: 0 }} whileInView={{ height: `${(a.v / max) * 100}%` }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.08, ease: "easeOut" }} className="w-full rounded-t-xl bg-gradient-to-t from-brand-700 to-brand-400" />
                <span className="text-xs text-muted">{a.m}</span>
              </div>))}
          </div>
        </div></Reveal>
        <Reveal delay={0.1}><div className="card p-6">
          <h2 className="text-xl font-semibold">New members</h2>
          <ul className="mt-4 space-y-3">{[...members].sort((a, b) => b.joined.localeCompare(a.joined)).slice(0, 5).map((m) => (
            <li key={m.id} className="flex items-center gap-3"><Avatar name={m.name} /><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{m.name}</p><p className="text-xs text-muted">Joined {fmtDate(m.joined)}</p></div><span className="text-xs text-gold-600">{m.role}</span></li>))}</ul>
          <Link href="/admin/members" className="btn-ghost mt-5 w-full">Manage members</Link>
        </div></Reveal>
      </div>
      <Reveal><div className="card mt-6 p-6">
        <h2 className="mb-4 text-xl font-semibold">Quick actions</h2>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[["/admin/members", "Add member"], ["/admin/sermons", "Upload sermon"], ["/admin/announcements", "Post announcement"], ["/admin/donations", "View donations"]].map(([h, l]) => (
            <Link key={h} href={h} className="rounded-xl border border-dashed border-line p-4 text-center text-sm font-semibold transition hover:border-brand-500 hover:bg-brand-500/5 hover:text-brand-600">{l}</Link>))}
        </div>
      </div></Reveal>
    </>
  );
}
