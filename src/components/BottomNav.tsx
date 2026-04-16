"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ACTIVE_COLOR = "#a83820";
const INACTIVE_COLOR = "#8a8a7e";

const navItems = [
  {
    label: "홈",
    href: "/",
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? ACTIVE_COLOR : INACTIVE_COLOR} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    label: "대화기록",
    href: "/history",
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? ACTIVE_COLOR : INACTIVE_COLOR} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
      </svg>
    ),
  },
  {
    label: "마이페이지",
    href: "/mypage",
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? ACTIVE_COLOR : INACTIVE_COLOR} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
];

export default function BottomNav() {
  const pathname = usePathname();

  // 채팅, 로그인 화면에서는 네비게이션 숨기기
  if (pathname.startsWith("/chat") || pathname.startsWith("/login")) {
    return null;
  }

  return (
    <nav
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        height: "var(--nav-height)",
        background: "rgba(252, 249, 244, 0.7)",
        backdropFilter: "blur(20px) saturate(140%)",
        WebkitBackdropFilter: "blur(20px) saturate(140%)",
        borderTop: "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-around",
        paddingBottom: "var(--safe-bottom)",
        boxShadow: "var(--shadow-sunlight)",
      }}
    >
      {navItems.map((item) => {
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "4px",
              textDecoration: "none",
              padding: "10px 20px",
              borderRadius: "var(--radius-full)",
              transition: "all 0.35s cubic-bezier(0.2, 0.8, 0.2, 1)",
              position: "relative",
              background: isActive ? "var(--surface-container)" : "transparent",
            }}
          >
            {item.icon(isActive)}
            <span
              style={{
                fontSize: "11px",
                fontWeight: isActive ? 600 : 400,
                color: isActive ? "var(--primary)" : "var(--on-surface-muted)",
                transition: "color 0.3s ease",
              }}
            >
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
