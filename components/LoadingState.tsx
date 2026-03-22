"use client";

import { useEffect, useState } from "react";

// 리서치 진행 단계
const STEPS = [
  { label: "웹에서 자료 수집 중", icon: "🔍" },
  { label: "수집된 자료 분석 중", icon: "🧠" },
  { label: "근거 정리 중", icon: "📊" },
  { label: "보고서 구성 중", icon: "📝" },
];

export default function LoadingState() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "2rem",
        padding: "4rem 2rem",
      }}
    >
      {/* 스피너 */}
      <div
        style={{
          width: "48px",
          height: "48px",
          border: "3px solid var(--border)",
          borderTop: "3px solid var(--primary)",
          borderRadius: "50%",
          animation: "spin 1s linear infinite",
        }}
      />

      {/* 단계 표시 */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {STEPS.map((step, i) => (
          <div
            key={step.label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              opacity: i <= currentStep ? 1 : 0.3,
              transition: "opacity 0.5s",
            }}
          >
            <span style={{ fontSize: "1.25rem" }}>
              {i < currentStep ? "✅" : step.icon}
            </span>
            <span
              style={{
                color: i === currentStep ? "var(--foreground)" : "var(--muted)",
                fontWeight: i === currentStep ? 600 : 400,
              }}
            >
              {step.label}
              {i === currentStep && "..."}
            </span>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
