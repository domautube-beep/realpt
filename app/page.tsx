"use client";

import { useState } from "react";
import type { ResearchResult } from "@/types/research";
import ResearchResultView from "@/components/ResearchResult";
import LoadingState from "@/components/LoadingState";

export default function Home() {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ResearchResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: query.trim() }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "리서치 중 오류가 발생했습니다");
      }

      const data: ResearchResult = await response.json();
      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "알 수 없는 오류가 발생했습니다"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setQuery("");
    setResult(null);
    setError(null);
  };

  /* ──────────────────────────────
     결과 표시 상태
  ────────────────────────────── */
  if (result) {
    return (
      <main style={{ minHeight: "100vh", paddingBottom: "4rem" }}>
        {/* 상단 바 */}
        <div
          className="topbar"
          style={{
            borderBottom: "1px solid var(--border)",
            padding: "1rem 2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "sticky",
            top: 0,
            background: "rgba(9, 9, 11, 0.85)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            zIndex: 10,
          }}
        >
          {/* 로고 버튼 */}
          <button
            onClick={handleReset}
            className="btn-logo"
            style={{
              background: "none",
              border: "none",
              color: "var(--foreground)",
              fontSize: "1.25rem",
              fontWeight: 800,
              cursor: "pointer",
              letterSpacing: "-0.02em",
              padding: "0.25rem 0",
            }}
          >
            Real<span style={{ color: "var(--primary)" }}>PT</span>
          </button>

          {/* 새 리서치 버튼 */}
          <button
            onClick={handleReset}
            className="btn-secondary"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              color: "var(--muted)",
              borderRadius: "var(--radius-sm)",
              padding: "0.5rem 1.125rem",
              fontSize: "0.875rem",
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            새 리서치
          </button>
        </div>

        <ResearchResultView result={result} isPro={true} />
      </main>
    );
  }

  /* ──────────────────────────────
     로딩 상태
  ────────────────────────────── */
  if (isLoading) {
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
        {/* 로딩 중 로고 */}
        <h2
          style={{
            fontSize: "1.5rem",
            fontWeight: 800,
            marginBottom: "0.5rem",
            letterSpacing: "-0.02em",
          }}
        >
          Real<span style={{ color: "var(--primary)" }}>PT</span>가 리서치 중
        </h2>
        <p
          style={{
            color: "var(--muted)",
            fontSize: "0.9375rem",
            marginBottom: "2.5rem",
            textAlign: "center",
            maxWidth: "480px",
            lineHeight: 1.6,
          }}
        >
          {query}
        </p>
        <LoadingState />
      </main>
    );
  }

  /* ──────────────────────────────
     기본 상태: 검색 입력 화면
  ────────────────────────────── */
  return (
    <main
      className="main-home"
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
          className="headline-logo"
          style={{
            fontSize: "3rem",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            marginBottom: "1rem",
            lineHeight: 1.1,
          }}
        >
          Real
          <span style={{ color: "var(--primary)" }}>PT</span>
        </h1>
        <p
          className="headline-sub"
          style={{
            fontSize: "1.125rem",
            color: "var(--muted)",
            maxWidth: "440px",
            lineHeight: 1.7,
          }}
        >
          물어보세요. 조사하고, 근거를 찾고,
          <br />
          확신 있는 보고서를 만들어 드립니다.
        </p>
      </div>

      {/* 검색 입력 폼 */}
      <form
        onSubmit={handleSubmit}
        className="search-form"
        style={{
          width: "100%",
          maxWidth: "640px",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
        }}
      >
        {/* textarea 컨테이너 — 포커스 시 border + glow */}
        <div
          className="search-container"
          style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-lg)",
            padding: "1.25rem 1.5rem",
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
              fontSize: "1.0625rem",
              lineHeight: 1.7,
              resize: "none",
              fontFamily: "inherit",
            }}
          />
        </div>

        {/* 에러 메시지 */}
        {error && (
          <p
            style={{
              color: "var(--error)",
              fontSize: "0.875rem",
              lineHeight: 1.5,
              paddingLeft: "0.25rem",
            }}
          >
            {error}
          </p>
        )}

        {/* 리서치 시작 버튼 */}
        <button
          type="submit"
          disabled={!query.trim()}
          className="btn-primary"
          style={{
            background: query.trim() ? "var(--primary)" : "var(--card)",
            color: query.trim() ? "#fff" : "var(--muted)",
            border: "none",
            borderRadius: "var(--radius-md)",
            padding: "0.9375rem 2rem",
            fontSize: "1.0625rem",
            fontWeight: 600,
            cursor: query.trim() ? "pointer" : "default",
            letterSpacing: "-0.01em",
          }}
        >
          리서치 시작
        </button>
      </form>

      {/* 하단 기능 설명 카드 */}
      <div
        className="feature-cards"
        style={{
          marginTop: "4rem",
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {[
          { icon: "🔍", title: "조사", desc: "웹에서 깊이 리서치" },
          { icon: "📊", title: "근거", desc: "왜 이게 맞는지 분석" },
          { icon: "📑", title: "보고서", desc: "PPT까지 자동 생성" },
        ].map((item) => (
          <div
            key={item.title}
            className="card-hover feature-card"
            style={{
              textAlign: "center",
              padding: "1.5rem 2rem",
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-md)",
              minWidth: "160px",
              cursor: "default",
            }}
          >
            {/* 아이콘 */}
            <div
              style={{
                fontSize: "1.875rem",
                marginBottom: "0.625rem",
                lineHeight: 1,
              }}
            >
              {item.icon}
            </div>

            {/* 제목 */}
            <div
              style={{
                fontWeight: 700,
                fontSize: "0.9375rem",
                marginBottom: "0.375rem",
                letterSpacing: "-0.01em",
              }}
            >
              {item.title}
            </div>

            {/* 설명 */}
            <div
              style={{
                fontSize: "0.8125rem",
                color: "var(--muted)",
                lineHeight: 1.5,
              }}
            >
              {item.desc}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
