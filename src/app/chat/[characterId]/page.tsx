"use client";

import { useRef, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getCharacterById } from "@/data/characters";
import ChatBubble, { TypingIndicator } from "@/components/ChatBubble";
import { useChat, Message } from "ai/react";

export default function ChatPage() {
  const params = useParams();
  const character = getCharacterById(params.characterId as string);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: '/api/chat',
    body: { characterId: params.characterId },
    initialMessages: [
      {
        id: 'initial',
        role: 'assistant',
        content: character?.greeting || '안녕하세요, 무슨 이야기를 나눌까요?'
      }
    ]
  });

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  if (!character) {
    return (
      <div style={{ minHeight: "100dvh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--surface)" }}>
        <p style={{ color: "var(--on-surface-variant)" }}>인물을 찾을 수 없습니다.</p>
      </div>
    );
  }

  return (
    <div style={{ height: "100dvh", display: "flex", flexDirection: "column", background: "var(--surface)" }}>
      {/* Chat Header — glass */}
      <header
        style={{
          height: "var(--header-height)",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          padding: "0 16px",
          background: "rgba(252, 249, 244, 0.7)",
          backdropFilter: "blur(20px) saturate(140%)",
          WebkitBackdropFilter: "blur(20px) saturate(140%)",
          borderBottom: "none",
          flexShrink: 0,
          zIndex: 10,
        }}
      >
        <Link
          href={`/characters/${character.id}`}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            color: "var(--on-surface-variant)",
            textDecoration: "none",
            transition: "background 0.3s",
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
        </Link>

        <div
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            background: `${character.themeColor}20`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "20px",
          }}
        >
          {character.avatar}
        </div>

        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: "15px", fontWeight: 700, color: "var(--on-surface)" }}>
            {character.name}
          </h1>
          <p style={{ fontSize: "11px", color: character.themeColor, fontWeight: 500 }}>
            {isLoading ? "입력 중..." : "온라인"}
          </p>
        </div>

        <button
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            background: "none",
            border: "none",
            color: "var(--on-surface-variant)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="1" />
            <circle cx="12" cy="5" r="1" />
            <circle cx="12" cy="19" r="1" />
          </svg>
        </button>
      </header>

      {/* Chat Messages */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "16px 16px 8px",
        }}
      >
        {/* Date separator */}
        <div
          style={{
            textAlign: "center",
            margin: "8px 0 24px",
          }}
        >
          <span
            style={{
              fontSize: "11px",
              color: "var(--on-surface-muted)",
              background: "var(--surface-container)",
              padding: "5px 16px",
              borderRadius: "var(--radius-full)",
              border: "none",
            }}
          >
            오늘
          </span>
        </div>

        {messages.map((msg: Message) => (
          <ChatBubble
            key={msg.id}
            message={{
              id: msg.id,
              role: (msg.role === "system" || msg.role === "data" ? "assistant" : msg.role) as "user" | "assistant" | "bible-verse" | "prayer",
              content: msg.content,
              timestamp: msg.createdAt ? msg.createdAt.toLocaleTimeString("ko-KR", { hour: "numeric", minute: "2-digit" }) : new Date().toLocaleTimeString("ko-KR", { hour: "numeric", minute: "2-digit" }),
            }}
            characterAvatar={character.avatar}
            themeColor={character.themeColor}
          />
        ))}

        {isLoading && (
          messages.length > 0 && messages[messages.length - 1].role === 'user' && (
            <TypingIndicator themeColor={character.themeColor} avatar={character.avatar} />
          )
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Input Area — atmospheric */}
      <form
        onSubmit={handleSubmit}
        style={{
          padding: "12px 16px",
          paddingBottom: `calc(12px + var(--safe-bottom))`,
          background: "rgba(252, 249, 244, 0.85)",
          backdropFilter: "blur(20px) saturate(140%)",
          WebkitBackdropFilter: "blur(20px) saturate(140%)",
          borderTop: "none",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <input
            type="text"
            value={input}
            onChange={handleInputChange}
            placeholder={`${character.name}에게 메시지 보내기...`}
            style={{
              flex: 1,
              padding: "16px 20px",
              borderRadius: "var(--radius-full)",
              background: "var(--surface-container-low)",
              color: "var(--on-surface)",
              border: "none",
              fontSize: "14px",
              outline: "none",
              transition: "background 0.3s",
              fontFamily: "inherit",
            }}
            onFocus={(e) => {
              e.currentTarget.style.background = "var(--surface-container-lowest)";
            }}
            onBlur={(e) => {
              e.currentTarget.style.background = "var(--surface-container-low)";
            }}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            style={{
              width: "50px",
              height: "50px",
              borderRadius: "50%",
              background: input.trim() ? "var(--gradient-primary)" : "var(--surface-container)",
              border: "none",
              cursor: input.trim() ? "pointer" : "default",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)",
              flexShrink: 0,
              boxShadow: input.trim() ? "var(--shadow-md)" : "none",
              opacity: isLoading ? 0.7 : 1,
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={input.trim() ? "#fff" : "var(--on-surface-muted)"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}
