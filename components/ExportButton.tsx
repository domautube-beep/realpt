"use client";

// PPT 내보내기 버튼 — AI가 핵심 요약 후 슬라이드 생성

import { useState } from "react";
import type { ResearchResult } from "@/types/research";
import { GRADE_LABELS } from "@/types/research";

interface Props {
  result: ResearchResult;
}

// ─── 공통 색상 상수 ───────────────────────────────────────────
const C = {
  bg: "09090b",         // 배경 (아주 어두운 검정)
  surface: "18181b",    // 카드/섹션 배경
  surfaceAlt: "27272a", // 보조 카드 배경
  primary: "6366f1",    // 인디고 포인트
  primaryLight: "818cf8", // 밝은 인디고
  white: "fafafa",      // 본문 텍스트
  muted: "a1a1aa",      // 보조 텍스트
  subtle: "52525b",     // 구분선/힌트
  success: "22c55e",    // A등급 / 대응
  info: "3b82f6",       // B등급
  warning: "f59e0b",    // C등급
  neutral: "71717a",    // D등급
  danger: "ef4444",     // 반론
};

// 등급별 색상 매핑
const GRADE_COLORS: Record<string, string> = {
  A: C.success,
  B: C.info,
  C: C.warning,
  D: C.neutral,
};

// 슬라이드 너비/높이 (인치, LAYOUT_16x9 기준)
const W = 10;
const H = 5.625;

