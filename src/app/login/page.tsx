"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { createClient } from "@/utils/supabase/client";

function LoginContent() {
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const errorParam = searchParams.get("error");
  const errorDescription = searchParams.get("error_description");
  const authError = searchParams.get("auth_error");

  const displayError = errorDescription || authError || (errorParam === "auth_callback_failed" ? "소셜 로그인 인증에 실패했습니다." : null);
  const supabase = createClient();

  const handleGoogleLogin = async () => {
    setLoading(true);
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
  };

  const handleKakaoLogin = async () => {
    setLoading(true);
    await supabase.auth.signInWithOAuth({
      provider: "kakao",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
  };

  return (
    <div
      style={{
        minHeight: "100dvh",
        background: "var(--gradient-splash)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background sunlight decorations */}
      <div
        style={{
          position: "absolute",
          width: "360px",
          height: "360px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(168, 56, 32, 0.12), transparent 70%)",
          top: "-80px",
          right: "-100px",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "260px",
          height: "260px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(199, 139, 45, 0.14), transparent 70%)",
          bottom: "80px",
          left: "-80px",
        }}
      />

      {/* Error Banner */}
      {displayError && (
        <div
          style={{
            background: "rgba(184, 90, 90, 0.12)",
            color: "#b85a5a",
            padding: "14px 18px",
            borderRadius: "var(--radius-md)",
            marginBottom: "20px",
            fontSize: "13px",
            textAlign: "center",
            maxWidth: "360px",
            width: "100%",
            zIndex: 10,
          }}
        >
          {decodeURIComponent(displayError)}
        </div>
      )}

      {/* Logo */}
      <div className="animate-fade-in" style={{ marginBottom: "36px", textAlign: "center" }}>
        <div
          style={{
            width: "96px",
            height: "96px",
            borderRadius: "var(--radius-lg)",
            background: "var(--gradient-primary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "48px",
            margin: "0 auto 24px",
            boxShadow: "var(--shadow-lg)",
          }}
        >
          ✝️
        </div>
        <h1
          className="gradient-text"
          style={{
            fontSize: "32px",
            fontWeight: 800,
            marginBottom: "10px",
            letterSpacing: "-0.04em",
          }}
        >
          BibleCoaching
        </h1>
        <p style={{ fontSize: "14px", color: "var(--on-surface-variant)", lineHeight: 1.6 }}>
          성경 속 인물과 대화하며<br />코칭을 받아보세요
        </p>
      </div>

      {/* Social Login Buttons */}
      <div
        className="animate-fade-in"
        style={{
          width: "100%",
          maxWidth: "360px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          animationDelay: "0.2s",
          opacity: 0,
          zIndex: 10,
        }}
      >
        {/* Google Login */}
        <button
          onClick={handleGoogleLogin}
          disabled={loading}
          style={{
            width: "100%",
            padding: "16px",
            borderRadius: "var(--radius-xl)",
            background: "var(--surface-container-lowest)",
            color: "#333",
            border: "none",
            fontSize: "15px",
            fontWeight: 600,
            cursor: loading ? "not-allowed" : "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            transition: "all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)",
            boxShadow: "var(--shadow-sm)",
            opacity: loading ? 0.7 : 1,
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
          </svg>
          Google로 시작하기
        </button>

        {/* Kakao Login */}
        <button
          onClick={handleKakaoLogin}
          disabled={loading}
          style={{
            width: "100%",
            padding: "16px",
            borderRadius: "var(--radius-xl)",
            background: "#FEE500",
            color: "#191919",
            border: "none",
            fontSize: "15px",
            fontWeight: 600,
            cursor: loading ? "not-allowed" : "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            transition: "all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)",
            boxShadow: "var(--shadow-sm)",
            opacity: loading ? 0.7 : 1,
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#191919">
            <path d="M12 3C6.48 3 2 6.36 2 10.44c0 2.62 1.75 4.93 4.38 6.24l-1.12 4.12a.3.3 0 00.46.33l4.8-3.18c.48.06.97.09 1.48.09 5.52 0 10-3.36 10-7.6C22 6.36 17.52 3 12 3z" />
          </svg>
          카카오로 시작하기
        </button>

        {/* Divider — No-Line: using spacing */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            margin: "8px 0 4px",
          }}
        >
          <div style={{ flex: 1, height: "1px", background: "var(--outline-variant)" }} />
          <span style={{ fontSize: "12px", color: "var(--on-surface-muted)" }}>또는</span>
          <div style={{ flex: 1, height: "1px", background: "var(--outline-variant)" }} />
        </div>

        {/* Email Login Toggle */}
        <button
          onClick={() => setShowEmailForm(!showEmailForm)}
          style={{
            width: "100%",
            padding: "16px",
            borderRadius: "var(--radius-xl)",
            background: "var(--surface-container)",
            color: "var(--on-surface)",
            border: "none",
            fontSize: "15px",
            fontWeight: 500,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            transition: "all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)",
          }}
        >
          ✉️ 이메일로 시작하기
        </button>

        {/* Email Form (collapsible) */}
        {showEmailForm && (
          <div
            className="animate-slide-up"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              padding: "20px",
              background: "var(--surface-container-lowest)",
              borderRadius: "var(--radius-lg)",
              border: "none",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <input
              type="email"
              placeholder="이메일 주소"
              style={{
                padding: "14px 18px",
                borderRadius: "var(--radius-md)",
                background: "var(--surface-container-low)",
                color: "var(--on-surface)",
                border: "none",
                fontSize: "14px",
                outline: "none",
                fontFamily: "inherit",
              }}
            />
            <input
              type="password"
              placeholder="비밀번호"
              style={{
                padding: "14px 18px",
                borderRadius: "var(--radius-md)",
                background: "var(--surface-container-low)",
                color: "var(--on-surface)",
                border: "none",
                fontSize: "14px",
                outline: "none",
                fontFamily: "inherit",
              }}
            />
            <Link href="/" style={{ textDecoration: "none" }}>
              <button className="btn-primary" style={{ width: "100%", marginTop: "4px" }}>
                로그인
              </button>
            </Link>
          </div>
        )}
      </div>

      {/* Footer */}
      <p
        className="animate-fade-in"
        style={{
          fontSize: "11px",
          color: "var(--on-surface-muted)",
          marginTop: "40px",
          textAlign: "center",
          animationDelay: "0.4s",
          opacity: 0,
          lineHeight: 1.6,
          zIndex: 10,
        }}
      >
        계속하면 이용약관 및 개인정보처리방침에<br />동의하는 것으로 간주합니다.
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100dvh", background: "var(--surface)" }}></div>}>
      <LoginContent />
    </Suspense>
  );
}
