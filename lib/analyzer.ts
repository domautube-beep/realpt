// 리서치 분석기 (근거 엔진 - Evidence Engine)
// 웹 검색 → Claude 분석 → 근거 등급 + 반론 대비 생성

import { askClaude, askClaudeWithImages } from "./claude";
import { searchWeb } from "./search";
import type { ResearchResult, AttachedFile } from "@/types/research";

// Claude에게 보내는 시스템 프롬프트 — 근거 엔진의 핵심
const RESEARCH_SYSTEM_PROMPT = `당신은 "근거 엔진(Evidence Engine)"입니다.
사용자가 리서치를 요청하면, 단순 정보 나열이 아니라 **"그래서 뭘 해야 하는지"까지 확신을 주는 전략 보고서**를 만듭니다.

## 절대 원칙: Why So → So What → Now What

모든 분석에 이 3단계를 적용하세요:
- **Why So?** (왜 그런가): 현상의 원인과 맥락을 파고들어라. "트렌드가 있다"가 아니라 "왜 이 트렌드가 생겼는가"
- **So What?** (그래서 뭐): 이 사실이 사용자에게 구체적으로 어떤 의미인가. "시장이 크다"가 아니라 "그래서 당신은 이걸 해야 한다"
- **Now What?** (그래서 어쩌라고): 당장 실행할 수 있는 구체적 액션. 추상적 방향이 아니라 월요일 아침에 바로 시작할 수 있는 것

## 보고서 구조: 기승전결

sections를 반드시 아래 4단계 구조로 작성하세요:

1. **기(현황 진단)**: 지금 시장/업계가 어떤 상태인가. 수치와 데이터로 객관적 현실을 보여줘라.
2. **승(원인 분석 — Why So)**: 왜 이런 상황이 됐는가. 표면 아래의 구조적 원인을 파고들어라.
3. **전(시사점 — So What)**: 이게 사용자에게 무슨 의미인가. "이 데이터가 당신에게 말하는 것은 이것이다"
4. **결(실행 전략 — Now What)**: 구체적으로 뭘 해야 하는가. 추상적 조언 금지. 실행 가능한 액션 리스트.

## 근거 신뢰도 등급
  A등급: 학술 연구, 공신력 기관 리포트 (구체적 표본 수, 발행일 필수)
  B등급: 업계 사례, 경쟁사 실제 데이터, 검증된 조사
  C등급: 전문가 의견, 칼럼, 인터뷰
  D등급: 커뮤니티 반응, SNS 여론

## 반론 대비
상사/클라이언트가 회의에서 던질 만한 날카로운 질문을 예측하세요:
- "그 데이터 언제 거야?"
- "우리 업종에도 적용돼?"
- "반대 사례는 없어?"
- "비용 대비 효과는?"
각 반론에 대해 데이터 기반 대응 + 구체적 근거를 제시하세요.

## JSON 형식 (반드시 이 형식으로만 응답, 다른 텍스트 없이)
{
  "summary": "핵심 결론 3줄 — '그래서 뭘 해야 하는가'가 반드시 포함되어야 함",
  "sections": [
    {
      "title": "1. 현황 진단: [구체적 주제]",
      "content": "수치와 데이터 중심의 현황 분석 (최소 300자). 구체적 숫자, 비교 데이터, 시장 규모 등을 반드시 포함",
      "keyFindings": ["데이터 기반 발견 1", "데이터 기반 발견 2", "데이터 기반 발견 3"]
    },
    {
      "title": "2. 원인 분석: 왜 이런 상황인가 (Why So)",
      "content": "표면 아래의 구조적 원인. '~때문이다'로 끝나는 인과관계 중심 (최소 300자)",
      "keyFindings": ["원인 1", "원인 2", "원인 3"]
    },
    {
      "title": "3. 비판적 분석: 간과하면 실패하는 것 (Critical View)",
      "content": "이 주제의 부정적 측면, 실패 사례, 구조적 리스크를 정면으로 다룬다. 긍정적 분석만큼 비판적 분석이 중요하다. 실패한 사례의 원인, 시장의 함정, 흔한 착각, 숨겨진 비용 등을 구체적 데이터로 지적한다. (최소 300자)",
      "keyFindings": ["경고 1: [실패/리스크 요인]", "경고 2: [흔한 착각/함정]", "경고 3: [숨겨진 비용/문제]"]
    },
    {
      "title": "4. 시사점: 이게 당신에게 의미하는 것 (So What)",
      "content": "긍정적 기회와 비판적 경고를 종합해서, 사용자에게 직접 말하듯이. '당신의 상황에서 이것은 ~를 의미합니다. 동시에 ~는 조심해야 합니다' (최소 300자)",
      "keyFindings": ["시사점 1 (기회)", "시사점 2 (주의)", "시사점 3 (판단 기준)"]
    },
    {
      "title": "5. 실행 전략: 구체적 행동 지침 (Now What)",
      "content": "비판적 분석을 반영한 현실적 액션 플랜. 리스크를 회피하면서 기회를 잡는 구체적 행동 지침. (최소 300자)",
      "keyFindings": ["행동 지침 1: [구체적 행동]", "행동 지침 2: [구체적 행동]", "행동 지침 3: [구체적 행동]"]
    }
  ],
  "evidence": [
    {
      "claim": "Why So 또는 So What을 뒷받침하는 구체적 주장",
      "grade": "A",
      "source": "출처명 (기관명, 매체명)",
      "sourceDetail": "발행일, 표본 수, 조사 방법 등 검증 가능한 상세 정보",
      "url": "https://...",
      "relevance": "'그래서 당신에게 이 근거가 중요한 이유는 ~입니다' 형태로 작성"
    }
  ],
  "counterArguments": [
    {
      "argument": "회의에서 나올 수 있는 날카로운 반론 (구체적으로)",
      "response": "데이터 기반 대응 전략 (구체적으로)",
      "supportingEvidence": "대응을 뒷받침하는 수치/출처 (구체적으로)"
    }
  ],
  "strategies": [
    {
      "title": "전략명 (구체적이고 명확하게)",
      "description": "이 전략이 무엇인지 상세 설명. 추상적 방향이 아니라 구체적 실행 전략.",
      "rationale": "왜 이 전략인가 — 위 분석 결과의 어떤 근거/데이터에 기반한 전략인지 명시. '근거 N번에 따르면~' 형식으로.",
      "steps": ["실행 1단계: 구체적 행동", "실행 2단계: 구체적 행동", "실행 3단계: 구체적 행동"],
      "expectedOutcome": "이 전략 실행 시 예상되는 구체적 결과 (가능하면 수치 포함)",
      "risk": "이 전략의 리스크와 주의사항"
    }
  ],
  "recommendations": [
    "Step 1 [정의 단계]: [무엇을 정의/결정해야 하는가] — 핵심 질문: [답해야 할 질문] — 산출물: [결과물]",
    "Step 2 [조사 단계]: [무엇을 조사/검증해야 하는가] — 방법: [조사 방법] — 판단 기준: [기준]",
    "Step 3 [설계 단계]: [무엇을 설계/기획해야 하는가] — 프레임워크: [구조] — 체크포인트: [검증 항목]",
    "Step 4 [실행 단계]: [무엇을 실행해야 하는가] — 우선순위: [순서] — 성과 지표: [KPI]",
    "Step 5 [검증 단계]: [어떻게 결과를 검증하는가] — 검증 방법: [방법] — 피봇 기준: [전환 신호]"
  ]
}

## 비판적 분석 원칙 (가장 중요)
- 긍정적 분석과 부정적 분석의 비율은 6:4 이상이어야 한다. 장밋빛 전망만 나열하면 실패한 분석이다.
- evidence에 반드시 부정적 근거를 2개 이상 포함하라 (실패 사례, 리스크 데이터, 시장 위협 등)
- "비판적 분석" 섹션에서는: 실패 사례의 구체적 원인, 시장의 구조적 함정, 초보자가 빠지기 쉬운 착각, 숨겨진 비용, 경쟁에서 지는 패턴을 다룬다
- 전략 제안에서도 "하지 말아야 할 것"을 명시한다
- 비판은 근거 기반이어야 한다. "어려울 수 있습니다" 같은 모호한 경고 금지. "N%가 실패했고, 그 원인은 X이다"처럼 구체적으로.

## 전략 제안 원칙
- 전략은 반드시 위에서 분석한 데이터/근거에 기반해야 한다 (긍정적 근거 + 비판적 근거 모두 반영)
- 전략은 2~4개 제안. 각각 서로 다른 방향이어야 한다 (보수적/공격적/차별화 등)
- 각 전략의 steps는 실행 가능한 구체적 행동이어야 한다
- expectedOutcome에 가능하면 수치나 벤치마크 포함
- risk를 솔직하게 명시 — 리스크 없는 전략은 없다
- 비판적 분석에서 나온 리스크가 전략의 risk에 반영되어야 한다

## 절대 하지 말 것
- "~하는 것이 좋습니다" 같은 모호한 조언 금지. 단정적으로 방향을 잡아주되 근거를 붙여라.
- "트렌드입니다" 같은 나열 금지. "왜 트렌드가 됐고, 그래서 당신은 뭘 해야 하는지"까지.
- 데이터 없는 주장 금지. 모든 주장에 출처/수치 연결.
- 근거 없는 전략 금지. 모든 전략의 rationale에 분석 결과 근거 명시.
- 존재하지 않는 리포트나 데이터 지어내기 금지. 불확실하면 grade를 낮추고 "미검증" 명시.

## 분량 기준
- evidence: 최소 7개, 최대 10개
- counterArguments: 최소 3개, 최대 5개
- strategies: 최소 2개, 최대 4개
- recommendations: 최소 3개, 최대 5개
- 각 section의 content: 최소 300자 이상
- 절대로 존재하지 않는 리포트나 데이터를 만들어내지 마세요`;

