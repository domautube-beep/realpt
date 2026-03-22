// 반론 대비 섹션 — "팀장이 이런 반론을 할 수 있습니다"

import type { CounterArgument } from "@/types/research";

interface Props {
  counterArguments: CounterArgument[];
  isPro?: boolean; // 유료 사용자인지
}

export default function CounterArguments({
  counterArguments,
  isPro = false,
}: Props) {
  if (counterArguments.length === 0) return null;

  return (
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
        <span style={{ fontSize: "1.25rem" }}>🛡️</span>
        <span>반론 대비</span>
        <span
          style={{
            fontSize: "0.75rem",
            color: "var(--muted)",
            fontWeight: 400,
          }}
        >
          — 상사/클라이언트가 이렇게 물을 수 있습니다
        </span>
      </h2>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
        }}
      >
        {counterArguments.map((ca, i) => {
          // 무료: 첫 번째만 전체 공개, 나머지 블러
          const isBlurred = !isPro && i > 0;

          return (
            <div
              key={i}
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
              {/* 반론 */}
              <div>
                <span
                  style={{
                    fontSize: "0.75rem",
                    color: "#ef4444",
                    fontWeight: 600,
                  }}
                >
                  예상 반론
                </span>
                <p
                  style={{
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    lineHeight: 1.5,
                    marginTop: "0.25rem",
                  }}
                >
                  &ldquo;{ca.argument}&rdquo;
                </p>
              </div>

              {/* 대응 */}
              <div>
                <span
                  style={{
                    fontSize: "0.75rem",
                    color: "#22c55e",
                    fontWeight: 600,
                  }}
                >
                  대응 전략
                </span>
                <p
                  style={{
                    color: "var(--muted)",
                    fontSize: "0.9rem",
                    lineHeight: 1.6,
                    marginTop: "0.25rem",
                  }}
                >
                  {ca.response}
                </p>
              </div>

              {/* 뒷받침 근거 */}
              {ca.supportingEvidence && (
                <p
                  style={{
                    fontSize: "0.8rem",
                    color: "var(--primary)",
                    borderTop: "1px solid var(--border)",
                    paddingTop: "0.75rem",
                  }}
                >
                  📊 {ca.supportingEvidence}
                </p>
              )}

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
                    Pro에서 전체 반론 대비 확인
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
