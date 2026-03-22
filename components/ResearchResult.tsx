// 리서치 결과 전체를 표시하는 메인 컴포넌트

import type { ResearchResult as ResearchResultType } from "@/types/research";
import EvidenceCard from "./EvidenceCard";
import ExportButton from "./ExportButton";

interface Props {
  result: ResearchResultType;
}

export default function ResearchResultView({ result }: Props) {
  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "2rem",
        display: "flex",
        flexDirection: "column",
        gap: "2rem",
      }}
    >
      {/* 헤더: 질문 + 내보내기 */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <div>
          <p style={{ color: "var(--muted)", fontSize: "0.875rem" }}>
            리서치 질문
          </p>
          <h1
            style={{
              fontSize: "1.5rem",
              fontWeight: 700,
              marginTop: "0.25rem",
            }}
          >
            {result.query}
          </h1>
        </div>
        <ExportButton result={result} />
      </div>

      {/* 핵심 요약 */}
      <div
        style={{
          background: "linear-gradient(135deg, #6366f115, #818cf815)",
          border: "1px solid var(--primary)",
          borderRadius: "16px",
          padding: "1.5rem",
        }}
      >
        <h2
          style={{
            fontSize: "0.875rem",
            color: "var(--primary)",
            fontWeight: 600,
            marginBottom: "0.75rem",
          }}
        >
          핵심 요약
        </h2>
        <p style={{ lineHeight: 1.7, fontSize: "1.05rem" }}>
          {result.summary}
        </p>
      </div>

      {/* 분석 섹션들 */}
      {result.sections.map((section, i) => (
        <div
          key={i}
          style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: "16px",
            padding: "1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
        >
          <h2 style={{ fontSize: "1.15rem", fontWeight: 700 }}>
            {section.title}
          </h2>
          <p
            style={{
              color: "var(--muted)",
              lineHeight: 1.7,
              fontSize: "0.95rem",
            }}
          >
            {section.content}
          </p>

          {/* 핵심 발견 */}
          {section.keyFindings.length > 0 && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
                marginTop: "0.5rem",
              }}
            >
              <p
                style={{
                  fontSize: "0.8rem",
                  color: "var(--primary)",
                  fontWeight: 600,
                }}
              >
                핵심 발견
              </p>
              {section.keyFindings.map((finding, j) => (
                <div
                  key={j}
                  style={{
                    display: "flex",
                    gap: "0.5rem",
                    alignItems: "baseline",
                  }}
                >
                  <span style={{ color: "var(--primary)" }}>-</span>
                  <span style={{ fontSize: "0.9rem", lineHeight: 1.5 }}>
                    {finding}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      {/* 근거 섹션 */}
      {result.evidence.length > 0 && (
        <div>
          <h2
            style={{
              fontSize: "1.15rem",
              fontWeight: 700,
              marginBottom: "1rem",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <span style={{ color: "var(--primary)" }}>왜 이 방향이 맞는가</span>
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
              gap: "1rem",
            }}
          >
            {result.evidence.map((ev, i) => (
              <EvidenceCard key={i} evidence={ev} />
            ))}
          </div>
        </div>
      )}

      {/* 추천 방향 */}
      {result.recommendations.length > 0 && (
        <div
          style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: "16px",
            padding: "1.5rem",
          }}
        >
          <h2
            style={{
              fontSize: "1.15rem",
              fontWeight: 700,
              marginBottom: "1rem",
            }}
          >
            추천 방향
          </h2>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
            }}
          >
            {result.recommendations.map((rec, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: "0.75rem",
                  alignItems: "baseline",
                }}
              >
                <span
                  style={{
                    background: "var(--primary)",
                    color: "#fff",
                    borderRadius: "50%",
                    width: "24px",
                    height: "24px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {i + 1}
                </span>
                <span style={{ lineHeight: 1.6 }}>{rec}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
