import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import { db, ensureDbTables } from "@/lib/db";

export type SubmissionType = "contact" | "packages" | "careers" | "referral";
export type SubmissionStatus = "new" | "contacted" | "closed";

export interface SubmissionRecord {
  id: string;
  type: SubmissionType;
  source: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  details: string;
  meta: Record<string, string>;
  status: SubmissionStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSubmissionInput {
  type: SubmissionType;
  source: string;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  details?: string;
  meta?: Record<string, string>;
}

const FALLBACK_FILE = path.join(
  process.env.VERCEL ? "/tmp" : path.join(process.cwd(), ".next"),
  "cynlex-submissions.json"
);

function parseMeta(raw: string | null | undefined): Record<string, string> {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function mapPrismaRecord(row: {
  id: string;
  type: string;
  source: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  details: string;
  meta: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}): SubmissionRecord {
  return {
    id: row.id,
    type: (row.type as SubmissionType) || "contact",
    source: row.source,
    name: row.name,
    email: row.email,
    phone: row.phone,
    subject: row.subject,
    details: row.details,
    meta: parseMeta(row.meta),
    status: (row.status as SubmissionStatus) || "new",
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

async function readFallback(): Promise<SubmissionRecord[]> {
  try {
    const content = await fs.readFile(FALLBACK_FILE, "utf-8");
    const parsed = JSON.parse(content);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeFallback(items: SubmissionRecord[]): Promise<void> {
  try {
    await fs.mkdir(path.dirname(FALLBACK_FILE), { recursive: true });
    await fs.writeFile(FALLBACK_FILE, JSON.stringify(items, null, 2), "utf-8");
  } catch (err) {
    console.error("[Submissions Fallback] Failed to write:", err);
  }
}

export async function createSubmission(input: CreateSubmissionInput): Promise<SubmissionRecord> {
  const now = new Date().toISOString();
  const cleanMeta = input.meta ?? {};

  try {
    await ensureDbTables();
    const created = await db.submission.create({
      data: {
        type: input.type,
        source: input.source,
        name: input.name,
        email: input.email,
        phone: input.phone ?? "",
        subject: input.subject ?? "",
        details: input.details ?? "",
        meta: JSON.stringify(cleanMeta),
        status: "new",
      },
    });
    return mapPrismaRecord(created);
  } catch (err) {
    console.warn("[Submissions] Prisma write failed, using fallback store:", err);
    const record: SubmissionRecord = {
      id: crypto.randomUUID(),
      type: input.type,
      source: input.source,
      name: input.name,
      email: input.email,
      phone: input.phone ?? "",
      subject: input.subject ?? "",
      details: input.details ?? "",
      meta: cleanMeta,
      status: "new",
      createdAt: now,
      updatedAt: now,
    };
    const items = await readFallback();
    items.unshift(record);
    await writeFallback(items);
    return record;
  }
}

export async function listSubmissions(): Promise<SubmissionRecord[]> {
  try {
    await ensureDbTables();
    const rows = await db.submission.findMany({
      orderBy: { createdAt: "desc" },
    });
    const fallback = await readFallback();
    const mapped = rows.map(mapPrismaRecord);
    if (fallback.length === 0) return mapped;
    const seen = new Set(mapped.map((r) => r.id));
    return [...mapped, ...fallback.filter((f) => !seen.has(f.id))].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  } catch (err) {
    console.warn("[Submissions] Prisma read failed, using fallback store:", err);
    return readFallback();
  }
}

export async function updateSubmissionStatus(
  id: string,
  status: SubmissionStatus
): Promise<SubmissionRecord | null> {
  try {
    const updated = await db.submission.update({
      where: { id },
      data: { status },
    });
    return mapPrismaRecord(updated);
  } catch {
    const items = await readFallback();
    const idx = items.findIndex((i) => i.id === id);
    if (idx === -1) return null;
    items[idx] = { ...items[idx], status, updatedAt: new Date().toISOString() };
    await writeFallback(items);
    return items[idx];
  }
}

export async function deleteSubmission(id: string): Promise<boolean> {
  try {
    await db.submission.delete({ where: { id } });
    return true;
  } catch {
    const items = await readFallback();
    const next = items.filter((i) => i.id !== id);
    if (next.length === items.length) return false;
    await writeFallback(next);
    return true;
  }
}

export async function getSubmissionById(id: string): Promise<SubmissionRecord | null> {
  try {
    const row = await db.submission.findUnique({ where: { id } });
    if (row) return mapPrismaRecord(row);
  } catch {
    // fallback below
  }
  const items = await readFallback();
  return items.find((i) => i.id === id) ?? null;
}
