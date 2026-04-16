"use client";

import { useState } from "react";
import Link from "next/link";
import BottomNav from "@/components/BottomNav";

const announcements = [
  {
    id: "ann-1",
    title: "🎉 수련회 첫째 날 프로그램 안내",
    content:
      "오전 9시: 개회예배\n오전 10시: 아이스브레이킹\n오후 1시: BibleCoaching 앱 소개 및 체험\n오후 3시: 조별 나눔 시간\n오후 7시: 저녁 집회\n\n모든 참가자는 오전 8시 30분까지 대강당에 모여주세요!",
    date: "2024년 7월 22일",
    isNew: true,
  },
  {
    id: "ann-2",
    title: "📱 BibleCoaching 앱 사용법 안내",
    content:
      "1. 홈 화면에서 대화하고 싶은 성경 인물을 선택하세요.\n2. 편하게 여러분의 고민이나 궁금한 점을 이야기해 주세요.\n3. 대화 내용은 자동으로 저장되며, '대화기록'에서 다시 볼 수 있어요.\n\n※ 하루에 최대 50번의 메시지를 보낼 수 있습니다.",
    date: "2024년 7월 21일",
    isNew: true,
  },
  {
    id: "ann-3",
    title: "🙏 수련회 기간 중 주의사항",
    content:
      "1. 소등 시간(밤 11시) 이후에는 조용히 해주세요.\n2. 외출 시 반드시 인솔자에게 알려주세요.\n3. 귀중품은 개인이 관리해 주세요.\n4. 알레르기가 있는 분은 사전에 알려주세요.",
    date: "2024년 7월 20일",
    isNew: false,
  },
];

export default function AnnouncementsPage() {
  const [expanded, setExpanded] = useState<string | null>(announcements[0].id);

  return (
    <div className="page-container">
      <div className="page-header">
        <Link
          href="/mypage"
          style={{
            color: "var(--on-surface-variant)",
            marginRight: "12px",
            display: "flex",
            alignItems: "center",
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
        </Link>
        <h1>공지사항</h1>
      </div>

      <div style={{ padding: "20px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {announcements.map((ann, i) => (
            <div
              key={ann.id}
              className="card animate-fade-in"
              style={{
                overflow: "hidden",
                animationDelay: `${0.08 * i}s`,
                opacity: 0,
              }}
            >
              <button
                onClick={() => setExpanded(expanded === ann.id ? null : ann.id)}
                style={{
                  width: "100%",
                  padding: "18px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  textAlign: "left",
                }}
              >
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      marginBottom: "6px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "14px",
                        fontWeight: 600,
                        color: "var(--on-surface)",
                      }}
                    >
                      {ann.title}
                    </span>
                    {ann.isNew && (
                      <span
                        style={{
                          fontSize: "10px",
                          padding: "3px 8px",
                          borderRadius: "var(--radius-full)",
                          background: "var(--primary)",
                          color: "var(--on-primary)",
                          fontWeight: 600,
                        }}
                      >
                        NEW
                      </span>
                    )}
                  </div>
                  <span style={{ fontSize: "11px", color: "var(--on-surface-muted)" }}>
                    {ann.date}
                  </span>
                </div>
                <span
                  style={{
                    color: "var(--on-surface-muted)",
                    fontSize: "14px",
                    transform: expanded === ann.id ? "rotate(180deg)" : "rotate(0)",
                    transition: "transform 0.3s ease",
                  }}
                >
                  ▼
                </span>
              </button>

              {expanded === ann.id && (
                <div
                  className="animate-slide-up"
                  style={{
                    padding: "0 18px 20px",
                    marginTop: "4px",
                  }}
                >
                  {/* No divider — surface-container-low sub-block creates separation */}
                  <div
                    style={{
                      background: "var(--surface-container-low)",
                      borderRadius: "var(--radius-md)",
                      padding: "16px 18px",
                    }}
                  >
                    <p
                      style={{
                        fontSize: "14px",
                        color: "var(--on-surface-variant)",
                        lineHeight: 1.8,
                        whiteSpace: "pre-line",
                      }}
                    >
                      {ann.content}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
