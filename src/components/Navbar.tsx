"use client";
import { AnimatePresence, motion } from "framer-motion";
import { LayoutDashboard, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { useAuth } from "@/lib/auth";

const links = [
  { href: "/", label: "Home" }, { href: "/about", label: "About" }, { href: "/sermons", label: "Sermons" },
  { href: "/events", label: "Events" }, { href: "/ministries", label: "Ministries" }, { href: "/give", label: "Give" }, { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const path = usePathname();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);

  const dash = user?.role === "admin" ? "/admin" : "/member";

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-line bg-surface/80 py-2 shadow-sm backdrop-blur-xl" : "py-4"}`}>
      <div className="container-x flex items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => {
            const active = l.href === "/" ? path === "/" : path.startsWith(l.href);
            return (
              <Link key={l.href} href={l.href} className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${active ? "text-brand-600" : "text-muted hover:text-fg"}`}>
                {active && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-brand-500/10" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
                {l.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {user ? (
            <Link href={dash} className="btn-primary hidden sm:inline-flex"><LayoutDashboard size={16} /> Dashboard</Link>
          ) : (
            <>
              <Link href="/login" className="btn-ghost hidden sm:inline-flex">Sign in</Link>
              <Link href="/register" className="btn-primary hidden sm:inline-flex">Join us</Link>
            </>
          )}
          <button className="rounded-full border border-line bg-card p-2.5 lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden lg:hidden">
            <div className="container-x pt-3">
              <div className="card flex flex-col gap-1 p-3 shadow-xl">
                {links.map((l, i) => (
                  <motion.div key={l.href} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                    <Link href={l.href} className={`block rounded-xl px-4 py-3 text-sm font-medium ${path === l.href ? "bg-brand-500/10 text-brand-600" : "text-fg hover:bg-brand-500/5"}`}>{l.label}</Link>
                  </motion.div>
                ))}
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {user ? <Link href={dash} className="btn-primary col-span-2">Dashboard</Link> : (
                    <><Link href="/login" className="btn-ghost">Sign in</Link><Link href="/register" className="btn-primary">Join us</Link></>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
