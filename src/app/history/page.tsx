"use client";

import Link from "next/link";
import { mockConversations } from "@/data/mockConversations";
import BottomNav from "@/components/BottomNav";

export default function HistoryPage() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>대화 기록</h1>
      </div>

      <div style={{ padding: "20px" }}>
        {mockConversations.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "80px 20px",
            }}
          >
            <div style={{ fontSize: "56px", marginBottom: "20px" }}>💬</div>
            <p style={{ fontSize: "17px", fontWeight: 700, color: "var(--on-surface)", marginBottom: "8px", letterSpacing: "-0.02em" }}>
              아직 대화가 없어요
            </p>
            <p style={{ fontSize: "13px", color: "var(--on-surface-variant)", lineHeight: 1.7 }}>
              성경 인물과 첫 대화를<br />시작해 보세요!
            </p>
            <Link href="/" style={{ textDecoration: "none" }}>
              <button className="btn-primary" style={{ marginTop: "28px" }}>
                인물 둘러보기
              </button>
            </Link>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {mockConversations.map((conv, i) => (
              <Link
                key={conv.id}
                href={`/chat/${conv.characterId}`}
                style={{
                  textDecoration: "none",
                  animation: `fadeIn 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) ${0.08 * i}s forwards`,
                  opacity: 0,
                }}
              >
                <div
                  className="card"
                  style={{
                    padding: "18px",
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                  }}
                >
                  <div
                    style={{
                      width: "52px",
                      height: "52px",
                      borderRadius: "50%",
                      background: "var(--surface-container)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "24px",
                      flexShrink: 0,
                    }}
                  >
                    {conv.characterAvatar}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "4px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "15px",
                          fontWeight: 600,
                          color: "var(--on-surface)",
                        }}
                      >
                        {conv.characterName}
                      </span>
                      <span
                        style={{ fontSize: "11px", color: "var(--on-surface-muted)" }}
                      >
                        {conv.updatedAt}
                      </span>
                    </div>
                    <p
                      style={{
                        fontSize: "14px",
                        fontWeight: 500,
                        color: "var(--on-surface)",
                        marginBottom: "4px",
                      }}
                    >
                      {conv.title}
                    </p>
                    <p
                      style={{
                        fontSize: "12px",
                        color: "var(--on-surface-variant)",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {conv.lastMessage}
                    </p>
                  </div>
                  <div
                    style={{
                      background: "var(--gradient-primary)",
                      borderRadius: "var(--radius-full)",
                      padding: "3px 10px",
                      fontSize: "11px",
                      color: "var(--on-primary)",
                      fontWeight: 600,
                      flexShrink: 0,
                    }}
                  >
                    {conv.messageCount}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
