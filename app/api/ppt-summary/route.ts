// PPT 전용 핵심 요약 API
// POST /api/ppt-summary — 리서치 결과를 PPT용 키워드로 변환

import { NextRequest, NextResponse } from "next/server";
import { summarizeForPpt } from "@/lib/ppt-summarizer";

export async function POST(request: NextRequest) {
  try {
    const result = await request.json();
    const summary = await summarizeForPpt(result);
    return NextResponse.json(summary);
  } catch (error) {
    console.error("PPT 요약 오류:", error);
    return NextResponse.json(
      { error: "PPT 요약 생성 실패" },
      { status: 500 }
    );
  }
}
