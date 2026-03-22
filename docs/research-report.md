# RealPT 리서치 리포트

**작성일**: 2026-03-22
**작성자**: Research Lead (market-analyst, tech-researcher, competitor-analyst 종합)

---

## Executive Summary (핵심 3줄)

1. **리서치+PPT를 하나로 묶는 서비스는 아직 없다.** Perplexity는 리서치만, Gamma는 PPT만 한다. "조사해서 보고서까지"를 한 번에 해결하는 것이 RealPT의 핵심 차별점이다.
2. **한국 직장인 51.8%가 이미 AI를 업무에 쓰고 있고, 미국의 2배 수준이다.** 시장은 충분히 뜨거우며, "한국어 최적화 + 보고서 자동화"를 잡는 자가 이긴다.
3. **AI PPT 시장은 2025년 $19.4억 → 2029년 $47.9억으로 연 25% 성장 중이다.** 타이밍이 맞다. 지금 진입해야 한다.

---

## 1. 경쟁사 분석 (competitor-analyst)

### 1-1. 경쟁 구도 총괄표

| 서비스 | 핵심 기능 | 가격 (월) | 강점 | 약점 | RealPT와 차이 |
|--------|----------|-----------|------|------|---------------|
| **Perplexity AI** | AI 검색 + 출처 기반 리서치 | 무료 / Pro $20 / Max $200 | 출처 명시, Deep Research로 수십 개 소스 교차분석, 2~4분 내 보고서 | PPT 생성 불가, 한국어 최적화 미흡 | Perplexity는 "조사"만 함. RealPT는 "조사+보고서"를 한 번에 |
| **Gamma.app** | AI PPT/웹사이트 생성 | 무료 / Plus $8 / Pro $15 | 7,000만 사용자, 60만 유료, 웹 리서치 기능 추가(Gamma Agent), 빠르고 예쁜 디자인 | 심층 리서치 부족, PPT보다 웹 프레젠테이션 중심, .pptx 품질 제한적 | Gamma는 "예쁜 슬라이드" 중심. RealPT는 "근거 있는 내용" 중심 |
| **Beautiful.ai** | 스마트 레이아웃 PPT | Pro $12 / Team $40/인 | 자동 레이아웃(Smart Slides), 디자인 퀄리티 높음 | AI 리서치 기능 없음, 콘텐츠는 사용자가 직접 작성해야 | 디자인 도구일 뿐. 리서치 기능 전무 |
| **Tome** | (서비스 중단) | - | - | 2025.3 프레젠테이션 기능 중단, 세일즈 자동화로 피벗 | 더 이상 경쟁자 아님 |
| **ChatGPT (Deep Research)** | 범용 AI + 심층 리서치 | Plus $20 / Pro $200 | GPT-5.2 기반 Deep Research, PDF 내보내기, 풀스크린 문서 뷰어 | PPT 직접 생성 불가(텍스트 보고서만), 한국어 리서치 품질 불안정 | ChatGPT는 만능이지만 PPT 못 만듬. 리서치도 "범용"이라 비즈니스 보고서 특화 아님 |
| **뤼튼 (Wrtn)** | 한국형 범용 AI | 무료 (광고 기반) | 370만 한국 사용자, 완전 무료, 카카오톡 연동 | 리서치 깊이 부족, PPT 생성 불가, 수익 모델이 캐릭터 챗(크랙) 중심 | 뤼튼은 "대중용 챗봇". 비즈니스 리서치 도구가 아님 |
| **Notion AI** | 워크스페이스 내 AI 어시스턴트 | 비즈니스 월 30,000원 포함 | Research Mode(심층 리서치+보고서), 기존 문서와 연동, Custom Skills | 노션 생태계 안에서만 동작, PPT 포맷 미지원, 비즈니스 플랜 필수 | Notion AI는 "노션 안에서만" 작동. 독립형 보고서/PPT 불가 |

### 1-2. 핵심 발견: 경쟁사 빈틈 분석

