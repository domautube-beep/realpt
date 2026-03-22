// 비밀번호 인증 API
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { password } = await request.json();
  const correct = process.env.SITE_PASSWORD || "realpt2026";

  if (password === correct) {
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "wrong" }, { status: 401 });
}