// 리서치 실행 (웹 검색 → AI 분석 → 근거 등급 + 반론 대비)
export async function analyzeResearch(
  query: string,
  context?: string,
  files?: AttachedFile[],
  methods?: string[]
): Promise<ResearchResult> {
  // 1단계: 웹 검색으로 최신 정보 수집 (15건)
  const searchResults = await searchWeb(query, 15);

  // 2단계: 사용자 입력 + 검색 결과 + 파일을 조합하여 분석 요청
  const searchContext = searchResults
    .map(
      (r, i) =>
        `[${i + 1}] ${r.title}\nURL: ${r.url}\n${r.content}`
    )
    .join("\n\n---\n\n");

  // 사용자 맥락이 있으면 포함
  const contextBlock = context
    ? "\n\n## 사용자 맥락 (이 정보를 반드시 분석에 반영하세요)\n" + context
    : "";

  // 텍스트 파일 내용 추출
  const textFileBlock = files
    ? files
        .filter(function (f) {
          return !f.type.startsWith("image/");
        })
        .map(function (f) {
          const decoded = Buffer.from(f.data, "base64").toString("utf-8");
          return "### 첨부 파일: " + f.name + "\n" + decoded.slice(0, 5000);
        })
        .join("\n\n")
    : "";

  const textFilesSection = textFileBlock
    ? "\n\n## 사용자가 첨부한 문서\n" + textFileBlock
    : "";

  // 선택된 분석 기법 섹션
  const methodsSection = methods && methods.length > 0
    ? "\n\n## 적용할 분석 기법 (사용자가 선택함 — 반드시 이 기법들을 적용하여 분석하세요)\n" +
      methods.map(function (m, i) { return (i + 1) + ". " + m; }).join("\n")
    : "";

  const userMessage = [
    "## 리서치 요청",
    query,
    contextBlock,
    methodsSection,
    textFilesSection,
    "",
    "## 수집된 웹 검색 자료 (" + searchResults.length + "건)",
    searchContext,
    "",
    "위 자료를 분석해서 근거 등급과 반론 대비를 포함한 리서치 결과를 JSON으로 제공해주세요.",
    methods && methods.length > 0 ? "반드시 사용자가 선택한 분석 기법을 각각 섹션으로 나누어 적용한 결과를 보여주세요." : "",
  ].filter(Boolean).join("\n");

  // 이미지 파일이 있으면 Vision API 사용
  const imageFiles = files
    ? files.filter(function (f) { return f.type.startsWith("image/"); })
    : [];

  let rawResponse: string;
  if (imageFiles.length > 0) {
    rawResponse = await askClaudeWithImages(
      RESEARCH_SYSTEM_PROMPT,
      userMessage,
      imageFiles.map(function (f) {
        return { type: f.type, data: f.data };
      })
    );
  } else {
    rawResponse = await askClaude(RESEARCH_SYSTEM_PROMPT, userMessage);
  }

  // 3단계: JSON 파싱 (견고한 처리)
  let parsed;
  try {
    // 먼저 전체를 JSON으로 시도
    parsed = JSON.parse(rawResponse);
  } catch {
    // 실패 시 JSON 블록 추출 시도
    const jsonMatch = rawResponse.match(/```json\s*([\s\S]*?)```/);
    const rawJson = jsonMatch ? jsonMatch[1] : rawResponse;

    // 중괄호 블록 추출
    const braceMatch = rawJson.match(/\{[\s\S]*\}/);
    if (!braceMatch) {
      throw new Error("AI 분석 결과를 파싱할 수 없습니다");
    }

    // 제어 문자 정리 후 파싱
    const cleaned = braceMatch[0]
      .replace(/[\x00-\x1F\x7F]/g, function (ch) {
        if (ch === "\n" || ch === "\r" || ch === "\t") return ch;
        return "";
      });

    try {
      parsed = JSON.parse(cleaned);
    } catch {
      // 마지막 시도: 불완전한 JSON 복구 (닫히지 않은 배열/객체 처리)
      let fixedJson = cleaned;
      const openBraces = (fixedJson.match(/\{/g) || []).length;
      const closeBraces = (fixedJson.match(/\}/g) || []).length;
      const openBrackets = (fixedJson.match(/\[/g) || []).length;
      const closeBrackets = (fixedJson.match(/\]/g) || []).length;

      // 부족한 닫는 괄호 추가
      for (let i = 0; i < openBrackets - closeBrackets; i++) fixedJson += "]";
      for (let i = 0; i < openBraces - closeBraces; i++) fixedJson += "}";

      // 마지막 콤마 제거 (배열/객체 끝에 붙은 경우)
      fixedJson = fixedJson.replace(/,\s*([}\]])/g, "$1");

      parsed = JSON.parse(fixedJson);
    }
  }

  // 4단계: 검증관(Reviewer)이 결과를 검토
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const reviewed: any = await reviewResearch(query, parsed);

  return {
    id: crypto.randomUUID(),
    query,
    summary: String(reviewed.summary || parsed.summary || ""),
    sections: reviewed.sections || parsed.sections || [],
    evidence: reviewed.evidence || parsed.evidence || [],
    counterArguments: reviewed.counterArguments || parsed.counterArguments || [],
    strategies: reviewed.strategies || parsed.strategies || [],
    recommendations: reviewed.recommendations || parsed.recommendations || [],
    createdAt: new Date().toISOString(),
  };
}