export default function ExportButton({ result }: Props) {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleExport = async () => {
    setIsGenerating(true);

    // 1단계: AI에게 PPT용 핵심 요약 요청
    let pptData;
    try {
      const res = await fetch("/api/ppt-summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result),
      });
      pptData = await res.json();
    } catch {
      pptData = null;
    }

    const PptxGenJS = (await import("pptxgenjs")).default;
    const pptx = new PptxGenJS();

    pptx.layout = "LAYOUT_16x9";
    pptx.author = "RealPT";
    pptx.company = "RealPT";

    // ─────────────────────────────────────────────────────────────
    // 슬라이드 1: 표지
    // ─────────────────────────────────────────────────────────────
    const slide1 = pptx.addSlide();
    slide1.background = { color: C.bg };

    // 왼쪽 인디고 세로 강조 바
    slide1.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0,
      w: 0.06,
      h: H,
      fill: { color: C.primary },
      line: { color: C.primary },
    });

    // RealPT 로고 텍스트
    slide1.addText("RealPT", {
      x: 0.5,
      y: 1.1,
      w: 4,
      h: 0.7,
      fontSize: 13,
      fontFace: "Arial",
      color: C.primary,
      bold: true,
      charSpacing: 3,
    });

    // 구분선
    slide1.addShape(pptx.ShapeType.line, {
      x: 0.5,
      y: 1.9,
      w: 5.5,
      h: 0,
      line: { color: C.primary, width: 1 },
    });

    // 리서치 질문 (메인 제목)
    slide1.addText(result.query, {
      x: 0.5,
      y: 2.1,
      w: 8.5,
      h: 1.6,
      fontSize: 26,
      fontFace: "Arial",
      color: C.white,
      bold: true,
      wrap: true,
      valign: "top",
    });

    // RESEARCH REPORT 서브라벨
    slide1.addText("RESEARCH REPORT", {
      x: 0.5,
      y: 3.85,
      w: 4,
      h: 0.4,
      fontSize: 10,
      fontFace: "Arial",
      color: C.muted,
      bold: true,
      charSpacing: 2,
    });

    // 날짜 — 우측 하단
    slide1.addText(new Date(result.createdAt).toLocaleDateString("ko-KR"), {
      x: 7.5,
      y: 5.0,
      w: 2.2,
      h: 0.35,
      fontSize: 11,
      fontFace: "Arial",
      color: C.subtle,
      align: "right",
    });

    // ─────────────────────────────────────────────────────────────
    // 슬라이드 2: 핵심 요약
    // ─────────────────────────────────────────────────────────────
    const slide2 = pptx.addSlide();
    slide2.background = { color: C.bg };

    // 상단 인디고 바
    slide2.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0,
      w: W,
      h: 0.05,
      fill: { color: C.primary },
      line: { color: C.primary },
    });

    // 슬라이드 제목
    slide2.addText("핵심 요약", {
      x: 0.6,
      y: 0.35,
      w: 3,
      h: 0.55,
      fontSize: 11,
      fontFace: "Arial",
      color: C.primary,
      bold: true,
      charSpacing: 1.5,
    });

    // 인용 따옴표 장식
    slide2.addText("\u201C", {
      x: 0.4,
      y: 0.9,
      w: 0.8,
      h: 1,
      fontSize: 72,
      fontFace: "Arial",
      color: C.primary,
      bold: true,
      valign: "top",
    });

    // 요약 본문 — 큰 글자
    slide2.addText(result.summary, {
      x: 0.9,
      y: 1.0,
      w: 8.5,
      h: 3.2,
      fontSize: 18,
      fontFace: "Arial",
      color: C.white,
      lineSpacingMultiple: 1.7,
      wrap: true,
      valign: "middle",
    });

    // ─────────────────────────────────────────────────────────────
    // 슬라이드 3~N: 분석 섹션
    // ─────────────────────────────────────────────────────────────
    for (let idx = 0; idx < result.sections.length; idx++) {
      const section = result.sections[idx];
      const sectionSlide = pptx.addSlide();
      sectionSlide.background = { color: C.bg };

      // 상단 인디고 바
      sectionSlide.addShape(pptx.ShapeType.rect, {
        x: 0,
        y: 0,
        w: W,
        h: 0.05,
        fill: { color: C.primary },
        line: { color: C.primary },
      });

      // 섹션 번호 배지
      sectionSlide.addText("0" + String(idx + 1), {
        x: 0.5,
        y: 0.25,
        w: 0.6,
        h: 0.55,
        fontSize: 13,
        fontFace: "Arial",
        color: C.primaryLight,
        bold: true,
      });

      // 섹션 제목
      sectionSlide.addText(section.title, {
        x: 1.2,
        y: 0.25,
        w: 7.5,
        h: 0.55,
        fontSize: 20,
        fontFace: "Arial",
        color: C.white,
        bold: true,
      });

      // 구분선
      sectionSlide.addShape(pptx.ShapeType.line, {
        x: 0.5,
        y: 0.95,
        w: 9,
        h: 0,
        line: { color: C.subtle, width: 0.5 },
      });

      // AI 요약이 있으면 키워드형, 없으면 원본 축약
      const sectionSummary = pptData && pptData.sections && pptData.sections[idx]
        ? pptData.sections[idx]
        : null;

      const bullets = sectionSummary
        ? sectionSummary.bullets
        : section.keyFindings.slice(0, 4);

      // 핵심 키워드만 큰 글자로 (슬라이드 중앙 배치)
      const maxBullets = Math.min(bullets.length, 4);

      for (let fi = 0; fi < maxBullets; fi++) {
        const bullet = bullets[fi];
        const yPos = 1.2 + fi * 1.0;

        // 인디고 마커
        sectionSlide.addShape(pptx.ShapeType.rect, {
          x: 0.5,
          y: yPos + 0.12,
          w: 0.08,
          h: 0.4,
          fill: { color: C.primary },
          line: { color: C.primary },
          rectRadius: 0.02,
        });

        // 키워드형 핵심 — 크고 간결하게
        sectionSlide.addText(bullet, {
          x: 0.85,
          y: yPos,
          w: 8.6,
          h: 0.65,
          fontSize: 18,
          fontFace: "Arial",
          color: C.white,
          bold: true,
          wrap: true,
          valign: "middle",
        });
      }
    }

    // ─────────────────────────────────────────────────────────────
    // 슬라이드: 근거 (등급별 개별 색상)
    // ─────────────────────────────────────────────────────────────
    if (result.evidence.length > 0) {
      const evSlide = pptx.addSlide();
      evSlide.background = { color: C.bg };

      // 상단 인디고 바
      evSlide.addShape(pptx.ShapeType.rect, {
        x: 0,
        y: 0,
        w: W,
        h: 0.05,
        fill: { color: C.primary },
        line: { color: C.primary },
      });

      evSlide.addText("근거 (Evidence)", {
        x: 0.5,
        y: 0.25,
        w: 5,
        h: 0.55,
        fontSize: 20,
        fontFace: "Arial",
        color: C.white,
        bold: true,
      });

      // 등급 범례 — 오른쪽 상단
      const gradeLabels = [
        { grade: "A", color: C.success },
        { grade: "B", color: C.info },
        { grade: "C", color: C.warning },
        { grade: "D", color: C.neutral },
      ];

      gradeLabels.forEach(function (g, i) {
        evSlide.addShape(pptx.ShapeType.rect, {
          x: 6.2 + i * 0.9,
          y: 0.35,
          w: 0.32,
          h: 0.24,
          fill: { color: g.color },
          line: { color: g.color },
          rectRadius: 0.04,
        });
        evSlide.addText(g.grade, {
          x: 6.56 + i * 0.9,
          y: 0.35,
          w: 0.45,
          h: 0.24,
          fontSize: 9,
          fontFace: "Arial",
          color: C.muted,
          bold: true,
        });
      });

      // 구분선
      evSlide.addShape(pptx.ShapeType.line, {
        x: 0.5,
        y: 0.95,
        w: 9,
        h: 0,
        line: { color: C.subtle, width: 0.5 },
      });

      // 근거 항목 — 최대 4개 (슬라이드 공간 기준)
      const maxVisible = Math.min(result.evidence.length, 4);
      const rowH = 3.9 / maxVisible;

      for (let i = 0; i < maxVisible; i++) {
        const ev = result.evidence[i];
        const gradeColor = GRADE_COLORS[ev.grade] || C.neutral;
        const yPos = 1.1 + i * rowH;

        // 등급 배지 박스
        evSlide.addShape(pptx.ShapeType.rect, {
          x: 0.5,
          y: yPos,
          w: 0.42,
          h: 0.28,
          fill: { color: gradeColor },
          line: { color: gradeColor },
          rectRadius: 0.04,
        });

        evSlide.addText(ev.grade + "등급", {
          x: 0.5,
          y: yPos,
          w: 0.42,
          h: 0.28,
          fontSize: 8,
          fontFace: "Arial",
          color: "09090b",
          bold: true,
          align: "center",
          valign: "middle",
        });

        // AI 요약된 근거 또는 원본 claim
        const evBullet = pptData && pptData.evidenceBullets && pptData.evidenceBullets[i]
          ? pptData.evidenceBullets[i]
          : ev.claim;

        evSlide.addText(evBullet, {
          x: 1.05,
          y: yPos,
          w: 8.4,
          h: 0.32,
          fontSize: 12,
          fontFace: "Arial",
          color: C.white,
          bold: true,
          wrap: true,
        });

        // 출처만 간단히 (relevance 제거 — PPT에선 과다)
        if (ev.source) {
          evSlide.addText(ev.source, {
            x: 1.05,
            y: yPos + 0.35,
            w: 8.4,
            h: 0.28,
            fontSize: 9,
            fontFace: "Arial",
            color: C.muted,
            wrap: true,
          });
        }

        // 출처 상세는 PPT에서 생략 (출처 목록 슬라이드에서 확인)
      }

      // 5개 이상이면 "외 N건" 표시
      if (result.evidence.length > 4) {
        evSlide.addText(
          "외 " + String(result.evidence.length - 4) + "건의 근거가 더 있습니다.",
          {
            x: 0.5,
            y: 5.2,
            w: 9,
            h: 0.3,
            fontSize: 10,
            fontFace: "Arial",
            color: C.subtle,
            align: "center",
          }
        );
      }
    }

    // ─────────────────────────────────────────────────────────────
    // 슬라이드: 반론 대비
    // ─────────────────────────────────────────────────────────────
    if (result.counterArguments && result.counterArguments.length > 0) {
      const counterSlide = pptx.addSlide();
      counterSlide.background = { color: C.bg };

      // 상단 인디고 바
      counterSlide.addShape(pptx.ShapeType.rect, {
        x: 0,
        y: 0,
        w: W,
        h: 0.05,
        fill: { color: C.primary },
        line: { color: C.primary },
      });

      counterSlide.addText("반론 대비", {
        x: 0.5,
        y: 0.25,
        w: 5,
        h: 0.55,
        fontSize: 20,
        fontFace: "Arial",
        color: C.white,
        bold: true,
      });

      // 구분선
      counterSlide.addShape(pptx.ShapeType.line, {
        x: 0.5,
        y: 0.95,
        w: 9,
        h: 0,
        line: { color: C.subtle, width: 0.5 },
      });

      // 반론 항목 — 최대 3개 (슬라이드 높이 기준)
      const maxCounter = Math.min(result.counterArguments.length, 3);
      const counterRowH = 4.1 / maxCounter;

      for (let i = 0; i < maxCounter; i++) {
        const ca = result.counterArguments[i];
        const yBase = 1.05 + i * counterRowH;

        // 반론 박스 (빨강 계열 배경)
        counterSlide.addShape(pptx.ShapeType.rect, {
          x: 0.5,
          y: yBase,
          w: 4.2,
          h: counterRowH - 0.12,
          fill: { color: "2d1a1a" },
          line: { color: C.danger, width: 0.8 },
          rectRadius: 0.08,
        });

        // 반론 라벨
        counterSlide.addText("반론", {
          x: 0.7,
          y: yBase + 0.1,
          w: 1,
          h: 0.25,
          fontSize: 9,
          fontFace: "Arial",
          color: C.danger,
          bold: true,
          charSpacing: 1,
        });

        // AI 요약된 반론 또는 원본
        const counterBullet = pptData && pptData.counterBullets && pptData.counterBullets[i]
          ? pptData.counterBullets[i].split("->")[0] || ca.argument
          : ca.argument;

        counterSlide.addText(counterBullet.slice(0, 50), {
          x: 0.7,
          y: yBase + 0.38,
          w: 3.8,
          h: counterRowH - 0.65,
          fontSize: 11,
          fontFace: "Arial",
          color: C.white,
          wrap: true,
          valign: "top",
        });

        // 화살표 → 기호
        counterSlide.addText("\u2192", {
          x: 4.8,
          y: yBase + (counterRowH - 0.12) / 2 - 0.2,
          w: 0.4,
          h: 0.4,
          fontSize: 20,
          fontFace: "Arial",
          color: C.primary,
          align: "center",
          valign: "middle",
        });

        // 대응 박스 (초록 계열 배경)
        counterSlide.addShape(pptx.ShapeType.rect, {
          x: 5.3,
          y: yBase,
          w: 4.2,
          h: counterRowH - 0.12,
          fill: { color: "0f2a1a" },
          line: { color: C.success, width: 0.8 },
          rectRadius: 0.08,
        });

        // 대응 라벨
        counterSlide.addText("대응", {
          x: 5.5,
          y: yBase + 0.1,
          w: 1,
          h: 0.25,
          fontSize: 9,
          fontFace: "Arial",
          color: C.success,
          bold: true,
          charSpacing: 1,
        });

        const responseBullet = pptData && pptData.counterBullets && pptData.counterBullets[i]
          ? pptData.counterBullets[i].split("->")[1] || ca.response
          : ca.response;

        counterSlide.addText(responseBullet.slice(0, 50), {
          x: 5.5,
          y: yBase + 0.38,
          w: 3.8,
          h: counterRowH - 0.65,
          fontSize: 11,
          fontFace: "Arial",
          color: C.white,
          wrap: true,
          valign: "top",
        });

        // supportingEvidence는 PPT에서 생략 (웹 결과에서 확인)
      }
    }

    // ─────────────────────────────────────────────────────────────
    // 슬라이드: 추천 방향
    // ─────────────────────────────────────────────────────────────
    if (result.recommendations.length > 0) {
      const recSlide = pptx.addSlide();
      recSlide.background = { color: C.bg };

      // 상단 인디고 바
      recSlide.addShape(pptx.ShapeType.rect, {
        x: 0,
        y: 0,
        w: W,
        h: 0.05,
        fill: { color: C.primary },
        line: { color: C.primary },
      });

      recSlide.addText("추천 방향", {
        x: 0.5,
        y: 0.25,
        w: 5,
        h: 0.55,
        fontSize: 20,
        fontFace: "Arial",
        color: C.white,
        bold: true,
      });

      // 구분선
      recSlide.addShape(pptx.ShapeType.line, {
        x: 0.5,
        y: 0.95,
        w: 9,
        h: 0,
        line: { color: C.subtle, width: 0.5 },
      });

      // 추천 항목 — 번호 강조 스타일
      const maxRec = Math.min(result.recommendations.length, 5);
      const recRowH = 4.1 / maxRec;

      for (let i = 0; i < maxRec; i++) {
        const yBase = 1.05 + i * recRowH;

        // 번호 원형 배지
        recSlide.addShape(pptx.ShapeType.ellipse, {
          x: 0.5,
          y: yBase + (recRowH - 0.12) / 2 - 0.22,
          w: 0.44,
          h: 0.44,
          fill: { color: C.primary },
          line: { color: C.primary },
        });

        recSlide.addText(String(i + 1), {
          x: 0.5,
          y: yBase + (recRowH - 0.12) / 2 - 0.22,
          w: 0.44,
          h: 0.44,
          fontSize: 14,
          fontFace: "Arial",
          color: C.white,
          bold: true,
          align: "center",
          valign: "middle",
        });

        // 추천 내용 배경 박스
        recSlide.addShape(pptx.ShapeType.rect, {
          x: 1.1,
          y: yBase,
          w: 8.4,
          h: recRowH - 0.12,
          fill: { color: C.surface },
          line: { color: C.surfaceAlt, width: 0.5 },
          rectRadius: 0.08,
        });

        // 추천 텍스트
        recSlide.addText(result.recommendations[i], {
          x: 1.35,
          y: yBase,
          w: 7.9,
          h: recRowH - 0.12,
          fontSize: 13,
          fontFace: "Arial",
          color: C.white,
          wrap: true,
          valign: "middle",
          lineSpacingMultiple: 1.4,
        });
      }

      // 5개 초과 시 안내
      if (result.recommendations.length > 5) {
        recSlide.addText(
          "외 " + String(result.recommendations.length - 5) + "개 추천사항이 더 있습니다.",
          {
            x: 0.5,
            y: 5.2,
            w: 9,
            h: 0.3,
            fontSize: 10,
            fontFace: "Arial",
            color: C.subtle,
            align: "center",
          }
        );
      }
    }

    // ─────────────────────────────────────────────────────────────
    // 슬라이드: 출처 목록 (url 필드 포함)
    // ─────────────────────────────────────────────────────────────
    const sourcesWithUrl = result.evidence.filter(function (e) {
      return e.url;
    });

    if (sourcesWithUrl.length > 0) {
      const srcSlide = pptx.addSlide();
      srcSlide.background = { color: C.bg };

      // 상단 인디고 바
      srcSlide.addShape(pptx.ShapeType.rect, {
        x: 0,
        y: 0,
        w: W,
        h: 0.05,
        fill: { color: C.primary },
        line: { color: C.primary },
      });

      srcSlide.addText("출처 목록", {
        x: 0.5,
        y: 0.25,
        w: 5,
        h: 0.55,
        fontSize: 20,
        fontFace: "Arial",
        color: C.white,
        bold: true,
      });

      // 구분선
      srcSlide.addShape(pptx.ShapeType.line, {
        x: 0.5,
        y: 0.95,
        w: 9,
        h: 0,
        line: { color: C.subtle, width: 0.5 },
      });

      // 출처 목록 — 등급 배지 + 출처명 + URL
      const maxSrc = Math.min(sourcesWithUrl.length, 8);
      const srcRowH = 4.1 / maxSrc;

      for (let i = 0; i < maxSrc; i++) {
        const ev = sourcesWithUrl[i];
        const gradeColor = GRADE_COLORS[ev.grade] || C.neutral;
        const yPos = 1.05 + i * srcRowH;

        // 등급 배지
        srcSlide.addShape(pptx.ShapeType.rect, {
          x: 0.5,
          y: yPos + srcRowH / 2 - 0.14,
          w: 0.35,
          h: 0.25,
          fill: { color: gradeColor },
          line: { color: gradeColor },
          rectRadius: 0.04,
        });

        srcSlide.addText(ev.grade, {
          x: 0.5,
          y: yPos + srcRowH / 2 - 0.14,
          w: 0.35,
          h: 0.25,
          fontSize: 8,
          fontFace: "Arial",
          color: "09090b",
          bold: true,
          align: "center",
          valign: "middle",
        });

        // 출처명
        srcSlide.addText(ev.source, {
          x: 1.0,
          y: yPos,
          w: 8.5,
          h: srcRowH * 0.55,
          fontSize: 11,
          fontFace: "Arial",
          color: C.white,
          bold: true,
          valign: "bottom",
        });

        // URL
        srcSlide.addText(ev.url || "", {
          x: 1.0,
          y: yPos + srcRowH * 0.55,
          w: 8.5,
          h: srcRowH * 0.45,
          fontSize: 9,
          fontFace: "Arial",
          color: C.primaryLight,
          valign: "top",
          hyperlink: { url: ev.url || "" },
        });
      }
    }

    // ─────────────────────────────────────────────────────────────
    // 마지막 슬라이드: 마무리
    // ─────────────────────────────────────────────────────────────
    const endSlide = pptx.addSlide();
    endSlide.background = { color: C.bg };

    // 왼쪽 인디고 세로 강조 바
    endSlide.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0,
      w: 0.06,
      h: H,
      fill: { color: C.primary },
      line: { color: C.primary },
    });

    endSlide.addText("RealPT", {
      x: W / 2 - 1.5,
      y: 1.8,
      w: 3,
      h: 0.7,
      fontSize: 24,
      fontFace: "Arial",
      color: C.primary,
      bold: true,
      align: "center",
      charSpacing: 3,
    });

    endSlide.addText("AI 기반 리서치 보고서", {
      x: W / 2 - 2.5,
      y: 2.6,
      w: 5,
      h: 0.45,
      fontSize: 14,
      fontFace: "Arial",
      color: C.muted,
      align: "center",
    });

    endSlide.addShape(pptx.ShapeType.line, {
      x: W / 2 - 1,
      y: 3.2,
      w: 2,
      h: 0,
      line: { color: C.primary, width: 0.5 },
    });

    endSlide.addText("realpt.ai", {
      x: W / 2 - 1.5,
      y: 3.35,
      w: 3,
      h: 0.35,
      fontSize: 11,
      fontFace: "Arial",
      color: C.subtle,
      align: "center",
    });

    // ─────────────────────────────────────────────────────────────
    // 파일명: RealPT_질문앞20자_날짜
    // ─────────────────────────────────────────────────────────────
    const dateStr = new Date(result.createdAt)
      .toISOString()
      .slice(0, 10)
      .replace(/-/g, "");
    const querySlug = result.query.slice(0, 20).replace(/\s/g, "_");
    const fileName = "RealPT_" + querySlug + "_" + dateStr;

    await pptx.writeFile({ fileName });
    setIsGenerating(false);
  };

  return (
    <button
      onClick={handleExport}
      disabled={isGenerating}
      style={{
        background: isGenerating ? "var(--card)" : "var(--primary)",
        color: isGenerating ? "var(--muted)" : "#fff",
        border: "none",
        borderRadius: "10px",
        padding: "0.75rem 1.5rem",
        fontSize: "0.95rem",
        fontWeight: 600,
        cursor: isGenerating ? "default" : "pointer",
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
      }}
    >
      {isGenerating ? "PPT 생성 중..." : "PPT 다운로드"}
    </button>
  );
}
