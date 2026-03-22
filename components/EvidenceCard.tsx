// 근거 카드 — "왜 이게 맞는지"를 신뢰도 등급과 함께 보여주는 핵심 컴포넌트

import type { Evidence, EvidenceGrade } from "@/types/research";

// 등급별 색상 및 라벨
const GRADE_CONFIG: Record<
  EvidenceGrade,
  { color: string; bg: string; label: string }
> = {
  A: { color: "#22c55e", bg: "#22c55e15", label: "학술/기관 리포트" },
  B: { color: "#3b82f6", bg: "#3b82f615", label: "업계 사례" },
  C: { color: "#f59e0b", bg: "#f59e0b15", label: "전문가 의견" },
  D: { color: "#a1a1aa", bg: "#a1a1aa15", label: "커뮤니티 반응" },
};

interface Props {
  evidence: Evidence;
  isBlurred?: boolean; // 무료 사용자에게 블러 처리
}

export default function EvidenceCard({ evidence, isBlurred = false }: Props) {
  const grade = GRADE_CONFIG[evidence.grade] || GRADE_CONFIG.C;

  return (
    <div
      style={{
        background: "var(--card)",
        border: "1px solid var(--border)",
        borderRadius: "12px",
        padding: "1.25rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.75rem",
        position: "relative",
        filter: isBlurred ? "blur(4px)" : "none",
        userSelect: isBlurred ? "none" : "auto",
      }}
    >
      {/* 등급 뱃지 */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <span
          style={{
            background: grade.bg,
            color: grade.color,
            border: "1px solid " + grade.color + "40",
            borderRadius: "6px",
            padding: "0.2rem 0.5rem",
            fontSize: "0.75rem",
            fontWeight: 700,
          }}
        >
          {evidence.grade}등급
        </span>
        <span style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
          {grade.label}
        </span>
      </div>

      {/* 주장 */}
      <p style={{ fontWeight: 600, fontSize: "0.95rem", lineHeight: 1.5 }}>
        {evidence.claim}
      </p>

      {/* 왜 중요한지 */}
      <p
        style={{
          color: "var(--muted)",
          fontSize: "0.875rem",
          lineHeight: 1.5,
        }}
      >
        {evidence.relevance}
      </p>

      {/* 출처 */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.25rem",
          fontSize: "0.8rem",
          borderTop: "1px solid var(--border)",
          paddingTop: "0.75rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <span>📎</span>
          {evidence.url ? (
            <a
              href={evidence.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--primary)", textDecoration: "underline" }}
            >
              {evidence.source}
            </a>
          ) : (
            <span style={{ color: "var(--foreground)" }}>
              {evidence.source}
            </span>
          )}
        </div>
        {evidence.sourceDetail && (
          <span style={{ paddingLeft: "1.5rem" }}>
            {evidence.sourceDetail.includes("[최신]") ? (
              <span style={{ color: "#22c55e" }}>{evidence.sourceDetail}</span>
            ) : evidence.sourceDetail.includes("[주의:") ? (
              <span style={{ color: "#f59e0b" }}>{evidence.sourceDetail}</span>
            ) : evidence.sourceDetail.includes("[발행일 미확인]") ? (
              <span style={{ color: "#a1a1aa", fontStyle: "italic" }}>{evidence.sourceDetail}</span>
            ) : (
              <span style={{ color: "var(--muted)" }}>{evidence.sourceDetail}</span>
            )}
          </span>
        )}
      </div>

      {/* 블러 오버레이 */}
      {isBlurred && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "12px",
            background: "rgba(9,9,11,0.5)",
          }}
        >
          <span
            style={{
              background: "var(--primary)",
              color: "#fff",
              padding: "0.5rem 1rem",
              borderRadius: "8px",
              fontSize: "0.85rem",
              fontWeight: 600,
              filter: "none",
            }}
          >
            Pro에서 확인
          </span>
        </div>
      )}
    </div>
  );
}
