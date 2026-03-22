"use client";

import { useState } from "react";

interface Props {
  children: React.ReactNode;
}

export default function PasswordGate({ children }: Props) {
  const [input, setInput] = useState("");
  const [authorized, setAuthorized] = useState(false);
  const [error, setError] = useState(false);

  // 브라우저 세션 동안 유지
  if (authorized) return <>{children}</>;

  // 세션스토리지에서 이전 인증 확인
  if (typeof window !== "undefined" && sessionStorage.getItem("realpt_auth") === "true") {
    return <>{children}</>;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: input }),
    });

    if (res.ok) {
      setAuthorized(true);
      setError(false);
      if (typeof window !== "undefined") {
        sessionStorage.setItem("realpt_auth", "true");
      }
    } else {
      setError(true);
      setInput("");
    }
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
      <h1
        style={{
          fontSize: "2.5rem",
          fontWeight: 800,
          letterSpacing: "-0.03em",
          marginBottom: "0.5rem",
        }}
      >
        Real<span style={{ color: "var(--primary)" }}>PT</span>
      </h1>
      <p style={{ color: "var(--muted)", marginBottom: "2rem" }}>
        초대된 사용자만 이용할 수 있습니다
      </p>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.75rem",
          width: "100%",
          maxWidth: "320px",
        }}
      >
        <input
          type="password"
          value={input}
          onChange={function (e) { setInput(e.target.value); }}
          placeholder="비밀번호 입력"
          autoFocus
          style={{
            width: "100%",
            background: "var(--card)",
            border: error ? "1px solid #ef4444" : "1px solid var(--border)",
            borderRadius: "var(--radius-md)",
            padding: "0.875rem 1rem",
            color: "var(--foreground)",
            fontSize: "1rem",
            outline: "none",
            textAlign: "center",
            fontFamily: "inherit",
          }}
        />

        {error && (
          <p style={{ color: "#ef4444", fontSize: "0.85rem", textAlign: "center" }}>
            비밀번호가 틀립니다
          </p>
        )}

        <button
          type="submit"
          disabled={!input.trim()}
          style={{
            background: input.trim() ? "var(--primary)" : "var(--card)",
            color: input.trim() ? "#fff" : "var(--muted)",
            border: "none",
            borderRadius: "var(--radius-md)",
            padding: "0.875rem",
            fontSize: "1rem",
            fontWeight: 600,
            cursor: input.trim() ? "pointer" : "default",
          }}
        >
          입장
        </button>
      </form>
    </main>
  );
}
