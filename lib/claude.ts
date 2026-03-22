// Claude API 클라이언트
// AI 분석의 핵심 엔진 — 텍스트 + 이미지 분석 지원

import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// 텍스트 분석 요청
export async function askClaude(
  systemPrompt: string,
  userMessage: string
): Promise<string> {
  const response = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 8192,
    system: systemPrompt,
    messages: [{ role: "user", content: userMessage }],
  });

  const textBlock = response.content.find(function (block) {
    return block.type === "text";
  });
  return textBlock && textBlock.type === "text" ? textBlock.text : "";
}

// 이미지 포함 분석 요청 (Vision API)
export async function askClaudeWithImages(
  systemPrompt: string,
  userMessage: string,
  images: Array<{ type: string; data: string }>
): Promise<string> {
  // 이미지 + 텍스트를 하나의 메시지로 조합
  const contentParts: Anthropic.Messages.ContentBlockParam[] = [];

  // 이미지 먼저 추가
  for (const img of images) {
    contentParts.push({
      type: "image",
      source: {
        type: "base64",
        media_type: img.type as "image/jpeg" | "image/png" | "image/gif" | "image/webp",
        data: img.data,
      },
    });
  }

  // 텍스트 추가
  contentParts.push({ type: "text", text: userMessage });

  const response = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 8192,
    system: systemPrompt,
    messages: [{ role: "user", content: contentParts }],
  });

  const textBlock = response.content.find(function (block) {
    return block.type === "text";
  });
  return textBlock && textBlock.type === "text" ? textBlock.text : "";
}
