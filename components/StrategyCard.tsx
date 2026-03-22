// 전략 카드 — 근거 기반 전략 제안을 보여주는 컴포넌트

import type { Strategy } from "@/types/research";

interface Props {
  strategy: Strategy;
  index: number;
}

export default function StrategyCard({ strategy, index }: Props) {
  // 전략별 구분 색상
  const colors = ["#6366f1", "#22c55e", "#f59e0b", "#3b82f6"];
  const color = colors[index % colors.length];

  return (
    <div
      style={{
        background: "var(--card)",
        border: "1px solid var(--border)",
        borderRadius: "16px",
        padding: "1.5rem",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        borderLeft: "4px solid " + color,
      }}
    >
      {/* 헤더 */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <span
          style={{
            background: color,
            color: "#fff",
            borderRadius: "8px",
            width: "32px",
            height: "32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "0.875rem",
            fontWeight: 700,
            flexShrink: 0,
          }}
        >
          {index + 1}
        </span>
        <h3 style={{ fontWeight: 700, fontSize: "1.05rem", lineHeight: 1.4 }}>
          {strategy.title}
        </h3>
      </div>

      {/* 전략 설명 */}
      <p style={{ color: "var(--foreground)", fontSize: "0.925rem", lineHeight: 1.7 }}>
        {strategy.description}
      </p>

      {/* 왜 이 전략인가 (근거) */}
      <div
        style={{
          background: color + "10",
          border: "1px solid " + color + "30",
          borderRadius: "10px",
          padding: "1rem",
        }}
      >
        <p style={{ fontSize: "0.8rem", color: color, fontWeight: 600, marginBottom: "0.375rem" }}>
          왜 이 전략인가 (근거)
        </p>
        <p style={{ fontSize: "0.875rem", lineHeight: 1.6, color: "var(--foreground)" }}>
          {strategy.rationale}
        </p>
      </div>

      {/* 실행 단계 */}
      <div>
        <p style={{ fontSize: "0.8rem", color: "var(--muted)", fontWeight: 600, marginBottom: "0.5rem" }}>
          실행 단계
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
          {strategy.steps.map(function (step, i) {
            return (
              <div key={i} style={{ display: "flex", gap: "0.5rem", alignItems: "baseline" }}>
                <span style={{ color: color, fontWeight: 700, fontSize: "0.8rem", flexShrink: 0 }}>
                  {i + 1}.
                </span>
                <span style={{ fontSize: "0.875rem", lineHeight: 1.5 }}>{step}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 예상 결과 + 리스크 */}
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        {/* 예상 결과 */}
        <div style={{ flex: 1, minWidth: "200px" }}>
          <p style={{ fontSize: "0.75rem", color: "#22c55e", fontWeight: 600, marginBottom: "0.25rem" }}>
            예상 결과
          </p>
          <p style={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.5 }}>
            {strategy.expectedOutcome}
          </p>
        </div>

        {/* 리스크 */}
        <div style={{ flex: 1, minWidth: "200px" }}>
          <p style={{ fontSize: "0.75rem", color: "#f59e0b", fontWeight: 600, marginBottom: "0.25rem" }}>
            리스크
          </p>
          <p style={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.5 }}>
            {strategy.risk}
          </p>
        </div>
      </div>
    </div>
  );
}
