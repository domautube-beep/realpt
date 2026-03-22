# RealPT MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** "물어보면 조사해서, 왜 이게 맞는지 알려주고, PPT 보고서까지 만들어주는" AI 리서치 도구 MVP

**Architecture:** Next.js 풀스택 앱. 프론트엔드는 React + Tailwind으로 검색 UI와 결과 표시를 처리하고, API Route에서 Claude API를 호출해 리서치 + 분석을 수행. 결과물을 pptxgenjs로 브라우저에서 PPT 변환. 웹 검색은 Tavily API로 실시간 정보 수집.

**Tech Stack:** Next.js 16, TypeScript, Tailwind CSS v4, Claude API (Anthropic SDK), Tavily Search API, pptxgenjs

---

## File Structure

```
realpt/
├── app/
│   ├── layout.tsx              # 루트 레이아웃
│   ├── globals.css             # 글로벌 스타일
│   ├── page.tsx                # 메인 페이지 (검색 입력)
│   ├── results/
│   │   └── page.tsx            # 리서치 결과 페이지
│   └── api/
│       └── research/
│           └── route.ts        # 리서치 API 엔드포인트
├── lib/
│   ├── claude.ts               # Claude API 클라이언트
│   ├── search.ts               # Tavily 웹 검색 클라이언트
│   ├── analyzer.ts             # 리서치 분석 + 근거 생성 로직
│   └── ppt-generator.ts        # PPT 생성 로직
├── components/
│   ├── SearchInput.tsx          # 검색 입력 컴포넌트
│   ├── ResearchResult.tsx       # 리서치 결과 표시
│   ├── EvidenceCard.tsx         # 근거 카드 컴포넌트
│   ├── ExportButton.tsx         # PPT 내보내기 버튼
│   └── LoadingState.tsx         # 로딩 상태 UI
├── types/
│   └── research.ts             # 타입 정의
├── docs/
│   └── superpowers/plans/
│       └── 2026-03-22-realpt-mvp.md
├── CLAUDE.md
├── .env.local                  # API 키 (gitignore 됨)
└── package.json
```

---

## Task 1: 타입 정의 및 프로젝트 기반

**Files:**
- Create: `types/research.ts`
- Modify: `app/globals.css`

- [ ] **Step 1: 핵심 타입 정의**

```typescript
// types/research.ts

// 사용자 리서치 요청
export interface ResearchRequest {
  query: string;        // "카페 브랜딩 트렌드 조사해줘"
  context?: string;     // 추가 맥락 (선택)
}

// 리서치 결과 전체
export interface ResearchResult {
  id: string;
  query: string;
  summary: string;           // 핵심 요약 (3줄)
  sections: ResearchSection[];
  evidence: Evidence[];
  recommendations: string[];
  createdAt: string;
}

// 리서치 섹션 (분석 항목별)
export interface ResearchSection {
  title: string;             // "시장 트렌드"
  content: string;           // 분석 내용
  keyFindings: string[];     // 핵심 발견
}

// 근거
export interface Evidence {
  claim: string;             // "이 방향이 맞는 이유"
  source: string;            // 출처
  url?: string;              // 원본 링크
  relevance: string;         // 왜 이 근거가 중요한지
}
```

- [ ] **Step 2: 커밋**

```bash
git add types/research.ts
git commit -m "feat: 핵심 타입 정의 (ResearchRequest, ResearchResult, Evidence)"
```

---

## Task 2: 웹 검색 클라이언트 (Tavily API)

**Files:**
- Create: `lib/search.ts`
- Modify: `.env.local`

- [ ] **Step 1: 환경변수 설정**

```env
# .env.local
TAVILY_API_KEY=your_tavily_api_key_here
ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

- [ ] **Step 2: Tavily 검색 클라이언트 구현**

```typescript
// lib/search.ts
interface TavilyResult {
  title: string;
  url: string;
  content: string;
  score: number;
}

interface TavilyResponse {
  results: TavilyResult[];
  answer?: string;
}

