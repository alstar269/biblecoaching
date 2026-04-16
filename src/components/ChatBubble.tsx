import { MockMessage } from "@/data/mockConversations";

interface ChatBubbleProps {
  message: MockMessage;
  characterAvatar?: string;
  themeColor?: string;
}

export default function ChatBubble({
  message,
  characterAvatar = "👑",
  themeColor = "#a83820",
}: ChatBubbleProps) {
  const isUser = message.role === "user";
  const isBibleVerse = message.role === "bible-verse";
  const isPrayer = message.role === "prayer";

  if (isBibleVerse) {
    return (
      <div
        style={{
          display: "flex",
          gap: "8px",
          alignItems: "flex-start",
          marginBottom: "20px",
          paddingRight: "40px",
          animation: "fadeIn 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) forwards",
        }}
      >
        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            background: `${themeColor}20`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "16px",
            flexShrink: 0,
          }}
        >
          📖
        </div>
        <div>
          <div
            style={{
              background: `linear-gradient(135deg, ${themeColor}18, ${themeColor}08)`,
              borderRadius: "8px 32px 32px 32px",
              padding: "16px 20px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                width: "3px",
                background: themeColor,
                borderRadius: "var(--radius-full)",
              }}
            />
            <p
              style={{
                fontSize: "13px",
                color: "var(--on-surface)",
                lineHeight: 1.8,
                fontStyle: "italic",
              }}
            >
              {message.content}
            </p>
          </div>
          <span
            style={{
              fontSize: "10px",
              color: "var(--on-surface-muted)",
              marginTop: "6px",
              display: "block",
            }}
          >
            {message.timestamp}
          </span>
        </div>
      </div>
    );
  }

  if (isPrayer) {
    return (
      <div
        style={{
          display: "flex",
          gap: "8px",
          alignItems: "flex-start",
          marginBottom: "20px",
          paddingRight: "40px",
          animation: "fadeIn 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) forwards",
        }}
      >
        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            background: "var(--secondary-container)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "16px",
            flexShrink: 0,
          }}
        >
          🙏
        </div>
        <div>
          <div
            style={{
              background: "linear-gradient(135deg, rgba(90, 107, 60, 0.12), rgba(212, 228, 180, 0.3))",
              borderRadius: "8px 32px 32px 32px",
              padding: "16px 20px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                marginBottom: "10px",
              }}
            >
              <span style={{ fontSize: "12px", fontWeight: 600, color: "var(--secondary)" }}>
                🙏 함께 기도해요
              </span>
            </div>
            <p
              style={{
                fontSize: "13px",
                color: "var(--on-surface)",
                lineHeight: 1.8,
              }}
            >
              {message.content}
            </p>
            <div
              style={{
                display: "flex",
                gap: "8px",
                marginTop: "14px",
              }}
            >
              <button
                style={{
                  fontSize: "11px",
                  padding: "8px 14px",
                  borderRadius: "var(--radius-full)",
                  background: "var(--surface-container-lowest)",
                  color: "var(--secondary)",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: 500,
                }}
              >
                📋 복사하기
              </button>
              <button
                style={{
                  fontSize: "11px",
                  padding: "8px 14px",
                  borderRadius: "var(--radius-full)",
                  background: "var(--surface-container-lowest)",
                  color: "var(--secondary)",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: 500,
                }}
              >
                💾 저장하기
              </button>
            </div>
          </div>
          <span
            style={{
              fontSize: "10px",
              color: "var(--on-surface-muted)",
              marginTop: "6px",
              display: "block",
            }}
          >
            {message.timestamp}
          </span>
        </div>
      </div>
    );
  }

  if (isUser) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: "16px",
          paddingLeft: "40px",
          animation: "fadeIn 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) forwards",
        }}
      >
        <div>
          <div
            style={{
              background: "var(--gradient-primary)",
              borderRadius: "32px 32px 8px 32px",
              padding: "14px 18px",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <p
              style={{
                fontSize: "14px",
                color: "var(--on-primary)",
                lineHeight: 1.6,
              }}
            >
              {message.content}
            </p>
          </div>
          <span
            style={{
              fontSize: "10px",
              color: "var(--on-surface-muted)",
              marginTop: "6px",
              display: "block",
              textAlign: "right",
            }}
          >
            {message.timestamp}
          </span>
        </div>
      </div>
    );
  }

  // Assistant message
  return (
    <div
      style={{
        display: "flex",
        gap: "8px",
        alignItems: "flex-start",
        marginBottom: "16px",
        paddingRight: "40px",
        animation: "fadeIn 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) forwards",
      }}
    >
      <div
        style={{
          width: "32px",
          height: "32px",
          borderRadius: "50%",
          background: `${themeColor}20`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "16px",
          flexShrink: 0,
        }}
      >
        {characterAvatar}
      </div>
      <div>
        <div
          style={{
            background: "var(--surface-container-lowest)",
            borderRadius: "8px 32px 32px 32px",
            padding: "14px 18px",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <p
            style={{
              fontSize: "14px",
              color: "var(--on-surface)",
              lineHeight: 1.7,
            }}
          >
            {message.content}
          </p>
        </div>
        <span
          style={{
            fontSize: "10px",
            color: "var(--on-surface-muted)",
            marginTop: "6px",
            display: "block",
          }}
        >
          {message.timestamp}
        </span>
      </div>
    </div>
  );
}

export function TypingIndicator({
  themeColor = "#a83820",
  avatar = "👑",
}: {
  themeColor?: string;
  avatar?: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        gap: "8px",
        alignItems: "flex-start",
        marginBottom: "16px",
        animation: "fadeIn 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) forwards",
      }}
    >
      <div
        style={{
          width: "32px",
          height: "32px",
          borderRadius: "50%",
          background: `${themeColor}20`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "16px",
          flexShrink: 0,
        }}
      >
        {avatar}
      </div>
      <div
        style={{
          background: "var(--surface-container-lowest)",
          borderRadius: "8px 32px 32px 32px",
          padding: "14px 22px",
          display: "flex",
          gap: "4px",
          alignItems: "center",
          boxShadow: "var(--shadow-sm)",
        }}
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "var(--on-surface-muted)",
              animation: `typingDot 1.4s infinite ${i * 0.2}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
