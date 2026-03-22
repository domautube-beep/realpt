"use client";

import { useEffect, useState } from "react";

// 리서치 실제 진행 단계 + 예상 소요 시간(초)
const STEPS = [
  { label: "웹에서 자료 수집", duration: 5 },
  { label: "AI 분석 (기승전결 + 근거 추출)", duration: 25 },
  { label: "검증관 2차 검토", duration: 20 },
  { label: "결과 구성", duration: 5 },
];

// 전체 예상 시간
const TOTAL_SECONDS = STEPS.reduce(function (sum, s) { return sum + s.duration; }, 0);

export default function LoadingState() {
  const [elapsed, setElapsed] = useState(0);

  useEffect(function () {
    const interval = setInterval(function () {
      setElapsed(function (prev) { return prev + 1; });
    }, 1000);
    return function () { clearInterval(interval); };
  }, []);

  // 현재 단계 계산
  let accumulated = 0;
  let currentStep = 0;
  for (let i = 0; i < STEPS.length; i++) {
    accumulated += STEPS[i].duration;
    if (elapsed < accumulated) {
      currentStep = i;
      break;
    }
    if (i === STEPS.length - 1) currentStep = i;
  }

  // 진행률 (0~100)
  const progress = Math.min(Math.round((elapsed / TOTAL_SECONDS) * 100), 95);

  // 남은 시간
  const remaining = Math.max(TOTAL_SECONDS - elapsed, 0);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "2rem",
        padding: "2rem",
        width: "100%",
        maxWidth: "420px",
      }}
    >
      {/* 진행률 바 */}
      <div style={{ width: "100%" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "0.5rem",
            fontSize: "0.85rem",
          }}
        >
          <span style={{ color: "var(--primary)", fontWeight: 700 }}>
            {progress}%
          </span>
          <span style={{ color: "var(--muted)" }}>
            {remaining > 0
              ? "약 " + remaining + "초 남음"
              : "곧 완료됩니다"
            }
          </span>
        </div>

        {/* 프로그레스 바 */}
        <div
          style={{
            width: "100%",
            height: "6px",
            background: "var(--border)",
            borderRadius: "3px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: progress + "%",
              height: "100%",
              background: "var(--primary)",
              borderRadius: "3px",
              transition: "width 1s linear",
            }}
          />
        </div>
      </div>

      {/* 단계 표시 */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem", width: "100%" }}>
        {STEPS.map(function (step, i) {
          var isDone = i < currentStep;
          var isCurrent = i === currentStep;

          return (
            <div
              key={step.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                opacity: isDone || isCurrent ? 1 : 0.3,
                transition: "opacity 0.3s",
              }}
            >
              {/* 상태 아이콘 */}
              <div
                style={{
                  width: "24px",
                  height: "24px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  flexShrink: 0,
                  background: isDone
                    ? "#22c55e"
                    : isCurrent
                      ? "var(--primary)"
                      : "var(--border)",
                  color: isDone || isCurrent ? "#fff" : "var(--muted)",
                }}
              >
                {isDone ? "V" : i + 1}
              </div>

              {/* 라벨 */}
              <span
                style={{
                  fontSize: "0.9rem",
                  color: isCurrent ? "var(--foreground)" : "var(--muted)",
                  fontWeight: isCurrent ? 600 : 400,
                }}
              >
                {step.label}
              </span>

              {/* 현재 단계 로딩 점 */}
              {isCurrent && (
                <span style={{ color: "var(--primary)", animation: "blink 1.2s infinite" }}>
                  ...
                </span>
              )}
            </div>
          );
        })}
      </div>

      <style>{"\n        @keyframes blink {\n          0%, 50% { opacity: 1; }\n          51%, 100% { opacity: 0.3; }\n        }\n      "}</style>
    </div>
  );
}
