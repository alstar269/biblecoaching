"use client";

import Link from "next/link";
import BottomNav from "@/components/BottomNav";

const menuItems = [
  { icon: "📢", label: "공지사항", href: "/announcements", desc: "수련회 일정 및 안내" },
  { icon: "💬", label: "피드백 보내기", href: "/feedback", desc: "의견을 들려주세요" },
  { icon: "❓", label: "도움말 / FAQ", href: "#", desc: "자주 묻는 질문" },
];

export default function MyPage() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>마이페이지</h1>
      </div>

      {/* Profile Section — surface-container-low section creates boundary */}
      <div
        className="animate-fade-in"
        style={{
          padding: "36px 20px 28px",
          textAlign: "center",
          background: "var(--surface-container-low)",
        }}
      >
        <div
          style={{
            width: "88px",
            height: "88px",
            borderRadius: "50%",
            background: "var(--gradient-primary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "40px",
            margin: "0 auto 16px",
            boxShadow: "var(--shadow-md)",
          }}
        >
          😊
        </div>
        <h2
          style={{
            fontSize: "22px",
            fontWeight: 700,
            marginBottom: "6px",
            letterSpacing: "-0.02em",
          }}
        >
          은혜로운청소년
        </h2>
        <p style={{ fontSize: "13px", color: "var(--on-surface-variant)" }}>
          youth@example.com
        </p>
        <button
          style={{
            marginTop: "16px",
            padding: "10px 24px",
            borderRadius: "var(--radius-full)",
            background: "var(--surface-container-lowest)",
            color: "var(--on-surface)",
            border: "none",
            fontSize: "13px",
            fontWeight: 500,
            cursor: "pointer",
            transition: "all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          ✏️ 프로필 수정
        </button>
      </div>

      {/* Stats */}
      <div
        className="animate-fade-in"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          padding: "24px 20px",
          gap: "12px",
          animationDelay: "0.1s",
          opacity: 0,
        }}
      >
        {[
          { label: "대화 수", value: "3" },
          { label: "메시지", value: "35" },
          { label: "즐겨찾기", value: "2" },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{
              textAlign: "center",
              padding: "18px 12px",
              borderRadius: "var(--radius-lg)",
              background: "var(--surface-container-lowest)",
              border: "none",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <div
              style={{
                fontSize: "26px",
                fontWeight: 800,
                color: "var(--primary)",
                marginBottom: "4px",
                fontFamily: "var(--font-display), sans-serif",
                letterSpacing: "-0.03em",
              }}
            >
              {stat.value}
            </div>
            <div style={{ fontSize: "11px", color: "var(--on-surface-muted)" }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Menu Items */}
      <div
        className="animate-fade-in"
        style={{
          padding: "8px 20px",
          animationDelay: "0.2s",
          opacity: 0,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          {menuItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              style={{ textDecoration: "none" }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  padding: "18px 12px",
                  borderRadius: "var(--radius-md)",
                  transition: "background 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)",
                  cursor: "pointer",
                }}
              >
                <span style={{ fontSize: "22px" }}>{item.icon}</span>
                <div style={{ flex: 1 }}>
                  <p
                    style={{
                      fontSize: "15px",
                      fontWeight: 500,
                      color: "var(--on-surface)",
                    }}
                  >
                    {item.label}
                  </p>
                  <p style={{ fontSize: "12px", color: "var(--on-surface-muted)" }}>
                    {item.desc}
                  </p>
                </div>
                <span style={{ color: "var(--on-surface-muted)", fontSize: "14px" }}>›</span>
              </div>
            </Link>
          ))}

          {/* Logout — separated by whitespace (No-Line Rule) */}
          <div style={{ height: "12px" }} />
          <button
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              padding: "18px 12px",
              borderRadius: "var(--radius-md)",
              background: "none",
              border: "none",
              width: "100%",
              cursor: "pointer",
            }}
          >
            <span style={{ fontSize: "22px" }}>🚪</span>
            <p
              style={{
                fontSize: "15px",
                fontWeight: 500,
                color: "#b85a5a",
              }}
            >
              로그아웃
            </p>
          </button>
        </div>
      </div>

      {/* App Version */}
      <div style={{ textAlign: "center", padding: "20px", paddingBottom: "32px" }}>
        <p style={{ fontSize: "11px", color: "var(--on-surface-muted)" }}>
          BibleCoaching v1.0.0
        </p>
      </div>

      <BottomNav />
    </div>
  );
}
