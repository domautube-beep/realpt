// 분석 기법 추천 API
// POST /api/methods — 주제에 맞는 조사/분석 기법을 AI가 추천

import { NextRequest, NextResponse } from "next/server";
import { askClaude } from "@/lib/claude";

const METHODS_PROMPT = "당신은 리서치 전략 컨설턴트입니다.\n사용자의 리서치 주제를 보고, 이 주제에 적용할 수 있는 조사 기법/분석 기법/리서칭 방법론을 추천하세요.\n\n규칙:\n- 6~10개의 기법을 추천\n- 각 기법마다 id, name, description, reason을 제공\n- description: 이 기법이 뭔지 한 줄 설명 (비전문가도 이해 가능하게)\n- reason: 이 주제에 왜 이 기법이 필요한지 구체적으로\n- 가장 핵심적인 3~4개는 recommended: true로 표시\n- 일반적인 기법(SWOT 등)도 좋지만, 이 주제에 특화된 기법도 포함\n- 사용자 맥락이 있으면 반드시 반영\n\n반드시 JSON 배열로만 응답하세요:\n[\n  {\n    \"id\": \"market-size\",\n    \"name\": \"시장 규모 분석\",\n    \"description\": \"해당 시장의 크기, 성장률, 주요 플레이어를 파악합니다\",\n    \"reason\": \"이 주제에 이 기법이 필요한 구체적 이유\",\n    \"recommended\": true\n  }\n]";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { query, context } = body;

    const userMessage = [
      "리서치 주제: " + query,
      context ? "사용자 맥락: " + context : "",
      "",
      "이 주제에 적용 가능한 조사/분석 기법을 JSON 배열로 추천해주세요.",
    ].filter(Boolean).join("\n");

    const raw = await askClaude(METHODS_PROMPT, userMessage);

    // JSON 파싱
    const match = raw.match(/\[[\s\S]*\]/);
    if (match) {
      const methods = JSON.parse(match[0]);
      return NextResponse.json({ methods });
    }

    return NextResponse.json({ methods: [] });
  } catch (error) {
    console.error("분석 기법 추천 오류:", error);
    return NextResponse.json({ methods: [] });
  }
}
