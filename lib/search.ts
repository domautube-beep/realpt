// Tavily 웹 검색 클라이언트
// 실시간으로 웹에서 최신 정보를 수집하는 역할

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
export async function searchWeb(
  query: string,
  maxResults: number = 10
): Promise<TavilyResult[]> {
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

export type { TavilyResult };
