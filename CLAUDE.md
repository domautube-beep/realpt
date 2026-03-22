# RealPT

## 프로젝트 설명
리서치 → 분석 → 근거 있는 보고서(PPT) 자동 생성 웹앱.
"물어보면 조사해서, 왜 이게 맞는지 알려주고, 확신 있는 결과물을 만들어주는 AI 도구"

## 핵심 가치
- 확신: 감이 아닌 근거로 방향을 잡아줌
- 결과물: 리서치부터 PPT까지 원스톱
- 범용성: BX 디자이너, 마케터, 기획자, 컨설턴트 등 모든 직장인 대상

## 수익 모델
- 무료: 하루 3건 제한
- 프리미엄 구독: 월 19,900원 (무제한)

## 기술 스택
- Next.js (TypeScript, Tailwind CSS)
- AI: Claude API (리서치 분석)
- PPT 생성: pptxgenjs (브라우저에서 처리)

## 폴더 구조
(빌드 후 업데이트)

## 빌드 & 실행
```bash
npm install
npm run dev    # 개발 서버 (http://localhost:3000)
npm run build  # 프로덕션 빌드
```

## 팀 구성

### 1단계 MVP 팀 (18명)

#### PM + 전략팀 (지휘부)
| 역할 | 에이전트 | 담당 |
|------|---------|------|
| 총괄 PM | `pm` | PRD 작성, 전체 작업 분배 및 진행 관리 |
| 전략 리더 | `strategy-lead` | 킬러 기능 정의, 성공 조건 설계, 경쟁 전략 |
| 기능 기획 | `feature-planner` | 기능 명세, 사용자 스토리, 와이어프레임 검토 |
| 제품 리더 | `product-lead` | 로드맵, 기능 우선순위, 데이터 기반 의사결정 |

#### 개발팀 (빌드)
| 역할 | 에이전트 | 담당 |
|------|---------|------|
| 개발 리드 | `code-builder` | 아키텍처 결정, 핵심 기능 구현, 작업 분배 |
| 프론트엔드 | `frontend-dev` | Next.js 페이지, React 컴포넌트, 상태관리 |
| 백엔드 | `backend-dev` | API 라우트, Claude API 연동, 데이터 처리 |
| 버그 수정 | `bug-fixer` | 에러 추적, 버그 수정, 방어 코드 |
| 배포 | `deployer` | Vercel 배포, 도메인 연결 |

#### 디자인팀 (UI/UX)
| 역할 | 에이전트 | 담당 |
|------|---------|------|
| UI 디자인 | `ui-designer` | 디자인 시스템, 색상, 레이아웃, 반응형 |
| 비주얼 | `visual-designer` | 컬러 팔레트, 아이콘, 브랜드 비주얼 |
| UX 최적화 | `ux-optimizer` | 사용자 경험, 전환율, 접근성 |

#### 리서치팀 (조사)
| 역할 | 에이전트 | 담당 |
|------|---------|------|
| 리서치 리더 | `research-lead` | 리서치 총괄, 결과 종합, PM 보고 |
| 시장 분석 | `market-analyst` | 시장 규모, 타겟 사용자, 수익 모델 검증 |
| 기술 조사 | `tech-researcher` | 기술 스택, API 조사, 구현 가능성 |
| 경쟁 분석 | `competitor-analyst` | 유사 서비스, 차별화 포인트, 포지셔닝 |

#### 품질/유틸리티
| 역할 | 에이전트 | 담당 |
|------|---------|------|
| 코드 리뷰 | `code-reviewer` | 코드 품질, 보안 체크 |
| 통역사 | `beginner-helper` | 기술 용어 설명, 에러 번역 |

### 2단계 (출시 전 활성화 예정)
`test-engineer` `security-lead` `auth-specialist` `data-guard` `infra-engineer`

### 3단계 (출시 후 활성화 예정)
`monetization-lead` `pricing-strategist` `payment-integrator` `growth-lead` `content-marketer` `analytics-tracker` `seo-optimizer`

### 사용법
- "기능 추가해줘" → code-builder
- "디자인 바꿔줘" → ui-designer
- "에러 나" → bug-fixer
- "경쟁사 분석해줘" → competitor-analyst
- "시장 조사해줘" → market-analyst
- "전략 세워줘" → strategy-lead
- "배포해줘" → deployer
- "이게 뭐야?" → beginner-helper
- "코드 점검해줘" → code-reviewer

## 규칙
- 코드 주석은 한국어로 작성
- 변수명은 영어, camelCase 사용
- 파일 수정 시 변경 내용 설명 포함
