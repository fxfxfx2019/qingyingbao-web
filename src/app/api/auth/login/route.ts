import { NextResponse } from "next/server";
import { adminPassword, setAdminSession } from "@/lib/auth";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const password = String(body.password || "");
  if (password !== adminPassword()) {
    return NextResponse.json({ error: "密码错误" }, { status: 401 });
  }
  await setAdminSession();
  return NextResponse.json({ ok: true });
}
