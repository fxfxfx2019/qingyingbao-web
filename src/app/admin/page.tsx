import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { listLeads } from "@/lib/leads";
import { AdminDashboard } from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }
  const leads = await listLeads();
  return <AdminDashboard initialLeads={leads} />;
}
