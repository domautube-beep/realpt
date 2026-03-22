"use client";

import { useState } from "react";
import type { ResearchResult } from "@/types/research";
import ResearchResultView from "@/components/ResearchResult";
import LoadingState from "@/components/LoadingState";

// 분석 기법 타입
interface ResearchMethod {
  id: string;
  name: string;
  description: string;
  reason: string;
  recommended: boolean;
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [context, setContext] = useState(""); // 추가 맥락
  const [files, setFiles] = useState<File[]>([]); // 업로드 파일
  const [methods, setMethods] = useState<ResearchMethod[]>([]); // AI 추천 기법
  const [selectedMethods, setSelectedMethods] = useState<Set<string>>(new Set()); // 선택된 기법
  const [showMethodSelect, setShowMethodSelect] = useState(false); // 기법 선택 화면
  const [clarifyQuestions, setClarifyQuestions] = useState<string[]>([]); // AI가 물어보는 질문
  const [clarifyAnswers, setClarifyAnswers] = useState<string[]>([]); // 사용자 답변
  const [showClarify, setShowClarify] = useState(false); // 확인 질문 화면
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ResearchResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // 1단계: 리서치 시작 → AI가 분석 기법 추천
  const handleStartFlow = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setIsLoading(true);

    try {
      const res = await fetch("/api/methods", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: query.trim(), context: context.trim() }),
      });
      const data = await res.json();

      if (data.methods && data.methods.length > 0) {
        setMethods(data.methods);
        // 추천된 것은 기본 선택
        const recommended = new Set<string>();
        data.methods.forEach(function (m: ResearchMethod) {
          if (m.recommended) recommended.add(m.id);
        });
        setSelectedMethods(recommended);
        setShowMethodSelect(true);
      }
    } catch {
      // 기법 추천 실패 시 바로 실행
      await executeResearch([]);
    }

    setIsLoading(false);
  };

  // 2단계: 기법 선택 완료 → 맥락 파악 질문 생성
  const handleMethodConfirm = async () => {
    setShowMethodSelect(false);
    setIsLoading(true);

    try {
      const selectedNames = methods
        .filter(function (m) { return selectedMethods.has(m.id); })
        .map(function (m) { return m.name; });

      const res = await fetch("/api/clarify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: query.trim(),
          context: context.trim(),
          level: "standard",
          methods: selectedNames,
        }),
      });
      const data = await res.json();

      if (data.questions && data.questions.length > 0) {
        setClarifyQuestions(data.questions);
        setClarifyAnswers(new Array(data.questions.length).fill(""));
        setShowClarify(true);
        setIsLoading(false);
      } else {
        await executeResearch(clarifyAnswers);
      }
    } catch {
      await executeResearch([]);
    }
  };

  // 기법 토글
  const toggleMethod = (id: string) => {
    const next = new Set(selectedMethods);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setSelectedMethods(next);
  };

  // 3단계: 질문 답변 완료 → 리서치 실행
  const handleClarifySubmit = async () => {
    setShowClarify(false);
    await executeResearch(clarifyAnswers);
  };

  // 리서치 실행
  const executeResearch = async (answers: string[]) => {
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

      // 선택된 분석 기법 이름 목록
      const selectedMethodNames = methods
        .filter(function (m) { return selectedMethods.has(m.id); })
        .map(function (m) { return m.name + ": " + m.description; });

      const response = await fetch("/api/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: query.trim(),
          context: fullContext || undefined,
          methods: selectedMethodNames.length > 0 ? selectedMethodNames : undefined,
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
    setMethods([]);
    setSelectedMethods(new Set());
    setShowMethodSelect(false);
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
     분석 기법 선택 화면
  ────────────────────────────── */
  if (showMethodSelect && methods.length > 0) {
    return (
      <main
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "3rem 2rem",
        }}
      >
        <h2 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "0.5rem", letterSpacing: "-0.02em" }}>
          적용할 분석 기법을 선택하세요
        </h2>
        <p style={{ color: "var(--muted)", marginBottom: "0.5rem", textAlign: "center", maxWidth: "500px", lineHeight: 1.6 }}>
          {query}
        </p>
        <p style={{ color: "var(--primary)", fontSize: "0.85rem", marginBottom: "2rem" }}>
          {selectedMethods.size}개 선택됨
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem", width: "100%", maxWidth: "600px" }}>
          {methods.map(function (m) {
            const isSelected = selectedMethods.has(m.id);
            return (
              <button
                key={m.id}
                onClick={function () { toggleMethod(m.id); }}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "0.875rem",
                  padding: "1rem 1.25rem",
                  background: isSelected ? "var(--primary)" + "12" : "var(--card)",
                  border: isSelected ? "1px solid var(--primary)" : "1px solid var(--border)",
                  borderRadius: "var(--radius-md)",
                  cursor: "pointer",
                  textAlign: "left",
                  color: "var(--foreground)",
                  width: "100%",
                  transition: "all 0.15s ease",
                }}
              >
                {/* 체크박스 */}
                <div
                  style={{
                    width: "20px",
                    height: "20px",
                    borderRadius: "4px",
                    border: isSelected ? "none" : "2px solid var(--border)",
                    background: isSelected ? "var(--primary)" : "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    marginTop: "2px",
                    fontSize: "0.75rem",
                    color: "#fff",
                    fontWeight: 700,
                  }}
                >
                  {isSelected ? "V" : ""}
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.25rem" }}>
                    <span style={{ fontWeight: 700, fontSize: "0.95rem" }}>{m.name}</span>
                    {m.recommended && (
                      <span style={{
                        fontSize: "0.7rem",
                        color: "var(--primary)",
                        background: "var(--primary)" + "18",
                        padding: "0.1rem 0.4rem",
                        borderRadius: "4px",
                        fontWeight: 600,
                      }}>
                        추천
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.5 }}>
                    {m.description}
                  </div>
                  <div style={{ fontSize: "0.8rem", color: isSelected ? "var(--primary)" : "var(--muted)", marginTop: "0.375rem", lineHeight: 1.4, fontStyle: "italic" }}>
                    {m.reason}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div style={{ display: "flex", gap: "0.75rem", marginTop: "2rem" }}>
          <button
            onClick={handleMethodConfirm}
            disabled={selectedMethods.size === 0}
            className="btn-primary"
            style={{
              background: selectedMethods.size > 0 ? "var(--primary)" : "var(--card)",
              color: selectedMethods.size > 0 ? "#fff" : "var(--muted)",
              border: "none",
              borderRadius: "var(--radius-md)",
              padding: "0.875rem 2rem",
              fontSize: "1rem",
              fontWeight: 600,
              cursor: selectedMethods.size > 0 ? "pointer" : "default",
            }}
          >
            선택한 {selectedMethods.size}개 기법으로 리서치
          </button>
          <button
            onClick={function () { setShowMethodSelect(false); }}
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              color: "var(--muted)",
              borderRadius: "var(--radius-md)",
              padding: "0.875rem 1.5rem",
              fontSize: "0.9rem",
              cursor: "pointer",
            }}
          >
            돌아가기
          </button>
        </div>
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
            onDragOver={function (e) {
              e.preventDefault();
              e.stopPropagation();
              e.currentTarget.style.borderColor = "var(--primary)";
              e.currentTarget.style.background = "var(--primary)" + "10";
            }}
            onDragLeave={function (e) {
              e.preventDefault();
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.background = "var(--card)";
            }}
            onDrop={function (e) {
              e.preventDefault();
              e.stopPropagation();
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.background = "var(--card)";
              if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                setFiles(function (prev) { return prev.concat(Array.from(e.dataTransfer.files)); });
              }
            }}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.375rem",
              padding: "1.25rem",
              background: "var(--card)",
              border: "2px dashed var(--border)",
              borderRadius: "var(--radius-md)",
              cursor: "pointer",
              fontSize: "0.875rem",
              color: "var(--muted)",
              transition: "border-color 0.2s, background 0.2s",
            }}
          >
            <span style={{ fontSize: "1.5rem" }}>+</span>
            <span>파일을 드래그하거나 클릭해서 첨부</span>
            <span style={{ fontSize: "0.75rem", color: "var(--border)" }}>이미지, PDF, 문서</span>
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
