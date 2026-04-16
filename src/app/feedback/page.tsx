"use client";

import { useState } from "react";
import Link from "next/link";
import BottomNav from "@/components/BottomNav";

const categories = [
  { value: "praise", label: "👍 칭찬", color: "#5a8a5c" },
  { value: "feature", label: "💡 기능제안", color: "#c78b2d" },
  { value: "bug", label: "🐛 버그신고", color: "#b85a5a" },
  { value: "other", label: "💬 기타", color: "#a83820" },
];

export default function FeedbackPage() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [content, setContent] = useState("");
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!selectedCategory || !content.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="page-container">
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "80dvh",
            padding: "40px 24px",
            textAlign: "center",
          }}
        >
          <div
            className="animate-scale-in"
            style={{ fontSize: "72px", marginBottom: "24px" }}
          >
            🎉
          </div>
          <h2
            className="animate-fade-in"
            style={{
              fontSize: "26px",
              fontWeight: 700,
              marginBottom: "10px",
              letterSpacing: "-0.03em",
            }}
          >
            감사합니다!
          </h2>
          <p
            className="animate-fade-in"
            style={{
              fontSize: "14px",
              color: "var(--on-surface-variant)",
              lineHeight: 1.7,
              animationDelay: "0.1s",
              opacity: 0,
            }}
          >
            소중한 의견을 보내주셨어요.<br />더 나은 서비스를 위해 노력하겠습니다!
          </p>
          <Link href="/mypage" style={{ textDecoration: "none" }}>
            <button
              className="btn-primary animate-fade-in"
              style={{ marginTop: "36px", animationDelay: "0.2s", opacity: 0 }}
            >
              돌아가기
            </button>
          </Link>
        </div>
        <BottomNav />
      </div>
    );
  }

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
        <h1>피드백 보내기</h1>
      </div>

      <div style={{ padding: "28px 20px" }}>
        {/* Category Selection */}
        <div className="animate-fade-in" style={{ marginBottom: "28px" }}>
          <label
            style={{
              fontSize: "14px",
              fontWeight: 600,
              color: "var(--on-surface)",
              marginBottom: "12px",
              display: "block",
            }}
          >
            카테고리를 선택해 주세요
          </label>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "10px",
            }}
          >
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                style={{
                  padding: "16px",
                  borderRadius: "var(--radius-md)",
                  background:
                    selectedCategory === cat.value
                      ? `${cat.color}18`
                      : "var(--surface-container-lowest)",
                  border: "none",
                  color:
                    selectedCategory === cat.value
                      ? cat.color
                      : "var(--on-surface)",
                  fontSize: "14px",
                  fontWeight: selectedCategory === cat.value ? 600 : 500,
                  cursor: "pointer",
                  transition: "all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div
          className="animate-fade-in"
          style={{ marginBottom: "28px", animationDelay: "0.1s", opacity: 0 }}
        >
          <label
            style={{
              fontSize: "14px",
              fontWeight: 600,
              color: "var(--on-surface)",
              marginBottom: "12px",
              display: "block",
            }}
          >
            의견을 들려주세요
          </label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="여기에 자유롭게 작성해 주세요..."
            rows={5}
            style={{
              width: "100%",
              padding: "18px",
              borderRadius: "var(--radius-md)",
              background: "var(--surface-container-low)",
              color: "var(--on-surface)",
              border: "none",
              fontSize: "14px",
              outline: "none",
              resize: "vertical",
              lineHeight: 1.7,
              fontFamily: "inherit",
              transition: "background 0.3s",
            }}
            onFocus={(e) => {
              e.currentTarget.style.background = "var(--surface-container-lowest)";
            }}
            onBlur={(e) => {
              e.currentTarget.style.background = "var(--surface-container-low)";
            }}
          />
        </div>

        {/* Rating */}
        <div
          className="animate-fade-in"
          style={{ marginBottom: "36px", animationDelay: "0.2s", opacity: 0 }}
        >
          <label
            style={{
              fontSize: "14px",
              fontWeight: 600,
              color: "var(--on-surface)",
              marginBottom: "12px",
              display: "block",
            }}
          >
            만족도 (선택)
          </label>
          <div style={{ display: "flex", gap: "10px" }}>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                style={{
                  fontSize: "32px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  filter: star <= rating ? "none" : "grayscale(1) opacity(0.3)",
                  transition: "all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)",
                  transform: star <= rating ? "scale(1.1)" : "scale(1)",
                }}
              >
                ⭐
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <button
          className="btn-primary animate-fade-in"
          onClick={handleSubmit}
          disabled={!selectedCategory || !content.trim()}
          style={{
            width: "100%",
            animationDelay: "0.3s",
            opacity: 0,
            ...(!(selectedCategory && content.trim()) && {
              background: "var(--surface-container-high)",
              color: "var(--on-surface-muted)",
              cursor: "not-allowed",
              boxShadow: "none",
            }),
          }}
        >
          📨 피드백 보내기
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
