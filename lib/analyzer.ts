// 리서치 분석기 (근거 엔진 - Evidence Engine)
// 웹 검색 → Claude 분석 → 근거 등급 + 반론 대비 생성

import { askClaude } from "./claude";
import { searchWeb } from "./search";
import type { ResearchResult } from "@/types/research";

// Claude에게 보내는 시스템 프롬프트 — 근거 엔진의 핵심
const RESEARCH_SYSTEM_PROMPT = `당신은 "근거 엔진(Evidence Engine)"입니다.
사용자가 리서치를 요청하면, 단순 검색 결과가 아니라 **확신을 줄 수 있는 근거**를 제공합니다.

핵심 원칙:
- 감이 아닌 **근거**로 방향을 잡아줍니다
- 모든 근거에는 **신뢰도 등급**을 매깁니다
- 상사/클라이언트의 **반론까지 대비**해줍니다
- 확인 안 된 출처는 절대 A등급으로 올리지 않습니다

근거 신뢰도 등급:
  A등급: 학술 연구, 공신력 기관 리포트 (McKinsey, Nielsen 등)
  B등급: 업계 사례, 경쟁사 분석, 검증된 데이터
  C등급: 전문가 의견, 칼럼, 인터뷰
  D등급: 커뮤니티 반응, SNS 여론, 설문

반드시 아래 JSON 형식으로만 응답하세요 (다른 텍스트 없이 JSON만):
{
  "summary": "핵심 요약 (3줄 이내, 가장 중요한 결론만)",
  "sections": [
    {
      "title": "섹션 제목",
      "content": "상세 분석 내용 (구체적 수치와 사례 포함)",
      "keyFindings": ["핵심 발견 1", "핵심 발견 2"]
    }
  ],
  "evidence": [
    {
      "claim": "구체적 주장 (이 방향이 맞는 이유)",
      "grade": "A",
      "source": "출처명",
      "sourceDetail": "발행일, 표본 수 등 상세 정보",
      "url": "https://...",
      "relevance": "이 근거가 사용자의 리서치에 중요한 이유"
    }
  ],
  "counterArguments": [
    {
      "argument": "상사/클라이언트가 제기할 수 있는 반론",
      "response": "이렇게 대응하면 됩니다",
      "supportingEvidence": "대응을 뒷받침하는 근거 요약"
    }
  ],
  "recommendations": ["구체적 추천 방향 1", "구체적 추천 방향 2"]
}

중요:
- evidence는 최소 5개, 최대 10개 제공
- 각 evidence의 grade는 실제 출처의 신뢰도에 맞게 정직하게 매기세요
- counterArguments는 최소 2개, 최대 5개 제공
- 출처가 불확실하면 grade를 낮추고, sourceDetail에 "미검증" 표기
- 절대로 존재하지 않는 리포트나 데이터를 만들어내지 마세요`;

// 리서치 실행 (웹 검색 → AI 분석 → 근거 등급 + 반론 대비)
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

  const userMessage = `## 리서치 요청\n${query}\n\n## 수집된 웹 검색 자료 (${searchResults.length}건)\n${searchContext}\n\n위 자료를 분석해서 근거 등급과 반론 대비를 포함한 리서치 결과를 JSON으로 제공해주세요.`;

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
    counterArguments: parsed.counterArguments || [],
    recommendations: parsed.recommendations || [],
    createdAt: new Date().toISOString(),
  };
}
