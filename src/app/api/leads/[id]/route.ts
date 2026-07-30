import { NextResponse } from "next/server";
import { z } from "zod";
import { updateLeadStatus } from "@/lib/leads";
import { isAdminAuthenticated } from "@/lib/auth";

const schema = z.object({
  status: z.enum(["new", "contacted", "closed"]),
});

export async function PATCH(
  req: Request,
  ctx: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }
  const { id } = await ctx.params;
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "状态无效" }, { status: 400 });
  }
  const lead = await updateLeadStatus(id, parsed.data.status);
  if (!lead) {
    return NextResponse.json({ error: "线索不存在" }, { status: 404 });
  }
  return NextResponse.json({ lead });
}
