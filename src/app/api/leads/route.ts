import { NextResponse } from "next/server";
import { z } from "zod";
import { createLead, listLeads } from "@/lib/leads";
import { isAdminAuthenticated } from "@/lib/auth";

const leadSchema = z.object({
  contactName: z.string().trim().min(1, "请填写联系人").max(50),
  phone: z
    .string()
    .trim()
    .regex(/^1\d{10}$/, "请填写有效的11位手机号"),
  hotelName: z.string().trim().min(1, "请填写酒店/门店名称").max(100),
  address: z.string().trim().min(1, "请填写地址").max(200),
  version: z.string().trim().min(1),
  needOps: z.boolean(),
  hardware: z.array(z.string()).default([]),
  bizType: z.string().trim().min(1),
  scale: z.string().trim().min(1),
  interestProducts: z.array(z.string()).default([]),
  message: z.string().trim().max(1000).default(""),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = leadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "提交信息不完整" },
        { status: 400 }
      );
    }
    const lead = await createLead(parsed.data);
    return NextResponse.json({
      ok: true,
      id: lead.id,
      message: "提交成功，顾问将尽快与您联系",
    });
  } catch {
    return NextResponse.json({ error: "服务器繁忙，请稍后再试" }, { status: 500 });
  }
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }
  const leads = await listLeads();
  return NextResponse.json({ leads });
}