**아무도 안 하고 있는 것 (= RealPT의 기회)**
- "리서치 → 분석 → PPT 보고서" 전 과정을 하나의 워크플로우로 제공하는 서비스가 없다
- Perplexity의 리서치 결과를 Gamma에 넣어 PPT를 만드는 "2단계 작업"을 사용자가 수동으로 하고 있다
- 한국어에 최적화된 비즈니스 리서치 도구가 존재하지 않는다

**경쟁사들이 잘 못하고 있는 것**
- Perplexity: Deep Research는 훌륭하지만 결과물이 텍스트 보고서 → PPT로 변환 불가
- Gamma: Agent가 웹 리서치를 시작했지만 깊이가 얕음 (요약 수준)
- ChatGPT: PDF 내보내기는 되지만 시각적으로 프레젠테이션 수준 아님

**RealPT만 할 수 있는 것**
- "질문 하나로 리서치 + 근거 + PPT 보고서"를 원스톱 제공
- 한국 비즈니스 맥락(보고 문화, 보고서 형식)에 최적화
- 출처/근거를 PPT 각 슬라이드에 내장

### 1-3. 포지셔닝 맵

```
              리서치 깊이 높음
                    |
   Perplexity ●     |     ★ RealPT
   ChatGPT ●        |     (여기를 노림)
                    |
   ────────────────┼──────────────── PPT/보고서 출력 품질 높음
                    |
   뤼튼 ●           |     ● Gamma
   Notion AI ●      |     ● Beautiful.ai
                    |
              리서치 깊이 낮음
```

**전략적 위치**: 리서치 깊이(Perplexity급) + 보고서 출력 품질(Gamma급)의 교차점. 현재 이 사분면에 경쟁자가 없다.

---

## 2. 시장 분석 (market-analyst)

### 2-1. 시장 규모

