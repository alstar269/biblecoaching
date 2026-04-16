import Link from "next/link";
import { Character } from "@/data/characters";

interface CharacterCardProps {
  character: Character;
  index: number;
}

export default function CharacterCard({ character, index }: CharacterCardProps) {
  return (
    <Link
      href={`/characters/${character.id}`}
      style={{
        display: "block",
        textDecoration: "none",
        minWidth: "160px",
        maxWidth: "180px",
        flexShrink: 0,
        animation: `fadeInUp 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) ${index * 0.08}s forwards`,
        opacity: 0,
      }}
    >
      <div
        className="card"
        style={{
          padding: "24px 18px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
          background: "var(--surface-container-lowest)",
        }}
      >
        {/* Subtle glow behind avatar (sunlight) */}
        <div
          style={{
            position: "absolute",
            top: "-20px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "100px",
            height: "100px",
            borderRadius: "50%",
            background: `radial-gradient(circle, ${character.themeColor}22, transparent 70%)`,
            pointerEvents: "none",
          }}
        />

        {/* Avatar */}
        <div
          style={{
            position: "relative",
            width: "68px",
            height: "68px",
            margin: "0 auto 14px",
            borderRadius: "50%",
            background: `${character.themeColor}20`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "34px",
            transition: "all 0.35s cubic-bezier(0.2, 0.8, 0.2, 1)",
          }}
        >
          {character.avatar}
        </div>

        {/* Name */}
        <h3
          style={{
            fontSize: "16px",
            fontWeight: 700,
            color: "var(--on-surface)",
            marginBottom: "4px",
          }}
        >
          {character.name}
        </h3>

        {/* Era */}
        <p
          style={{
            fontSize: "11px",
            color: "var(--on-surface-muted)",
            marginBottom: "12px",
            lineHeight: 1.3,
          }}
        >
          {character.era}
        </p>

        {/* Personality Tags — Reflection Chips */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "4px",
            justifyContent: "center",
          }}
        >
          {character.personalityTraits.slice(0, 2).map((trait) => (
            <span
              key={trait}
              style={{
                fontSize: "10px",
                padding: "3px 10px",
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
      </div>
    </Link>
  );
}
