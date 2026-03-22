// PPT 전용 핵심 요약 생성기
// 리서치 결과를 발표용 키워드/핵심 문장으로 변환

import { askClaude } from "./claude";
import type { ResearchResult } from "@/types/research";

const PPT_SUMMARIZE_PROMPT = "당신은 프레젠테이션 전문가입니다.\n리서치 결과를 PPT 슬라이드에 넣을 수 있는 형태로 요약하세요.\n\n## PPT 슬라이드 원칙\n- 한 슬라이드에 핵심 메시지 1개\n- 문장이 아니라 키워드/숫자/핵심 구문\n- \"~입니다\" \"~합니다\" 제거. 명사형/단어형으로 끝내기\n- 수치가 있으면 수치를 앞에 배치 (\"시장 규모 2.3조원\" 처럼)\n- 긴 설명 금지. 한 항목 최대 15자\n\n## 예시\n원본: \"2024년 기준 국내 카페 시장 규모는 약 12조원으로 전년 대비 8.5% 성장했으며, 특히 저가 커피 브랜드의 점유율이 37%까지 확대되었습니다\"\nPPT: \"12조원 시장 / 전년비 +8.5% / 저가 점유율 37%\"\n\n원본: \"타겟 고객인 20대 여성은 SNS 기반 의사결정이 강하며 시각적 브랜딩에 민감하다\"\nPPT: \"20대 여성 = SNS 의사결정 + 비주얼 민감\"\n\n반드시 JSON으로만 응답하세요:\n{\n  \"title\": \"PPT 제목 (10자 이내)\",\n  \"subtitle\": \"부제 (15자 이내)\",\n  \"summaryBullets\": [\"핵심 1 (15자 이내)\", \"핵심 2\", \"핵심 3\"],\n  \"sections\": [\n    {\n      \"title\": \"섹션명 (10자 이내)\",\n      \"bullets\": [\"키워드형 핵심 (15자 이내)\", \"키워드형 핵심\", \"키워드형 핵심\"]\n    }\n  ],\n  \"evidenceBullets\": [\"[A] 핵심 근거 (20자 이내)\", \"[B] 핵심 근거\"],\n  \"counterBullets\": [\"반론: 핵심 (15자 이내) → 대응: 핵심 (15자 이내)\"],\n  \"strategyBullets\": [\"전략명: 핵심 한 줄 (20자 이내)\"],\n  \"actionBullets\": [\"Step 1: 핵심 행동 (15자 이내)\"]\n}";

// PPT 전용 요약 타입
export interface PptSummary {
  title: string;
  subtitle: string;
  summaryBullets: string[];
  sections: Array<{ title: string; bullets: string[] }>;
  evidenceBullets: string[];
  counterBullets: string[];
  strategyBullets: string[];
  actionBullets: string[];
}

// 리서치 결과를 PPT용 핵심 요약으로 변환
export async function summarizeForPpt(result: ResearchResult): Promise<PptSummary> {
  const userMessage = "아래 리서치 결과를 PPT 슬라이드용 키워드/핵심 구문으로 변환해주세요.\n\n" + JSON.stringify(result, null, 2);

  const raw = await askClaude(PPT_SUMMARIZE_PROMPT, userMessage);

  try {
    const match = raw.match(/\{[\s\S]*\}/);
    if (match) {
      return JSON.parse(match[0]);
    }
  } catch {
    // 파싱 실패 시 원본에서 직접 추출
  }

  // 폴백: 원본에서 기계적 추출
  return {
    title: result.query.slice(0, 10),
    subtitle: "RealPT Research",
    summaryBullets: result.summary.split(".").filter(Boolean).slice(0, 3).map(function (s) { return s.trim().slice(0, 20); }),
    sections: result.sections.map(function (s) {
      return {
        title: s.title.replace(/^\d+\.\s*/, "").slice(0, 15),
        bullets: s.keyFindings.slice(0, 4).map(function (f) { return f.slice(0, 20); }),
      };
    }),
    evidenceBullets: result.evidence.slice(0, 5).map(function (e) { return "[" + e.grade + "] " + e.claim.slice(0, 25); }),
    counterBullets: result.counterArguments.slice(0, 3).map(function (c) { return c.argument.slice(0, 15) + " -> " + c.response.slice(0, 15); }),
    strategyBullets: (result.strategies || []).slice(0, 3).map(function (s) { return s.title.slice(0, 25); }),
    actionBullets: result.recommendations.slice(0, 4).map(function (r) { return r.slice(0, 20); }),
  };
}
