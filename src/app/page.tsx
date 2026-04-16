"use client";

import { useState, useEffect } from "react";
import { characters } from "@/data/characters";
import { mockConversations } from "@/data/mockConversations";
import CharacterCard from "@/components/CharacterCard";
import BottomNav from "@/components/BottomNav";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";
import { User } from "@supabase/supabase-js";

function SplashScreen({ onFinish }: { onFinish: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onFinish, 2000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "var(--gradient-splash)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 100,
      }}
    >
      {/* Logo area */}
      <div className="animate-float" style={{ marginBottom: "28px" }}>
        <div
          style={{
            width: "108px",
            height: "108px",
            borderRadius: "var(--radius-lg)",
            background: "var(--gradient-primary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "52px",
            boxShadow: "var(--shadow-lg)",
          }}
        >
          ✝️
        </div>
      </div>

      <h1
        className="gradient-text animate-fade-in"
        style={{
          fontSize: "32px",
          fontWeight: 800,
          marginBottom: "10px",
          letterSpacing: "-0.04em",
        }}
      >
        BibleCoaching
      </h1>

      <p
        className="animate-fade-in"
        style={{
          fontSize: "14px",
          color: "var(--on-surface-variant)",
          animationDelay: "0.3s",
          opacity: 0,
        }}
      >
        성경 속 인물과 대화해 보세요
      </p>

      {/* Loading dots */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          marginTop: "52px",
        }}
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "var(--primary)",
              animation: `typingDot 1.4s infinite ${i * 0.2}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  const [showSplash, setShowSplash] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
    });
  }, []);

  useEffect(() => {
    if (!showSplash) {
      setTimeout(() => setIsVisible(true), 100);
    }
  }, [showSplash]);

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <div className="page-container">
      {/* Header greeting — asymmetric left gutter */}
      <div
        style={{
          padding: "28px 20px 0 28px",
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(12px)",
          transition: "all 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <div>
          <p style={{ fontSize: "14px", color: "var(--on-surface-variant)", marginBottom: "6px", display: "flex", alignItems: "center", gap: "6px" }}>
            {user ? (
              <>
                {user.user_metadata?.avatar_url && (
                  <img src={user.user_metadata.avatar_url} alt="Profile" style={{ width: "20px", height: "20px", borderRadius: "50%" }} />
                )}
                안녕하세요, {user.user_metadata?.full_name || user.email?.split('@')[0]}님 👋
              </>
            ) : (
              '안녕하세요 👋'
            )}
          </p>
          <h1
            style={{
              fontSize: "26px",
              fontWeight: 700,
              lineHeight: 1.35,
              letterSpacing: "-0.03em",
            }}
          >
            오늘은 <span className="gradient-text">누구와</span><br />이야기할까요?
          </h1>
        </div>
        {user ? (
          <button
            onClick={async () => {
              const supabase = createClient();
              await supabase.auth.signOut();
              setUser(null);
            }}
            style={{
              padding: "10px 16px",
              borderRadius: "var(--radius-full)",
              background: "var(--surface-container)",
              color: "var(--on-surface-variant)",
              border: "none",
              fontSize: "12px",
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)",
            }}
          >
            로그아웃
          </button>
        ) : (
          <Link href="/login" style={{ textDecoration: "none" }}>
            <button
              style={{
                padding: "10px 16px",
                borderRadius: "var(--radius-full)",
                background: "var(--surface-container)",
                color: "var(--on-surface)",
                border: "none",
                fontSize: "12px",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)",
              }}
            >
              로그인 / 가입
            </button>
          </Link>
        )}
      </div>

      {/* Notice banner — atmospheric */}
      <div
        style={{
          margin: "20px 20px",
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(12px)",
          transition: "all 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) 0.1s",
        }}
      >
        <Link href="/announcements" style={{ textDecoration: "none" }}>
          <div
            style={{
              padding: "14px 18px",
              borderRadius: "var(--radius-lg)",
              background: "var(--surface-container)",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <span style={{ fontSize: "18px" }}>📢</span>
            <span style={{ fontSize: "13px", color: "var(--on-surface-variant)", flex: 1, lineHeight: 1.5 }}>
              수련회 첫째 날 프로그램 안내를 확인하세요!
            </span>
            <span style={{ fontSize: "14px", color: "var(--on-surface-muted)" }}>›</span>
          </div>
        </Link>
      </div>

      {/* Character Carousel */}
      <section
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(12px)",
          transition: "all 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) 0.2s",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 28px",
            marginBottom: "16px",
          }}
        >
          <h2 style={{ fontSize: "18px", fontWeight: 700, letterSpacing: "-0.02em" }}>성경 인물</h2>
          <span style={{ fontSize: "12px", color: "var(--on-surface-muted)" }}>
            {characters.length}명
          </span>
        </div>

        <div
          style={{
            display: "flex",
            gap: "12px",
            overflowX: "auto",
            padding: "4px 20px 8px",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {characters.map((char, i) => (
            <CharacterCard key={char.id} character={char} index={i} />
          ))}
        </div>
      </section>

      {/* Recent Conversations */}
      <section
        style={{
          padding: "32px 20px 24px 28px",
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(12px)",
          transition: "all 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) 0.3s",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "14px",
            paddingRight: "8px",
          }}
        >
          <h2 style={{ fontSize: "18px", fontWeight: 700, letterSpacing: "-0.02em" }}>최근 대화</h2>
          <Link
            href="/history"
            style={{
              fontSize: "12px",
              color: "var(--primary)",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            전체 보기 ›
          </Link>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {mockConversations.map((conv, i) => (
            <Link
              key={conv.id}
              href={`/chat/${conv.characterId}`}
              style={{
                textDecoration: "none",
                animation: `fadeIn 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) ${0.1 * i}s forwards`,
                opacity: 0,
              }}
            >
              <div
                className="card"
                style={{
                  padding: "16px 18px",
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "50%",
                    background: "var(--surface-container)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "22px",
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
                        fontSize: "14px",
                        fontWeight: 600,
                        color: "var(--on-surface)",
                      }}
                    >
                      {conv.characterName}
                    </span>
                    <span style={{ fontSize: "11px", color: "var(--on-surface-muted)" }}>
                      {conv.updatedAt}
                    </span>
                  </div>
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
              </div>
            </Link>
          ))}
        </div>
      </section>

      <BottomNav />
    </div>
  );
}
