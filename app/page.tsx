"use client";

import { useState } from "react";
import type { ResearchResult } from "@/types/research";
import ResearchResultView from "@/components/ResearchResult";
import LoadingState from "@/components/LoadingState";

// 리서치 수준 옵션
type ResearchLevel = "quick" | "standard" | "deep";

const LEVEL_CONFIG: Record<ResearchLevel, { label: string; desc: string; icon: string }> = {
  quick: { label: "빠른 조사", desc: "핵심만 빠르게. 5분 이내.", icon: "⚡" },
  standard: { label: "표준 리서치", desc: "근거 + 반론 대비. 분석 포함.", icon: "📊" },
  deep: { label: "심층 분석", desc: "기승전결 + 실행전략 + 검증까지.", icon: "🔬" },
};

export default function Home() {
  const [query, setQuery] = useState("");
  const [context, setContext] = useState(""); // 추가 맥락
  const [files, setFiles] = useState<File[]>([]); // 업로드 파일
  const [level, setLevel] = useState<ResearchLevel | null>(null); // 리서치 수준
  const [showLevelSelect, setShowLevelSelect] = useState(false); // 수준 선택 화면
  const [clarifyQuestions, setClarifyQuestions] = useState<string[]>([]); // AI가 물어보는 질문
  const [clarifyAnswers, setClarifyAnswers] = useState<string[]>([]); // 사용자 답변
  const [showClarify, setShowClarify] = useState(false); // 확인 질문 화면
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ResearchResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // 1단계: 리서치 시작 → 수준 선택 화면 표시
  const handleStartFlow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setShowLevelSelect(true);
  };

  // 2단계: 수준 선택 → AI 맥락 파악 질문 생성
  const handleLevelSelect = async (selectedLevel: ResearchLevel) => {
    setLevel(selectedLevel);
    setShowLevelSelect(false);
    setIsLoading(true);

    try {
      // AI에게 맥락 파악 질문을 요청
      const res = await fetch("/api/clarify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: query.trim(), context: context.trim(), level: selectedLevel }),
      });
      const data = await res.json();

      if (data.questions && data.questions.length > 0) {
        setClarifyQuestions(data.questions);
        setClarifyAnswers(new Array(data.questions.length).fill(""));
        setShowClarify(true);
        setIsLoading(false);
      } else {
        // 질문 없으면 바로 리서치 실행
        await executeResearch(selectedLevel, []);
      }
    } catch {
      // 질문 생성 실패해도 리서치는 진행
      await executeResearch(selectedLevel, []);
    }
  };

  // 3단계: 질문 답변 완료 → 리서치 실행
  const handleClarifySubmit = async () => {
    setShowClarify(false);
    await executeResearch(level || "standard", clarifyAnswers);
  };

  // 리서치 실행
  const executeResearch = async (researchLevel: ResearchLevel, answers: string[]) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    // 답변을 맥락에 합침
    const extraContext = answers.filter(Boolean).length > 0
      ? answers.map(function (a, i) {
          return clarifyQuestions[i] + " → " + a;
        }).filter(function (s) { return s.includes("→ ") && s.split("→ ")[1].trim(); }).join("\n")
      : "";
    const fullContext = [context, extraContext].filter(Boolean).join("\n\n");

    try {
      // 파일을 base64로 변환
      const fileData: Array<{ name: string; type: string; data: string }> = [];
      for (const file of files) {
        const buffer = await file.arrayBuffer();
        const base64 = btoa(
          new Uint8Array(buffer).reduce(function (data, byte) {
            return data + String.fromCharCode(byte);
          }, "")
        );
        fileData.push({ name: file.name, type: file.type, data: base64 });
      }

      const response = await fetch("/api/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: query.trim(),
          context: fullContext || undefined,
          level: researchLevel,
          files: fileData.length > 0 ? fileData : undefined,
        }),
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
    setContext("");
    setFiles([]);
    setLevel(null);
    setShowLevelSelect(false);
    setClarifyQuestions([]);
    setClarifyAnswers([]);
    setShowClarify(false);
    setResult(null);
    setError(null);
  };

  // 파일 추가 핸들러
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  // 파일 제거
  const removeFile = (index: number) => {
    setFiles(files.filter(function (_, i) { return i !== index; }));
  };

  /* ──────────────────────────────
     수준 선택 화면
  ────────────────────────────── */
  if (showLevelSelect) {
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
        <h2 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "0.5rem", letterSpacing: "-0.02em" }}>
          리서치 수준을 선택하세요
        </h2>
        <p style={{ color: "var(--muted)", marginBottom: "2rem", textAlign: "center", maxWidth: "400px", lineHeight: 1.6 }}>
          {query}
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", width: "100%", maxWidth: "480px" }}>
          {(Object.keys(LEVEL_CONFIG) as ResearchLevel[]).map(function (key) {
            const cfg = LEVEL_CONFIG[key];
            return (
              <button
                key={key}
                onClick={function () { handleLevelSelect(key); }}
                className="card-hover"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  padding: "1.25rem",
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-md)",
                  cursor: "pointer",
                  textAlign: "left",
                  color: "var(--foreground)",
                  width: "100%",
                }}
              >
                <span style={{ fontSize: "1.5rem" }}>{cfg.icon}</span>
                <div>
                  <div style={{ fontWeight: 700, marginBottom: "0.25rem" }}>{cfg.label}</div>
                  <div style={{ fontSize: "0.85rem", color: "var(--muted)" }}>{cfg.desc}</div>
                </div>
              </button>
            );
          })}
        </div>

        <button
          onClick={function () { setShowLevelSelect(false); }}
          style={{
            marginTop: "1.5rem",
            background: "none",
            border: "none",
            color: "var(--muted)",
            cursor: "pointer",
            fontSize: "0.875rem",
          }}
        >
          돌아가기
        </button>
      </main>
    );
  }

  /* ──────────────────────────────
     AI 맥락 확인 질문 화면
  ────────────────────────────── */
  if (showClarify && clarifyQuestions.length > 0) {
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
        <h2 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "0.5rem", letterSpacing: "-0.02em" }}>
          좀 더 정확한 리서치를 위해
        </h2>
        <p style={{ color: "var(--muted)", marginBottom: "2rem", textAlign: "center", maxWidth: "480px", lineHeight: 1.6 }}>
          아래 질문에 답하면 맞춤형 분석이 가능해요. 건너뛰어도 됩니다.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", width: "100%", maxWidth: "560px" }}>
          {clarifyQuestions.map(function (q, i) {
            return (
              <div key={i}>
                <p style={{ fontWeight: 600, marginBottom: "0.5rem", fontSize: "0.95rem", lineHeight: 1.5 }}>
                  {q}
                </p>
                <input
                  type="text"
                  value={clarifyAnswers[i] || ""}
                  onChange={function (e) {
                    const newAnswers = [...clarifyAnswers];
                    newAnswers[i] = e.target.value;
                    setClarifyAnswers(newAnswers);
                  }}
                  placeholder="답변 입력 (선택)"
                  style={{
                    width: "100%",
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius-sm)",
                    padding: "0.75rem 1rem",
                    color: "var(--foreground)",
                    fontSize: "0.9375rem",
                    outline: "none",
                    fontFamily: "inherit",
                  }}
                />
              </div>
            );
          })}
        </div>

        <div style={{ display: "flex", gap: "0.75rem", marginTop: "2rem" }}>
          <button
            onClick={handleClarifySubmit}
            className="btn-primary"
            style={{
              background: "var(--primary)",
              color: "#fff",
              border: "none",
              borderRadius: "var(--radius-md)",
              padding: "0.75rem 2rem",
              fontSize: "1rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            리서치 실행
          </button>
          <button
            onClick={function () { handleClarifySubmit(); }}
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              color: "var(--muted)",
              borderRadius: "var(--radius-md)",
              padding: "0.75rem 1.5rem",
              fontSize: "0.9rem",
              cursor: "pointer",
            }}
          >
            건너뛰기
          </button>
        </div>
      </main>
    );
  }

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
        onSubmit={handleStartFlow}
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

        {/* 추가 맥락 입력 */}
        <div
          className="search-container"
          style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-md)",
            padding: "1rem 1.25rem",
          }}
        >
          <textarea
            value={context}
            onChange={(e) => setContext(e.target.value)}
            placeholder="맥락을 알려주세요 (선택) — 예: 나는 카페 창업 준비 중이고, 20대 여성이 타겟이야. 강남역 근처 10평 매장이야."
            rows={2}
            style={{
              width: "100%",
              background: "transparent",
              border: "none",
              outline: "none",
              color: "var(--foreground)",
              fontSize: "0.9375rem",
              lineHeight: 1.6,
              resize: "none",
              fontFamily: "inherit",
            }}
          />
        </div>

        {/* 파일 업로드 */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.75rem",
          }}
        >
          <label
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
              padding: "0.75rem",
              background: "var(--card)",
              border: "1px dashed var(--border)",
              borderRadius: "var(--radius-md)",
              cursor: "pointer",
              fontSize: "0.875rem",
              color: "var(--muted)",
              transition: "border-color 0.2s",
            }}
          >
            <span>+</span>
            <span>참고 자료 첨부 (이미지, PDF)</span>
            <input
              type="file"
              multiple
              accept="image/*,.pdf,.txt,.csv,.xlsx,.docx"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
          </label>

          {/* 첨부된 파일 목록 */}
          {files.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {files.map(function (file, i) {
                return (
                  <div
                    key={file.name + i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      background: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "var(--radius-sm)",
                      padding: "0.375rem 0.75rem",
                      fontSize: "0.8rem",
                      color: "var(--foreground)",
                    }}
                  >
                    <span>{file.type.startsWith("image/") ? "🖼" : "📄"}</span>
                    <span style={{ maxWidth: "150px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {file.name}
                    </span>
                    <button
                      type="button"
                      onClick={function () { removeFile(i); }}
                      style={{
                        background: "none",
                        border: "none",
                        color: "var(--muted)",
                        cursor: "pointer",
                        fontSize: "1rem",
                        padding: "0 0.25rem",
                      }}
                    >
                      x
                    </button>
                  </div>
                );
              })}
            </div>
          )}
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
