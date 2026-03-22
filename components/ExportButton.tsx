"use client";

// PPT 내보내기 버튼

import type { ResearchResult } from "@/types/research";

interface Props {
  result: ResearchResult;
}

export default function ExportButton({ result }: Props) {
  const handleExport = async () => {
    // pptxgenjs는 브라우저에서 동적 import
    const PptxGenJS = (await import("pptxgenjs")).default;
    const pptx = new PptxGenJS();

    // 기본 설정
    pptx.layout = "LAYOUT_16x9";

    // 슬라이드 1: 제목
    const slide1 = pptx.addSlide();
    slide1.background = { color: "09090b" };
    slide1.addText("RealPT Research Report", {
      x: 1,
      y: 1,
      w: 8,
      h: 1,
      fontSize: 28,
      fontFace: "Arial",
      color: "6366f1",
      bold: true,
    });
    slide1.addText(result.query, {
      x: 1,
      y: 2.2,
      w: 8,
      h: 1,
      fontSize: 18,
      fontFace: "Arial",
      color: "fafafa",
    });
    slide1.addText(new Date(result.createdAt).toLocaleDateString("ko-KR"), {
      x: 1,
      y: 3.5,
      w: 8,
      h: 0.5,
      fontSize: 12,
      fontFace: "Arial",
      color: "a1a1aa",
    });

    // 슬라이드 2: 핵심 요약
    const slide2 = pptx.addSlide();
    slide2.background = { color: "09090b" };
    slide2.addText("핵심 요약", {
      x: 1,
      y: 0.5,
      w: 8,
      h: 0.8,
      fontSize: 22,
      fontFace: "Arial",
      color: "6366f1",
      bold: true,
    });
    slide2.addText(result.summary, {
      x: 1,
      y: 1.5,
      w: 8,
      h: 3,
      fontSize: 14,
      fontFace: "Arial",
      color: "fafafa",
      lineSpacingMultiple: 1.5,
    });

    // 슬라이드 3~N: 분석 섹션
    for (const section of result.sections) {
      const slide = pptx.addSlide();
      slide.background = { color: "09090b" };
      slide.addText(section.title, {
        x: 1,
        y: 0.5,
        w: 8,
        h: 0.8,
        fontSize: 20,
        fontFace: "Arial",
        color: "6366f1",
        bold: true,
      });
      slide.addText(section.content, {
        x: 1,
        y: 1.5,
        w: 8,
        h: 2,
        fontSize: 12,
        fontFace: "Arial",
        color: "fafafa",
        lineSpacingMultiple: 1.4,
      });

      // 핵심 발견 목록
      if (section.keyFindings.length > 0) {
        const findings = section.keyFindings
          .map((f) => "• " + f)
          .join("\n");
        slide.addText(findings, {
          x: 1,
          y: 3.8,
          w: 8,
          h: 1.5,
          fontSize: 11,
          fontFace: "Arial",
          color: "a1a1aa",
          lineSpacingMultiple: 1.3,
        });
      }
    }

    // 근거 슬라이드 (등급별 정리)
    if (result.evidence.length > 0) {
      const evidenceSlide = pptx.addSlide();
      evidenceSlide.background = { color: "09090b" };
      evidenceSlide.addText("근거 (Evidence)", {
        x: 1,
        y: 0.5,
        w: 8,
        h: 0.8,
        fontSize: 20,
        fontFace: "Arial",
        color: "6366f1",
        bold: true,
      });

      const gradeColors: Record<string, string> = {
        A: "22c55e", B: "3b82f6", C: "f59e0b", D: "a1a1aa",
      };

      const evidenceText = result.evidence
        .map((e) => `[${e.grade}등급] ${e.claim}\n  출처: ${e.source}${e.sourceDetail ? " (" + e.sourceDetail + ")" : ""}`)
        .join("\n\n");
      evidenceSlide.addText(evidenceText, {
        x: 1,
        y: 1.5,
        w: 8,
        h: 3.5,
        fontSize: 11,
        fontFace: "Arial",
        color: "fafafa",
        lineSpacingMultiple: 1.3,
      });
    }

    // 반론 대비 슬라이드
    if (result.counterArguments && result.counterArguments.length > 0) {
      const counterSlide = pptx.addSlide();
      counterSlide.background = { color: "09090b" };
      counterSlide.addText("반론 대비", {
        x: 1,
        y: 0.5,
        w: 8,
        h: 0.8,
        fontSize: 20,
        fontFace: "Arial",
        color: "6366f1",
        bold: true,
      });

      const counterText = result.counterArguments
        .map((ca, i) => `반론 ${i + 1}: "${ca.argument}"\n→ 대응: ${ca.response}`)
        .join("\n\n");
      counterSlide.addText(counterText, {
        x: 1,
        y: 1.5,
        w: 8,
        h: 3.5,
        fontSize: 11,
        fontFace: "Arial",
        color: "fafafa",
        lineSpacingMultiple: 1.3,
      });
    }

    // 추천 슬라이드
    if (result.recommendations.length > 0) {
      const recSlide = pptx.addSlide();
      recSlide.background = { color: "09090b" };
      recSlide.addText("추천 방향", {
        x: 1,
        y: 0.5,
        w: 8,
        h: 0.8,
        fontSize: 20,
        fontFace: "Arial",
        color: "6366f1",
        bold: true,
      });

      const recText = result.recommendations
        .map((r, i) => `${i + 1}. ${r}`)
        .join("\n\n");
      recSlide.addText(recText, {
        x: 1,
        y: 1.5,
        w: 8,
        h: 3.5,
        fontSize: 13,
        fontFace: "Arial",
        color: "fafafa",
        lineSpacingMultiple: 1.5,
      });
    }

    // 파일 다운로드
    const fileName = "RealPT_" + result.query.slice(0, 20).replace(/\s/g, "_");
    await pptx.writeFile({ fileName });
  };

  return (
    <button
      onClick={handleExport}
      style={{
        background: "var(--primary)",
        color: "#fff",
        border: "none",
        borderRadius: "10px",
        padding: "0.75rem 1.5rem",
        fontSize: "0.95rem",
        fontWeight: 600,
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
      }}
    >
      📑 PPT 다운로드
    </button>
  );
}