// 웹 검색 실행
export async function searchWeb(query: string, maxResults: number = 10): Promise<TavilyResult[]> {
  const response = await fetch("https://api.tavily.com/search", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      api_key: process.env.TAVILY_API_KEY,
      query,
      max_results: maxResults,
      search_depth: "advanced",
      include_answer: true,
    }),
  });

  if (!response.ok) {
    throw new Error("웹 검색 실패: " + response.statusText);
  }

  const data: TavilyResponse = await response.json();
  return data.results;
}
```

- [ ] **Step 3: 패키지 설치 (Anthropic SDK)**

```bash
npm install @anthropic-ai/sdk
```

- [ ] **Step 4: 커밋**

```bash
git add lib/search.ts .env.local
git commit -m "feat: Tavily 웹 검색 클라이언트 구현"
```

---

## Task 3: Claude AI 분석 엔진

**Files:**
- Create: `lib/claude.ts`
- Create: `lib/analyzer.ts`

- [ ] **Step 1: Claude API 클라이언트 구현**

```typescript
// lib/claude.ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function askClaude(systemPrompt: string, userMessage: string): Promise<string> {
  const response = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 4096,
    system: systemPrompt,
    messages: [{ role: "user", content: userMessage }],
  });

  const textBlock = response.content.find((block) => block.type === "text");
  return textBlock ? textBlock.text : "";
}
```

- [ ] **Step 2: 리서치 분석기 구현**

```typescript
// lib/analyzer.ts
import { askClaude } from "./claude";
import { searchWeb } from "./search";
import type { ResearchResult, ResearchSection, Evidence } from "@/types/research";

const RESEARCH_SYSTEM_PROMPT = `당신은 전문 리서치 분석가입니다.
사용자의 리서치 요청을 받으면:

1. 제공된 웹 검색 결과를 분석합니다
2. 핵심 발견을 구조화합니다
3. 각 주장에 대한 근거(출처, URL)를 명시합니다
4. "왜 이 방향이 맞는지" 확신을 줄 수 있는 분석을 제공합니다

반드시 아래 JSON 형식으로 응답하세요:
{
  "summary": "핵심 요약 3줄",
  "sections": [
    {
      "title": "섹션 제목",
      "content": "분석 내용",
      "keyFindings": ["발견1", "발견2"]
    }
  ],
  "evidence": [
    {
      "claim": "주장",
      "source": "출처명",
      "url": "https://...",
      "relevance": "이 근거가 중요한 이유"
    }
  ],
  "recommendations": ["추천 방향 1", "추천 방향 2"]
}`;

