// 사용자 리서치 요청
export interface ResearchRequest {
  query: string; // "카페 브랜딩 트렌드 조사해줘"
  context?: string; // 추가 맥락 (선택)
}

// 리서치 결과 전체
export interface ResearchResult {
  id: string;
  query: string;
  summary: string; // 핵심 요약 (3줄)
  sections: ResearchSection[];
  evidence: Evidence[];
  recommendations: string[];
  createdAt: string;
}

// 리서치 섹션 (분석 항목별)
export interface ResearchSection {
  title: string; // "시장 트렌드"
  content: string; // 분석 내용
  keyFindings: string[]; // 핵심 발견
}

// 근거
export interface Evidence {
  claim: string; // "이 방향이 맞는 이유"
  source: string; // 출처
  url?: string; // 원본 링크
  relevance: string; // 왜 이 근거가 중요한지
}
