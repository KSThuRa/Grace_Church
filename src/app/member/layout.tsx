"use client";
import { BookOpen, Calendar, HandHeart, Heart, LayoutDashboard, User, Users } from "lucide-react";
import DashboardShell from "@/components/DashboardShell";

const nav = [
  { href: "/member", label: "Dashboard", icon: LayoutDashboard },
  { href: "/member/sermons", label: "Sermons", icon: BookOpen },
  { href: "/member/groups", label: "Small Groups", icon: Users },
  { href: "/member/giving", label: "My Giving", icon: Heart },
  { href: "/member/prayer", label: "Prayer Wall", icon: HandHeart },
  { href: "/member/profile", label: "Profile", icon: User },
];
export default function MemberLayout({ children }: { children: React.ReactNode }) {
  return <DashboardShell role="member" nav={nav}>{children}</DashboardShell>;
}
