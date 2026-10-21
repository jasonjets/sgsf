import {
  Award, BarChart3, CalendarDays, HandCoins, Handshake, HeartPulse, LayoutDashboard, Mail, Plug, ShieldCheck, Sparkles, Target, Users,
} from "lucide-react";

export const ADMIN_NAV = [
  {
    group: "Dashboard",
    items: [
      { href: "/admin", label: "Overview", icon: LayoutDashboard },
      { href: "/admin/fundraising", label: "Fundraising", icon: HandCoins },
      { href: "/admin/engagement", label: "Engagement", icon: HeartPulse },
      { href: "/admin/campaigns", label: "Campaigns", icon: Mail },
    ],
  },
  {
    group: "Programs",
    items: [
      { href: "/admin/mentors", label: "Mentors", icon: Handshake },
      { href: "/admin/scholarships", label: "Scholarships", icon: Award },
      { href: "/admin/events", label: "Events", icon: CalendarDays },
    ],
  },
  {
    group: "Impact",
    items: [
      { href: "/admin/impact", label: "Outcomes & Sponsors", icon: Target },
      { href: "/admin/ask", label: "Ask SGSF", icon: Sparkles, badge: "AI" },
    ],
  },
  {
    group: "Organization",
    items: [
      { href: "/admin/consent", label: "Consent Center", icon: ShieldCheck },
      { href: "/admin/people", label: "People", icon: Users },
      { href: "/admin/settings", label: "Integrations", icon: Plug },
    ],
  },
] as const;

export const ADMIN_REPORT_ICON = BarChart3;
