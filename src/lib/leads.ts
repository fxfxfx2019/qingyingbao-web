import { promises as fs } from "fs";
import path from "path";

export type LeadStatus = "new" | "contacted" | "closed";

export type Lead = {
  id: string;
  createdAt: string;
  contactName: string;
  phone: string;
  hotelName: string;
  address: string;
  version: string;
  needOps: boolean;
  hardware: string[];
  bizType: string;
  scale: string;
  interestProducts: string[];
  message: string;
  status: LeadStatus;
};

/** Vercel 等 serverless 可写目录只有 /tmp */
const DATA_DIR = process.env.VERCEL
  ? path.join("/tmp", "qingyingbao-data")
  : path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "leads.json");

async function ensureStore() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, "[]", "utf8");
  }
}

export async function listLeads(): Promise<Lead[]> {
  await ensureStore();
  const raw = await fs.readFile(DATA_FILE, "utf8");
  const leads = JSON.parse(raw) as Lead[];
  return leads.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function createLead(
  input: Omit<Lead, "id" | "createdAt" | "status">
): Promise<Lead> {
  await ensureStore();
  const leads = await listLeads();
  const lead: Lead = {
    ...input,
    id: `L${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
    status: "new",
  };
  leads.unshift(lead);
  await fs.writeFile(DATA_FILE, JSON.stringify(leads, null, 2), "utf8");
  return lead;
}

export async function updateLeadStatus(
  id: string,
  status: LeadStatus
): Promise<Lead | null> {
  const leads = await listLeads();
  const idx = leads.findIndex((l) => l.id === id);
  if (idx < 0) return null;
  leads[idx] = { ...leads[idx], status };
  await fs.writeFile(DATA_FILE, JSON.stringify(leads, null, 2), "utf8");
  return leads[idx];
}
