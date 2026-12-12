"use client";
import { AnimatePresence, motion } from "framer-motion";
import { LogOut, Menu, X, Home, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { Avatar } from "./ui";
import { useAuth, type Role } from "@/lib/auth";

export type NavItem = { href: string; label: string; icon: LucideIcon };

export default function DashboardShell({ role, nav, children }: { role: Role; nav: NavItem[]; children: ReactNode }) {
  const { user, ready, logout } = useAuth();
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const allowed = !!user && (role === "member" ? true : user.role === "admin");

  useEffect(() => {
    if (!ready) return;
    if (!user) router.replace(`/login?next=${encodeURIComponent(path)}`);
    else if (!allowed) router.replace("/member");
  }, [ready, user, allowed, path, router]);
  useEffect(() => setOpen(false), [path]);

  if (!ready || !allowed) {
    return <div className="flex min-h-screen items-center justify-center"><div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600" /></div>;
  }

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="px-5 py-5"><Logo /></div>
      <p className="px-6 pb-2 pt-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-muted">{role === "admin" ? "Administration" : "Member Area"}</p>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3">
        {nav.map((n) => {
          const active = n.href === `/${role}` ? path === n.href : path.startsWith(n.href);
          return (
            <Link key={n.href} href={n.href} className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${active ? "text-white" : "text-muted hover:bg-brand-500/10 hover:text-fg"}`}>
              {active && <motion.span layoutId={`side-${role}`} className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-brand-700 to-brand-600 shadow-lg shadow-brand-700/30" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <n.icon size={18} /> {n.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-line p-3">
        <Link href="/" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted transition hover:bg-brand-500/10 hover:text-fg"><Home size={18} /> Public website</Link>
        <button onClick={() => { logout(); router.push("/"); }} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-red-500 transition hover:bg-red-500/10"><LogOut size={18} /> Sign out</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-surface">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-line bg-card lg:block">{sidebar}</aside>
      <AnimatePresence>
        {open && (
          <>
            <motion.div className="fixed inset-0 z-40 bg-brand-950/60 backdrop-blur-sm lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.aside className="fixed inset-y-0 left-0 z-50 w-72 border-r border-line bg-card lg:hidden" initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "spring", damping: 30, stiffness: 300 }}>
              <button className="absolute right-3 top-4 rounded-full p-2 text-muted" onClick={() => setOpen(false)} aria-label="Close"><X size={18} /></button>
              {sidebar}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-surface/80 px-4 py-3 backdrop-blur-xl sm:px-6">
          <button className="rounded-full border border-line bg-card p-2.5 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={18} /></button>
          <p className="hidden text-sm text-muted lg:block">Welcome back, <span className="font-semibold text-fg">{user!.name.split(" ")[0]}</span> 👋</p>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <div className="flex items-center gap-2.5 rounded-full border border-line bg-card py-1 pl-1 pr-4">
              <Avatar name={user!.name} />
              <div className="hidden text-xs leading-tight sm:block"><p className="font-semibold">{user!.name}</p><p className="capitalize text-muted">{user!.role}</p></div>
            </div>
          </div>
        </header>
        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
