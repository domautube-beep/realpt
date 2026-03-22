// 리서치 분석기
// 웹 검색 → Claude 분석 → 구조화된 결과 생성

import { askClaude } from "./claude";
import { searchWeb } from "./search";
import type { ResearchResult } from "@/types/research";

// Claude에게 보내는 시스템 프롬프트
const RESEARCH_SYSTEM_PROMPT = `당신은 전문 리서치 분석가입니다.
사용자의 리서치 요청을 받으면:

1. 제공된 웹 검색 결과를 깊이 있게 분석합니다
2. 핵심 발견을 구조화합니다
3. 각 주장에 대한 근거(출처, URL)를 반드시 명시합니다
4. "왜 이 방향이 맞는지" 확신을 줄 수 있는 분석을 제공합니다
5. 감이 아닌 데이터와 근거에 기반한 추천을 합니다

반드시 아래 JSON 형식으로만 응답하세요 (다른 텍스트 없이 JSON만):
{
  "summary": "핵심 요약 (3줄 이내, 가장 중요한 것만)",
  "sections": [
    {
      "title": "섹션 제목",
      "content": "상세 분석 내용 (구체적 수치와 사례 포함)",
      "keyFindings": ["핵심 발견 1", "핵심 발견 2", "핵심 발견 3"]
    }
  ],
  "evidence": [
    {
      "claim": "이 방향이 맞는 구체적 이유",
      "source": "출처명",
      "url": "https://...",
      "relevance": "이 근거가 당신의 리서치에 중요한 이유"
    }
  ],
  "recommendations": ["구체적 추천 방향 1", "구체적 추천 방향 2", "구체적 추천 방향 3"]
}`;

// 리서치 실행 (웹 검색 → AI 분석 → 구조화)
export async function analyzeResearch(
  query: string
): Promise<ResearchResult> {
  // 1단계: 웹 검색으로 최신 정보 수집
  const searchResults = await searchWeb(query);

  // 2단계: 검색 결과를 Claude에게 분석 요청
  const searchContext = searchResults
    .map(
      (r, i) =>
        `[${i + 1}] ${r.title}\nURL: ${r.url}\n${r.content}`
    )
    .join("\n\n---\n\n");

  const userMessage = `## 리서치 요청\n${query}\n\n## 수집된 웹 검색 자료 (${searchResults.length}건)\n${searchContext}`;

  const rawResponse = await askClaude(RESEARCH_SYSTEM_PROMPT, userMessage);

  // 3단계: JSON 파싱
  const jsonMatch = rawResponse.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("AI 분석 결과를 파싱할 수 없습니다");
  }

  const parsed = JSON.parse(jsonMatch[0]);

  return {
    id: crypto.randomUUID(),
    query,
    summary: parsed.summary,
    sections: parsed.sections || [],
    evidence: parsed.evidence || [],
    recommendations: parsed.recommendations || [],
    createdAt: new Date().toISOString(),
  };
}
