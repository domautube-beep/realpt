// 맥락 파악 질문 생성 API
// POST /api/clarify — 리서치 전에 사용자에게 물어볼 질문 생성

import { NextRequest, NextResponse } from "next/server";
import { askClaude } from "@/lib/claude";

const CLARIFY_PROMPT = "당신은 리서치 컨설턴트입니다.\n사용자가 리서치를 요청했습니다. 더 정확한 분석을 위해 사용자에게 물어봐야 할 핵심 질문을 생성하세요.\n\n규칙:\n- 질문은 2~4개만 생성\n- 각 질문은 짧고 구체적으로 (한 줄)\n- 이 질문의 답을 알면 리서치 방향이 확 달라지는 것만\n- 뻔한 질문 금지 (\"어떤 업종이세요?\" 같은 건 맥락에서 이미 파악 가능하면 묻지 마)\n\n반드시 JSON 배열로만 응답하세요:\n[\"질문1\", \"질문2\", \"질문3\"]";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { query, context, level } = body;

    // 빠른 조사는 질문 없이 바로 실행
    if (level === "quick") {
      return NextResponse.json({ questions: [] });
    }

    const userMessage = [
      "리서치 요청: " + query,
      context ? "사용자 맥락: " + context : "",
      "리서치 수준: " + (level === "deep" ? "심층 분석" : "표준 리서치"),
      "",
      "위 요청에 대해 더 정확한 분석을 위해 사용자에게 물어볼 질문을 JSON 배열로 생성하세요.",
    ].filter(Boolean).join("\n");

    const raw = await askClaude(CLARIFY_PROMPT, userMessage);

    // JSON 파싱
    const match = raw.match(/\[[\s\S]*?\]/);
    if (match) {
      const questions = JSON.parse(match[0]);
      return NextResponse.json({ questions });
    }

    return NextResponse.json({ questions: [] });
  } catch (error) {
    console.error("맥락 질문 생성 오류:", error);
    return NextResponse.json({ questions: [] });
  }
}
