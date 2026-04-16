"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { getCharacterById } from "@/data/characters";
import BottomNav from "@/components/BottomNav";

export default function CharacterDetailPage() {
  const params = useParams();
  const character = getCharacterById(params.id as string);

  if (!character) {
    return (
      <div className="page-container" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <p style={{ color: "var(--on-surface-variant)" }}>인물을 찾을 수 없습니다.</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      {/* Hero Section — organic warm gradient */}
      <div
        style={{
          position: "relative",
          padding: "28px 20px 40px",
          background: `linear-gradient(160deg, ${character.themeColor}25 0%, var(--surface) 100%)`,
          overflow: "hidden",
        }}
      >
        {/* Background sunlight glow */}
        <div
          style={{
            position: "absolute",
            width: "260px",
            height: "260px",
            borderRadius: "50%",
            background: `radial-gradient(circle, ${character.themeColor}22, transparent 70%)`,
            top: "-60px",
            right: "-60px",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: "180px",
            height: "180px",
            borderRadius: "50%",
            background: `radial-gradient(circle, ${character.themeColor}18, transparent 70%)`,
            bottom: "-40px",
            left: "-40px",
          }}
        />

        {/* Back button */}
        <Link
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            color: "var(--on-surface-variant)",
            textDecoration: "none",
            fontSize: "14px",
            marginBottom: "28px",
            position: "relative",
            zIndex: 2,
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          돌아가기
        </Link>

        {/* Avatar */}
        <div
          className="animate-scale-in"
          style={{
            position: "relative",
            width: "108px",
            height: "108px",
            borderRadius: "50%",
            background: `${character.themeColor}25`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "52px",
            margin: "0 auto 20px",
            boxShadow: `0 8px 32px ${character.themeColor}25`,
            zIndex: 2,
          }}
        >
          {character.avatar}
        </div>

        {/* Name & Era */}
        <div className="animate-fade-in" style={{ textAlign: "center", position: "relative", zIndex: 2 }}>
          <h1
            style={{
              fontSize: "28px",
              fontWeight: 800,
              marginBottom: "6px",
              color: "var(--on-surface)",
              letterSpacing: "-0.03em",
            }}
          >
            {character.name}
          </h1>
          <p style={{ fontSize: "13px", color: character.themeColor, fontWeight: 600, letterSpacing: "0.02em" }}>
            {character.nameEn}
          </p>
          <p
            style={{
              fontSize: "12px",
              color: "var(--on-surface-muted)",
              marginTop: "6px",
            }}
          >
            📍 {character.era}
          </p>
        </div>
      </div>

      {/* Content */}
      <div
        className="animate-fade-in-up"
        style={{ padding: "28px 20px", opacity: 0, animationDelay: "0.2s" }}
      >
        {/* Personality Tags — Reflection Chips */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
            marginBottom: "24px",
            justifyContent: "center",
          }}
        >
          {character.personalityTraits.map((trait) => (
            <span
              key={trait}
              style={{
                fontSize: "13px",
                padding: "8px 18px",
                borderRadius: "var(--radius-full)",
                background: `${character.themeColor}18`,
                color: character.themeColor,
                fontWeight: 500,
              }}
            >
              {trait}
            </span>
          ))}
        </div>

        {/* Description */}
        <div
          className="card"
          style={{
            padding: "24px",
            marginBottom: "16px",
          }}
        >
          <h3
            style={{
              fontSize: "13px",
              fontWeight: 600,
              color: "var(--on-surface-variant)",
              marginBottom: "12px",
              letterSpacing: "0.02em",
            }}
          >
            📖 소개
          </h3>
          <p
            style={{
              fontSize: "15px",
              color: "var(--on-surface)",
              lineHeight: 1.9,
            }}
          >
            {character.description}
          </p>
        </div>

        {/* Keywords */}
        <div
          className="card"
          style={{
            padding: "24px",
            marginBottom: "32px",
          }}
        >
          <h3
            style={{
              fontSize: "13px",
              fontWeight: 600,
              color: "var(--on-surface-variant)",
              marginBottom: "14px",
              letterSpacing: "0.02em",
            }}
          >
            💡 이런 고민에 도움을 줄 수 있어요
          </h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {character.keywords.map((kw) => (
              <span
                key={kw}
                style={{
                  fontSize: "13px",
                  padding: "10px 16px",
                  borderRadius: "var(--radius-full)",
                  background: "var(--surface-container)",
                  color: "var(--on-surface)",
                  border: "none",
                }}
              >
                {kw}
              </span>
            ))}
          </div>
        </div>

        {/* CTA Button — gradient with character tone */}
        <Link
          href={`/chat/${character.id}`}
          style={{ textDecoration: "none", display: "block" }}
        >
          <button
            style={{
              width: "100%",
              padding: "20px",
              fontSize: "17px",
              fontWeight: 600,
              border: "none",
              borderRadius: "var(--radius-xl)",
              background: `linear-gradient(135deg, ${character.themeColor} 0%, ${character.themeColor}dd 100%)`,
              color: "#fff",
              boxShadow: `0 8px 32px ${character.themeColor}35`,
              cursor: "pointer",
              fontFamily: "var(--font-display), sans-serif",
              letterSpacing: "-0.01em",
              transition: "all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)",
            }}
          >
            💬 대화 시작하기
          </button>
        </Link>
      </div>

      <BottomNav />
    </div>
  );
}