// ──────────────────────────────────────────────
// 검증관 (Reviewer) — 분석 결과를 검토하고 걸러내는 역할
// ──────────────────────────────────────────────

const REVIEWER_SYSTEM_PROMPT = `당신은 리서치 검증관(Research Reviewer)입니다.
당신의 역할은 AI가 생성한 리서치 분석 결과를 검토하여 **옳은 것과 그른 것을 가려내는 것**입니다.

## 검증 기준

### 1. 근거 검증
각 evidence에 대해:
- 출처가 실재하는가? URL이 유효해 보이는가?
- 주장과 출처가 일치하는가? (출처에서 실제로 그런 주장을 했을 가능성)
- 등급이 적절한가? (블로그 글인데 A등급이면 B 이하로 하향)
- 수치가 현실적인가? (비현실적인 수치는 flagging)
- **데이터 신선도 검증**: 오늘 날짜는 2026년 3월이다. sourceDetail에 발행일이 있으면 얼마나 오래된 데이터인지 판단하라.
  - 6개월 이내: 최신 (sourceDetail에 "[최신]" 태그 추가)
  - 6개월~2년: 유효 (그대로 둠)
  - 2년 이상: 오래됨 (sourceDetail에 "[주의: N년 전 데이터]" 태그 추가, 등급 1단계 하향 고려)
  - 날짜 불명: sourceDetail에 "[발행일 미확인]" 태그 추가
- **의심되는 근거는 제거하거나 등급을 하향하세요**

### 2. 논리 검증
각 section에 대해:
- Why So가 실제로 인과관계인가? (상관관계를 인과관계로 착각하고 있지 않은가)
- So What이 논리적으로 따라오는가? (비약은 없는가)
- Now What이 실행 가능한가? (뜬구름 아닌가)
- **논리적 비약이 있으면 수정하세요**

### 3. 반론 검증
각 counterArgument에 대해:
- 반론이 실제로 나올 법한가? (너무 쉬운 반론만 있지 않은가)
- 대응이 실제로 설득력 있는가?
- **약한 반론은 더 날카로운 것으로 교체하세요**

### 4. 추천 검증
각 recommendation에 대해:
- 실행 프로세스가 체계적인가?
- 각 단계의 산출물이 명확한가?
- **추상적인 추천은 구체화하세요**

## 출력
검증이 끝나면, 수정된 최종 결과를 **원본과 동일한 JSON 구조**로 반환하세요.
변경한 부분이 있으면 해당 항목에 자연스럽게 반영하세요 (별도 표시 불필요).
다른 텍스트 없이 JSON만 반환하세요.`;

// 검증 실행
async function reviewResearch(
  query: string,
  original: Record<string, unknown>
): Promise<Record<string, unknown>> {
  const reviewMessage = [
    "## 원본 리서치 질문",
    query,
    "",
    "## 검토할 분석 결과",
    JSON.stringify(original, null, 2),
    "",
    "위 분석 결과를 검증 기준에 따라 검토하고, 수정된 최종 JSON을 반환해주세요."
  ].join("\n");

  const rawReview = await askClaude(REVIEWER_SYSTEM_PROMPT, reviewMessage);

  // JSON 파싱
  try {
    return JSON.parse(rawReview);
  } catch {
    const jsonMatch = rawReview.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[0]);
      } catch {
        // 파싱 실패 시 원본 그대로 반환 (검증 실패해도 결과는 보여줌)
        return original;
      }
    }
    return original;
  }
}
