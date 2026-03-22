// 리서치 API 엔드포인트
// POST /api/research — 리서치 요청 처리

import { NextRequest, NextResponse } from "next/server";
import { analyzeResearch } from "@/lib/analyzer";
import type { ResearchRequest } from "@/types/research";

export async function POST(request: NextRequest) {
  try {
    const body: ResearchRequest = await request.json();

    if (!body.query || body.query.trim().length === 0) {
      return NextResponse.json(
        { error: "리서치 질문을 입력해주세요" },
        { status: 400 }
      );
    }

    // 너무 짧은 질문 필터
    if (body.query.trim().length < 5) {
      return NextResponse.json(
        { error: "좀 더 구체적으로 질문해주세요 (5자 이상)" },
        { status: 400 }
      );
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const bodyAny = body as any;
    const result = await analyzeResearch(body.query, body.context, body.files, bodyAny.methods);
    return NextResponse.json(result);
  } catch (error) {
    const errMsg = error instanceof Error ? error.message : String(error);
    const errStack = error instanceof Error ? error.stack : "";
    console.error("리서치 API 오류:", errMsg);
    console.error("스택:", errStack);
    return NextResponse.json(
      { error: "리서치 중 오류가 발생했습니다: " + errMsg },
      { status: 500 }
    );
  }
}
