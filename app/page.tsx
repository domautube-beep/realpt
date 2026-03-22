"use client";

import { useState } from "react";

export default function Home() {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setIsLoading(true);
    // TODO: AI 리서치 API 연동
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
      }}
    >
      {/* 로고 & 헤드라인 */}
      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <h1
          style={{
            fontSize: "3rem",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            marginBottom: "1rem",
          }}
        >
          Real
          <span style={{ color: "var(--primary)" }}>PT</span>
        </h1>
        <p
          style={{
            fontSize: "1.25rem",
            color: "var(--muted)",
            maxWidth: "480px",
            lineHeight: 1.6,
          }}
        >
          물어보세요. 조사하고, 근거를 찾고,
          <br />
          확신 있는 보고서를 만들어 드립니다.
        </p>
      </div>

      {/* 검색 입력 */}
      <form
        onSubmit={handleSubmit}
        style={{
          width: "100%",
          maxWidth: "640px",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
        }}
      >
        <div
          style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: "16px",
            padding: "1.25rem",
            transition: "border-color 0.2s",
          }}
        >
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="예: 2025년 카페 브랜딩 트렌드 조사해줘"
            rows={3}
            style={{
              width: "100%",
              background: "transparent",
              border: "none",
              outline: "none",
              color: "var(--foreground)",
              fontSize: "1.1rem",
              lineHeight: 1.6,
              resize: "none",
            }}
          />
        </div>

        <button
          type="submit"
          disabled={!query.trim() || isLoading}
          style={{
            background: query.trim() ? "var(--primary)" : "var(--card)",
            color: query.trim() ? "#fff" : "var(--muted)",
            border: "none",
            borderRadius: "12px",
            padding: "1rem 2rem",
            fontSize: "1.1rem",
            fontWeight: 600,
            cursor: query.trim() ? "pointer" : "default",
            transition: "all 0.2s",
          }}
        >
          {isLoading ? "리서치 중..." : "리서치 시작"}
        </button>
      </form>

      {/* 하단 설명 */}
      <div
        style={{
          marginTop: "4rem",
          display: "flex",
          gap: "2rem",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {[
          { icon: "🔍", title: "조사", desc: "주제를 깊이 리서치" },
          { icon: "📊", title: "근거", desc: "왜 이게 맞는지 분석" },
          { icon: "📑", title: "보고서", desc: "PPT까지 자동 생성" },
        ].map((item) => (
          <div
            key={item.title}
            style={{
              textAlign: "center",
              padding: "1.5rem",
              background: "var(--card)",
              borderRadius: "12px",
              minWidth: "140px",
            }}
          >
            <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
              {item.icon}
            </div>
            <div style={{ fontWeight: 600, marginBottom: "0.25rem" }}>
              {item.title}
            </div>
            <div style={{ fontSize: "0.875rem", color: "var(--muted)" }}>
              {item.desc}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
