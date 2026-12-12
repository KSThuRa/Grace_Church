"use client";
import { Calendar, DollarSign, HandHeart, LayoutDashboard, Megaphone, Mic, Settings, Users } from "lucide-react";
import DashboardShell from "@/components/DashboardShell";

const nav = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/members", label: "Members", icon: Users },
  { href: "/admin/events", label: "Events", icon: Calendar },
  { href: "/admin/sermons", label: "Sermons", icon: Mic },
  { href: "/admin/donations", label: "Donations", icon: DollarSign },
  { href: "/admin/prayers", label: "Prayer Requests", icon: HandHeart },
  { href: "/admin/announcements", label: "Announcements", icon: Megaphone },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <DashboardShell role="admin" nav={nav}>{children}</DashboardShell>;
}
