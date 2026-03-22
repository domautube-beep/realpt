// 리서치 결과 전체 표시 — 근거 등급 + 반론 대비 + 무료/유료 분기

import type { ResearchResult as ResearchResultType } from "@/types/research";
import EvidenceCard from "./EvidenceCard";
import CounterArguments from "./CounterArguments";
import StrategyCard from "./StrategyCard";
import ExportButton from "./ExportButton";

interface Props {
  result: ResearchResultType;
  isPro?: boolean; // 유료 사용자인지
}

// 무료 사용자에게 보이는 근거 수
const FREE_EVIDENCE_LIMIT = 3;

export default function ResearchResultView({
  result,
  isPro = false,
}: Props) {
  // 등급별 근거 수 계산
  const gradeCounts = result.evidence.reduce(
    (acc, ev) => {
      acc[ev.grade] = (acc[ev.grade] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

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
        {isPro ? (
          <ExportButton result={result} />
        ) : (
          <button
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              color: "var(--muted)",
              borderRadius: "10px",
              padding: "0.75rem 1.5rem",
              fontSize: "0.875rem",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            🔒 PPT 다운로드 (Pro)
          </button>
        )}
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

      {/* 근거 신뢰도 요약 바 */}
      <div
        style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: "12px",
          padding: "1rem 1.25rem",
          display: "flex",
          alignItems: "center",
          gap: "1.5rem",
          flexWrap: "wrap",
        }}
      >
        <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>
          근거 {result.evidence.length}건 수집
        </span>
        {Object.entries(gradeCounts).map(([grade, count]) => {
          const colors: Record<string, string> = {
            A: "#22c55e",
            B: "#3b82f6",
            C: "#f59e0b",
            D: "#a1a1aa",
          };
          return (
            <span
              key={grade}
              style={{
                fontSize: "0.8rem",
                color: colors[grade] || "#a1a1aa",
                fontWeight: 600,
              }}
            >
              {grade}등급 {count}건
            </span>
          );
        })}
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

      {/* 근거 섹션 (무료/유료 분기) */}
      {result.evidence.length > 0 && (
        <div>
          <h2
            style={{
              fontSize: "1.15rem",
              fontWeight: 700,
              marginBottom: "1rem",
            }}
          >
            <span style={{ color: "var(--primary)" }}>왜 이 방향이 맞는가</span>
            {!isPro && result.evidence.length > FREE_EVIDENCE_LIMIT && (
              <span
                style={{
                  fontSize: "0.8rem",
                  color: "var(--muted)",
                  fontWeight: 400,
                  marginLeft: "0.75rem",
                }}
              >
                {FREE_EVIDENCE_LIMIT}/{result.evidence.length}건 공개
              </span>
            )}
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
              gap: "1rem",
            }}
          >
            {result.evidence.map((ev, i) => (
              <EvidenceCard
                key={i}
                evidence={ev}
                isBlurred={!isPro && i >= FREE_EVIDENCE_LIMIT}
              />
            ))}
          </div>

          {/* 유료 전환 유도 */}
          {!isPro && result.evidence.length > FREE_EVIDENCE_LIMIT && (
            <div
              style={{
                marginTop: "1.5rem",
                textAlign: "center",
                padding: "1.5rem",
                background:
                  "linear-gradient(135deg, #6366f110, #818cf810)",
                borderRadius: "12px",
                border: "1px dashed var(--primary)",
              }}
            >
              <p style={{ fontWeight: 600, marginBottom: "0.5rem" }}>
                나머지 {result.evidence.length - FREE_EVIDENCE_LIMIT}개 근거 중
                A등급이{" "}
                {result.evidence
                  .slice(FREE_EVIDENCE_LIMIT)
                  .filter((e) => e.grade === "A").length}
                건 있습니다
              </p>
              <p
                style={{
                  color: "var(--muted)",
                  fontSize: "0.875rem",
                  marginBottom: "1rem",
                }}
              >
                Pro에서 전체 근거 + PPT 다운로드 + 반론 대비를 확인하세요
              </p>
              <button
                style={{
                  background: "var(--primary)",
                  color: "#fff",
                  border: "none",
                  borderRadius: "10px",
                  padding: "0.75rem 2rem",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Pro 시작하기 — 월 19,900원
              </button>
            </div>
          )}
        </div>
      )}

      {/* 반론 대비 */}
      <CounterArguments
        counterArguments={result.counterArguments}
        isPro={isPro}
      />

      {/* 전략 제안 */}
      {result.strategies && result.strategies.length > 0 && (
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
            <span style={{ color: "var(--primary)" }}>전략 제안</span>
            <span
              style={{
                fontSize: "0.8rem",
                color: "var(--muted)",
                fontWeight: 400,
              }}
            >
              — 근거 기반 실행 전략
            </span>
          </h2>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}
          >
            {result.strategies.map(function (strategy, i) {
              return <StrategyCard key={i} strategy={strategy} index={i} />;
            })}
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