| 시장 | 2025년 규모 | 2026년 전망 | 성장률(CAGR) | 출처 |
|------|------------|------------|-------------|------|
| AI 프로덕티비티 도구 | $136.1억 | $170.1억 | 25% | [Research and Markets](https://www.researchandmarkets.com/reports/6226492/ai-productivity-tools-market-report) |
| AI PPT 생성 시장 | $19.4억 | ~$24.3억 (추정) | 25.7% | [GlobeNewsWire](https://www.globenewswire.com/news-release/2026/01/07/3214672/0/en/) |
| 한국 SaaS 시장 | ~2조 5천억원 | ~2조 9천억원 (추정) | 15% | [디지털데일리](https://m.ddaily.co.kr/page/view/2024052622323917502), [메트로서울](https://www.metroseoul.co.kr/article/20240626500126) |

**TAM/SAM/SOM 추정 (RealPT 기준)**

| 구분 | 정의 | 규모 | 산출 근거 |
|------|------|------|----------|
| **TAM** (전체 시장) | 글로벌 AI 프로덕티비티 도구 시장 | $170억 (약 23조원) | AI 프로덕티비티 도구 시장 전체 |
| **SAM** (접근 가능 시장) | 한국 AI 리서치+PPT SaaS | ~3,000억원 | 한국 SaaS 시장(2.9조) x AI 생산성 도구 비중(~10%) |
| **SOM** (초기 목표 시장) | 한국 직장인 중 AI 리서치+보고서 유료 사용 의향자 | ~150억원 | 한국 직장인 2,000만명 x AI 활용률 51.8% x 보고서 작성 필요 직군 비율 30% x 유료 전환율 2% x 월 19,900원 x 12개월 |

### 2-2. 타겟 사용자

| 페르소나 | 특징 | 핵심 니즈 | 추정 규모 |
|---------|------|----------|----------|
| **주니어 컨설턴트/기획자** | 25~32세, 대기업/중견기업 근무, 매주 보고서 2~3건 | "상사가 납득하는 근거 있는 보고서를 빠르게" | ~200만명 |
| **마케터/브랜드 매니저** | 28~38세, 시장 분석 보고 빈번 | "경쟁사 분석, 시장 트렌드를 데이터로 보여줘야" | ~150만명 |
| **스타트업 대표/PM** | 30~40세, 투자 IR/사업 계획 | "투자자에게 보여줄 시장 리서치가 필요하지만 시간이 없다" | ~50만명 |
| **프리랜서/1인 사업자** | 전 연령대, 제안서 작성 필요 | "전문적인 제안서를 혼자서도 만들고 싶다" | ~100만명 |

**핵심 인사이트**: 한국 직장인 중 AI 헤비 유저가 78.6%(주 1시간 이상 사용)로 미국(31.8%)의 2배 이상. AI 도구 수용도가 세계 최고 수준이다. (출처: [한국은행 BOK 이슈노트 2025-22호](https://www.bok.or.kr/portal/bbs/P0002353/view.do?nttId=10093071))

### 2-3. 수익 모델 가능성

| 모델 | 설명 | 적합도 | 근거 |
|------|------|--------|------|
| **프리미엄(Freemium) 구독** | 무료 3건/일 + 월 19,900원 프로 | 적합도 높음 | Perplexity($20/월), Gamma($8~15/월) 등 검증된 모델. 19,900원은 한국 시장에 적절한 가격대 |
| **팀/기업 구독** | 팀 단위 월 39,900원/인 | 적합도 높음 | Beautiful.ai 팀($40/인), Notion 비즈니스(30,000원) 등 기업 구독이 수익의 핵심 |
| **건별 과금 (크레딧)** | 리서치 1건당 과금 | 적합도 보통 | Gamma가 크레딧 모델 사용 중이나, 구독이 더 예측 가능한 수익 |
| **API/화이트라벨** | 다른 서비스에 리서치+보고서 기능 제공 | 적합도 보통 (장기) | Gamma가 Generate API 출시. 초기보다는 성장기에 적합 |

---

## 3. 기술 조사 (tech-researcher)

### 3-1. LLM API 비교: Claude vs GPT

| 항목 | Claude (Anthropic) | GPT (OpenAI) | 추천 |
|------|-------------------|--------------|------|
| **리서치 추론 능력** | Opus 4.6 GPQA Diamond 91.3% (학술/과학 추론 1위) | GPT-5.2 광범위한 출처 접근, 상세한 전략 제시 | **Claude** (구조화된 추론에 강점) |
| **컨텍스트 윈도우** | 1M 토큰 (책 한 권 분량을 통째로 처리) | 128K~256K 토큰 | **Claude** (대량 문서 분석에 압도적) |
| **API 가격 (Input/Output)** | Sonnet 4.6: $3/$15 per MTok | GPT-5: $1.25/$10 per MTok | **GPT** (단가 저렴) |
| **한국어 품질** | 양호하나 GPT 대비 약간 열세 | 한국어 데이터 많아 자연스러움 | **GPT** (한국어 약간 우위) |
| **배치 처리 할인** | 50% 할인 (비동기) | 50% 할인 (비동기) | 동일 |
| **멀티모달** | 텍스트+이미지 입력 | 텍스트+이미지+음성+비디오 | **GPT** (더 다양) |

**추천**: 리서치 엔진의 핵심은 "긴 문서를 읽고 구조화된 분석을 하는 능력"이므로 **Claude Sonnet 4.6을 메인으로 추천**. 단, 한국어 최종 출력 품질 보완을 위해 GPT를 후처리(보고서 문체 다듬기)에 병용하는 하이브리드 전략도 고려 가능.

**비용 시뮬레이션** (리서치 1건 기준):
- 입력: ~50,000 토큰 (검색 결과 + 웹페이지 내용) = $0.15 (Claude Sonnet)
- 출력: ~5,000 토큰 (분석 결과) = $0.075
- **리서치 1건당 약 $0.23 (약 310원)**
- 월 구독 19,900원 기준, 사용자가 월 64건까지 사용해도 원가 커버 가능

### 3-2. 웹 검색 API 비교

| API | 특징 | 가격 | 장점 | 단점 | 추천도 |
|-----|------|------|------|------|--------|
| **Tavily** | AI 에이전트 전용 검색 API. 검색+스크래핑+정리를 한 번에 | $30/월 (10K 크레딧, 기본검색 $0.003/건) | LLM에 바로 넣을 수 있는 정제된 결과, 100% 성공률, AI 에이전트에 최적화 | 2026.2 Nebius에 인수됨 (독립성 리스크), 키워드 기반이라 복잡한 쿼리에 약함 | 높음 (빠른 개발에 최적) |
| **Exa AI** | 시맨틱(의미 기반) 검색 API | 유사 가격대 | 복잡한 쿼리 정확도 81% vs Tavily 71%, 2~3배 빠름, 독립 회사 | 한국어 검색 품질 미검증 | 높음 (리서치 깊이에 최적) |
| **Serper** | 구글 검색 결과 래퍼 | $50/월 (50K 쿼리, $0.001/건) | 가장 저렴, 구글 검색 결과 그대로, 안정적 | 원시 데이터만 제공 (웹페이지 내용 추출은 별도), 추가 스크래핑 필요 | 보통 (보조용) |
| **Google Custom Search** | 구글 공식 검색 API | 무료 100건/일, 이후 $5/1K건 | 공식 API, 안정적 | 일일 무료 한도 적음, 결과 품질이 Tavily/Exa보다 낮음 | 낮음 |

**추천 전략**:
- **메인: Tavily** — 빠른 MVP 개발에 최적. API 한 번 호출로 검색+내용 추출+정리가 끝남
- **장기 전환: Exa AI** — 서비스 성숙기에 리서치 품질 차별화를 위해 전환 검토
- **보조: Serper** — 가격이 가장 저렴하므로 단순 검색(트렌드 확인 등)에 보조 활용

### 3-3. PPT 생성 라이브러리 비교

| 라이브러리 | 언어 | 장점 | 단점 | 추천도 |
|-----------|------|------|------|--------|
| **PptxGenJS** | JavaScript/TypeScript | Next.js와 같은 스택, 브라우저/서버 모두 동작, 외부 의존성 0개, 가볍고 빠름 | 기존 .pptx 템플릿 로드 불가 | **1순위 추천** |
| **python-pptx** | Python | 기존 .pptx 읽기/수정 가능, 세밀한 제어 | Python 별도 서버 필요, Next.js와 다른 스택 | 2순위 (백엔드 분리 시) |
| **Aspose.Slides** | 다중 언어 | 가장 기능 풍부, 상용 수준 품질 | 유료 라이선스 (비쌈), 오버스펙 | 기업용 (초기에 불필요) |

**추천**: 현재 프로젝트가 Next.js(TypeScript) 기반이므로 **PptxGenJS가 최적**. 같은 코드베이스에서 PPT를 생성할 수 있어 추가 서버 없이 동작한다.

### 3-4. 추천 기술 스택 종합

| 영역 | 추천 기술 | 대안 | 선택 이유 |
|------|----------|------|----------|
| **프레임워크** | Next.js (이미 사용 중) | - | 프로젝트가 이미 Next.js 기반 |
| **LLM API** | Claude Sonnet 4.6 (메인) | GPT-5 (보조/한국어 후처리) | 구조화된 리서치 추론 최강, 1M 컨텍스트 |
| **웹 검색** | Tavily (메인) | Exa AI (장기), Serper (보조) | AI 에이전트에 최적화, 빠른 개발 |
| **PPT 생성** | PptxGenJS | python-pptx (백엔드 분리 시) | Next.js와 동일 스택, 의존성 0 |
| **DB** | Supabase (PostgreSQL) | PlanetScale, Neon | 무료 티어 넉넉, 인증/스토리지 포함 |
| **배포** | Vercel | AWS Amplify | Next.js 공식 배포 플랫폼, 무료 시작 |
| **결제** | Toss Payments / Paddle | Stripe | 한국 결제 최적화 (Toss), 해외 확장 시 Paddle |

### 3-5. 구현 가능성 평가

| 기능 | 난이도 | 예상 소요 | 리스크 |
|------|--------|----------|--------|
| 질문 입력 → AI 리서치 | 중 | 1~2주 | 검색 API 품질에 따라 결과 편차 |
| 리서치 결과 구조화 | 중 | 1주 | LLM 프롬프트 엔지니어링 반복 필요 |
| PPT 자동 생성 (PptxGenJS) | 중~상 | 2~3주 | 디자인 템플릿 퀄리티가 관건 |
| 출처/근거 표시 시스템 | 하 | 3~5일 | Tavily가 출처 URL 제공하므로 연동 쉬움 |
| 사용자 인증/구독 | 하~중 | 1주 | Supabase Auth + 결제 API 연동 |
| 무료/유료 사용량 제한 | 하 | 3일 | DB에 일일 사용량 카운트 |

**총 MVP 예상 개발 기간: 6~8주**

### 3-6. 기술적 제약/주의사항

1. **웹 검색 API 비용 관리**: Tavily 기본 검색 $0.003/건이지만, Deep 검색은 더 비쌈. 무료 사용자 3건 제한이 비용 방어에 중요
2. **PPT 디자인 품질**: PptxGenJS로 "예쁜" PPT를 만들려면 사전 디자인된 템플릿 시스템이 필수. 코드로 레이아웃을 잡는 것만으로는 Gamma 수준에 도달 어려움
3. **LLM 할루시네이션(거짓 정보 생성) 방지**: 리서치 도구의 핵심은 정확성. 반드시 웹 검색 결과에만 근거하여 답변하도록 프롬프트 설계 필요
4. **한국어 처리**: Claude가 한국어 웹 검색 결과를 분석할 때 품질 저하 가능. 한국어 소스 우선 검색 로직 필요

---

## 4. 전략 권고 (research-lead 종합 의견)

### 추천 방향

> **"리서치의 Perplexity + 보고서의 Gamma"를 하나로 합친 한국형 비즈니스 리서치 도구로 포지셔닝하라.**

### Go/No-Go 판단

**Go 근거:**
- 리서치+PPT 결합 서비스가 시장에 부재 (명확한 블루오션)
- AI PPT 시장 연 25% 성장, 2029년 $47.9억 도달 전망
- 한국 직장인 AI 활용률 세계 1위 (51.8%), 시장 수용도 최고
- Gamma가 $100M ARR을 52명으로 달성한 사례 → 소규모 팀으로 큰 수익 가능한 시장 구조
- 기술적으로 6~8주 내 MVP 가능 (기존 Next.js 프로젝트 활용)

**리스크:**
- Perplexity가 PPT 내보내기를 추가하거나, Gamma가 Deep Research를 강화하면 경쟁 격화
- PPT 디자인 품질이 Gamma 수준에 못 미치면 "못생긴 보고서" 라는 인식 위험
- LLM API 비용이 사용량 증가 시 마진을 압박할 수 있음

**핵심 차별화 (이것만큼은 반드시):**
1. **"근거 있는 보고서"** — 모든 슬라이드에 출처가 달려 있어야 함. 이것이 RealPT의 정체성
2. **한국어 비즈니스 맥락** — 한국식 보고서 형식, 존댓말, 기업 보고 문화 반영
3. **원클릭 완성** — 질문 하나로 끝. 중간 단계 없이 PPT 다운로드까지

### PM PRD 작성 시 반드시 반영할 사항

1. **MVP 핵심 기능은 "질문 → 리서치 → PPT 다운로드" 3단계뿐이어야 한다.** 기능을 더 넣지 마라. Gamma도 PPT 하나로 $100M을 만들었다.
2. **무료 3건/일은 적절하다.** Perplexity도 무료 → Pro 전환 모델이고, 무료에서 "아 이거 좋다" 경험이 있어야 유료로 넘어간다. 다만 무료 PPT에는 워터마크를 넣어 바이럴 효과를 노려라.
3. **PPT 템플릿 퀄리티에 초기 투자하라.** PptxGenJS 기술 자체보다 "디자인 시스템"이 승부처다. 5~10개의 프로 수준 템플릿을 론칭 전에 확보해야 한다.
4. **가격 19,900원은 전략적으로 맞다.** Perplexity Pro $20(약 27,000원)보다 저렴하면서, 뤼튼(무료)과 차별화되는 "프리미엄이지만 부담 없는" 포지션이다.
5. **Perplexity 연동/대체가 아닌 "보고서 특화"로 싸워라.** Perplexity와 정면 경쟁하면 진다. "Perplexity로 조사하고, RealPT로 보고서 만든다"는 보완재 포지션도 초기에 유효하다.

---

## 부록: 경쟁사 상세 데이터

### Perplexity AI
- 사용자: 4,500만 활성 사용자 (2025 하반기)
- 매출: ARR $2억 (2026.2 기준), 2026년 $6.56억 전망
- 기업가치: $212억 (Series E-6)
- 일일 방문자: 560만명
- 출처: [DemandSage](https://www.demandsage.com/perplexity-ai-statistics/), [Business of Apps](https://www.businessofapps.com/data/perplexity-ai-statistics/)

### Gamma.app
- 사용자: 7,000만 고객, 60만 유료 구독자
- 매출: ARR $1.02억 (2025.10)
- 기업가치: $21억 (2025.11, a16z 리드)
- 팀: 52명 → 304명 (2026.2 기준 확대 중)
- 특이사항: 2년 이상 흑자, $2,300만 초기 투자만으로 $1억 ARR 달성
- 출처: [BusinessWire](https://www.businesswire.com/news/home/20251110805751/en/), [Sacra](https://sacra.com/c/gamma/), [Getlatka](https://getlatka.com/companies/gamma-app)

---

## Sources

- [Perplexity Pricing](https://www.finout.io/blog/perplexity-pricing-in-2026)
- [Perplexity Enterprise Pricing](https://www.perplexity.ai/enterprise/pricing)
- [Perplexity Deep Research](https://www.perplexity.ai/hub/blog/introducing-perplexity-deep-research)
- [Perplexity Statistics - DemandSage](https://www.demandsage.com/perplexity-ai-statistics/)
- [Perplexity Statistics - Business of Apps](https://www.businessofapps.com/data/perplexity-ai-statistics/)
- [Gamma Pricing](https://gamma.app/pricing)
- [Gamma Review 2026](https://max-productive.ai/ai-tools/gamma/)
- [Gamma $100M ARR - BusinessWire](https://www.businesswire.com/news/home/20251110805751/en/)
- [Beautiful.ai Pricing](https://www.beautiful.ai/pricing)
- [Tome Review 2026](https://www.tooljunction.io/ai-tools/tome)
- [Claude vs ChatGPT 2026 - Zapier](https://zapier.com/blog/claude-vs-chatgpt/)
- [Claude vs GPT 2026](https://emergent.sh/learn/claude-vs-gpt)
- [Claude API Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [OpenAI API Pricing](https://developers.openai.com/api/docs/pricing)
- [Tavily vs Serper](https://searchmcp.io/blog/tavily-vs-serper-search-api)
- [Exa vs Tavily](https://exa.ai/versus/tavily)
- [Best Web Search APIs 2026](https://www.firecrawl.dev/blog/best-web-search-apis)
- [PptxGenJS](https://gitbrent.github.io/PptxGenJS/)
- [AI PPT Market Report - GlobeNewsWire](https://www.globenewswire.com/news-release/2026/01/07/3214672/0/en/)
- [AI Productivity Tools Market - Research and Markets](https://www.researchandmarkets.com/reports/6226492/ai-productivity-tools-market-report)
- [한국 SaaS 시장 - 디지털데일리](https://m.ddaily.co.kr/page/view/2024052622323917502)
- [한국 SaaS 시장 - 메트로서울](https://www.metroseoul.co.kr/article/20240626500126)
- [한국 직장인 AI 활용 - 한경비즈니스](https://magazine.hankyung.com/business/article/202508186236b)
- [한국은행 AI 활용 실태 조사](https://www.bok.or.kr/portal/bbs/P0002353/view.do?nttId=10093071)
- [뤼튼 - 나무위키](https://namu.wiki/w/%EB%A4%BC%ED%8A%BC)
- [Notion AI 가격 변경](https://www.notion.com/ko/help/2025-pricing-changes)
- [Notion AI Custom Skills](https://www.notion.com/releases/2026-03-20)
