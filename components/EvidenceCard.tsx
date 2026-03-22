// 근거 카드 — "왜 이게 맞는지"를 보여주는 핵심 컴포넌트

import type { Evidence } from "@/types/research";

interface Props {
  evidence: Evidence;
}

export default function EvidenceCard({ evidence }: Props) {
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
      }}
    >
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
          alignItems: "center",
          gap: "0.5rem",
          fontSize: "0.8rem",
          color: "var(--primary)",
        }}
      >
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
          <span>{evidence.source}</span>
        )}
      </div>
    </div>
  );
}