export async function analyzeResearch(query: string): Promise<ResearchResult> {
  // 1단계: 웹 검색으로 최신 정보 수집
  const searchResults = await searchWeb(query);

  // 2단계: 검색 결과를 Claude에게 분석 요청
  const searchContext = searchResults
    .map((r, i) => `[${i + 1}] ${r.title}\nURL: ${r.url}\n${r.content}`)
    .join("\n\n---\n\n");

  const userMessage = `## 리서치 요청\n${query}\n\n## 수집된 자료\n${searchContext}`;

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
    sections: parsed.sections,
    evidence: parsed.evidence,
    recommendations: parsed.recommendations,
    createdAt: new Date().toISOString(),
  };
}
```

- [ ] **Step 3: 커밋**

```bash
git add lib/claude.ts lib/analyzer.ts
git commit -m "feat: Claude AI 분석 엔진 구현 (검색→분석→근거 추출)"
```

---

## Task 4: API 라우트

**Files:**
- Create: `app/api/research/route.ts`

- [ ] **Step 1: 리서치 API 엔드포인트 구현**

```typescript
// app/api/research/route.ts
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

    const result = await analyzeResearch(body.query);
    return NextResponse.json(result);
  } catch (error) {
    console.error("리서치 API 오류:", error);
    return NextResponse.json(
      { error: "리서치 중 오류가 발생했습니다. 다시 시도해주세요." },
      { status: 500 }
    );
  }
}
```

- [ ] **Step 2: 커밋**

```bash
git add app/api/research/route.ts
git commit -m "feat: 리서치 API 엔드포인트 구현"
```

---

## Task 5: UI 컴포넌트

**Files:**
- Create: `components/SearchInput.tsx`
- Create: `components/ResearchResult.tsx`
- Create: `components/EvidenceCard.tsx`
- Create: `components/ExportButton.tsx`
- Create: `components/LoadingState.tsx`

- [ ] **Step 1: 검색 입력 컴포넌트**

SearchInput.tsx — 메인 검색창. 텍스트에어리어 + 제출 버튼.

- [ ] **Step 2: 로딩 상태 컴포넌트**

LoadingState.tsx — 리서치 진행 중 애니메이션 + 단계 표시 ("웹 검색 중..." → "분석 중..." → "근거 정리 중...")

- [ ] **Step 3: 근거 카드 컴포넌트**

EvidenceCard.tsx — 근거 하나를 표시 (주장, 출처, URL, 관련성)

- [ ] **Step 4: 리서치 결과 컴포넌트**

ResearchResult.tsx — 전체 결과 표시 (요약, 섹션들, 근거 카드들, 추천)

- [ ] **Step 5: PPT 내보내기 버튼**

ExportButton.tsx — 결과를 PPT로 변환하는 버튼

- [ ] **Step 6: 커밋**

```bash
git add components/
git commit -m "feat: UI 컴포넌트 구현 (검색, 결과, 근거카드, 내보내기)"
```

---

## Task 6: PPT 생성 엔진

**Files:**
- Create: `lib/ppt-generator.ts`

- [ ] **Step 1: PPT 생성 로직 구현**

pptxgenjs를 사용해 ResearchResult를 PPT 슬라이드로 변환:
- 슬라이드 1: 제목 + 리서치 질문
- 슬라이드 2: 핵심 요약
- 슬라이드 3~N: 분석 섹션별 슬라이드
- 슬라이드 N+1: 근거 정리
- 슬라이드 N+2: 추천 방향
- 마지막 슬라이드: 출처 목록

- [ ] **Step 2: 커밋**

```bash
git add lib/ppt-generator.ts
git commit -m "feat: PPT 자동 생성 엔진 구현"
```

---

## Task 7: 메인 페이지 + 결과 페이지 통합

**Files:**
- Modify: `app/page.tsx`
- Create: `app/results/page.tsx`

- [ ] **Step 1: 메인 페이지 리팩토링**

검색 입력 → API 호출 → 결과 페이지 이동 플로우 완성

- [ ] **Step 2: 결과 페이지 구현**

리서치 결과 표시 + PPT 내보내기 + "다시 검색" 기능

- [ ] **Step 3: 커밋**

```bash
git add app/page.tsx app/results/page.tsx
git commit -m "feat: 메인→결과 페이지 플로우 통합"
```

---

## Task 8: 디자인 다듬기

**Files:**
- Modify: `app/globals.css`
- Modify: 모든 컴포넌트 스타일

- [ ] **Step 1: 다크 테마 디자인 시스템 완성**
- [ ] **Step 2: 반응형 (모바일/태블릿/데스크탑)**
- [ ] **Step 3: 로딩 애니메이션**
- [ ] **Step 4: 커밋**

```bash
git add -A
git commit -m "design: UI 디자인 완성 (다크테마, 반응형, 애니메이션)"
```

---

## Task 9: Vercel 배포

**Files:**
- Modify: `next.config.ts` (필요시)

- [ ] **Step 1: 환경변수 확인**

```bash
# .env.local에 아래 키가 있는지 확인
TAVILY_API_KEY=...
ANTHROPIC_API_KEY=...
```

- [ ] **Step 2: 로컬 빌드 테스트**

```bash
npm run build
```

- [ ] **Step 3: Vercel 배포**

```bash
npx vercel --prod
```

- [ ] **Step 4: Vercel 환경변수 설정**

Vercel 대시보드에서 TAVILY_API_KEY, ANTHROPIC_API_KEY 추가

- [ ] **Step 5: 커밋**

```bash
git add -A
git commit -m "chore: Vercel 배포 설정"
```

---

## 실행 순서 요약

| 순서 | Task | 내용 | 예상 시간 |
|------|------|------|----------|
| 1 | Task 1 | 타입 정의 | 5분 |
| 2 | Task 2 | 웹 검색 클라이언트 | 10분 |
| 3 | Task 3 | Claude AI 분석 엔진 | 15분 |
| 4 | Task 4 | API 라우트 | 5분 |
| 5 | Task 5 | UI 컴포넌트 | 20분 |
| 6 | Task 6 | PPT 생성 | 15분 |
| 7 | Task 7 | 페이지 통합 | 10분 |
| 8 | Task 8 | 디자인 | 15분 |
| 9 | Task 9 | 배포 | 10분 |
