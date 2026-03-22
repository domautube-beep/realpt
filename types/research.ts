// 첨부 파일
export interface AttachedFile {
  name: string; // 파일명
  type: string; // MIME 타입 (image/png, application/pdf 등)
  data: string; // base64 인코딩 데이터
}

// 사용자 리서치 요청
export interface ResearchRequest {
  query: string; // "카페 브랜딩 트렌드 조사해줘"
  context?: string; // 추가 맥락 (선택)
  files?: AttachedFile[]; // 첨부 파일 (선택)
}

// 근거 신뢰도 등급
export type EvidenceGrade = "A" | "B" | "C" | "D";

// 등급 설명
export const GRADE_LABELS: Record<EvidenceGrade, string> = {
  A: "학술 연구 / 공신력 기관 리포트",
  B: "업계 사례 / 경쟁사 분석",
  C: "전문가 의견 / 칼럼",
  D: "커뮤니티 / SNS 반응",
};

// 전략 제안 (근거 기반)
export interface Strategy {
  title: string; // "로컬 커뮤니티 중심 포지셔닝 전략"
  description: string; // 전략 상세 설명
  rationale: string; // 왜 이 전략인가 (근거 기반 논리)
  steps: string[]; // 실행 단계
  expectedOutcome: string; // 예상 결과/효과
  risk: string; // 리스크 및 주의사항
}

// 리서치 결과 전체
export interface ResearchResult {
  id: string;
  query: string;
  summary: string; // 핵심 요약 (3줄)
  sections: ResearchSection[];
  evidence: Evidence[];
  counterArguments: CounterArgument[]; // 반론 대비
  strategies: Strategy[]; // 근거 기반 전략 제안
  recommendations: string[];
  createdAt: string;
}

// 리서치 섹션 (분석 항목별)
export interface ResearchSection {
  title: string; // "시장 트렌드"
  content: string; // 분석 내용
  keyFindings: string[]; // 핵심 발견
}

// 근거 (신뢰도 등급 포함)
export interface Evidence {
  claim: string; // "이 방향이 맞는 이유"
  grade: EvidenceGrade; // 신뢰도 등급
  source: string; // 출처명
  sourceDetail?: string; // 출처 상세 (발행일, 표본 수 등)
  url?: string; // 원본 링크
  relevance: string; // 왜 이 근거가 중요한지
}

// 반론 대비
export interface CounterArgument {
  argument: string; // "이런 반론이 나올 수 있다"
  response: string; // "이렇게 대응하면 된다"
  supportingEvidence?: string; // 대응을 뒷받침하는 근거
}
