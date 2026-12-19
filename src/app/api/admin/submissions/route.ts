import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { checkDbHealth } from "@/lib/db";
import {
  deleteSubmission,
  listSubmissions,
  SubmissionStatus,
  updateSubmissionStatus,
} from "@/lib/submissions";

const VALID_STATUSES: SubmissionStatus[] = ["new", "contacted", "closed"];

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [raw, dbHealth] = await Promise.all([listSubmissions(), checkDbHealth()]);
  const submissions = raw.map((item) => {
    if (!item.meta?.cvData) return item;
    const { cvData: _omit, ...restMeta } = item.meta;
    void _omit;
    return {
      ...item,
      meta: {
        ...restMeta,
        hasCv: "true",
      },
    };
  });
  return NextResponse.json({ submissions, dbHealth });
}

export async function PATCH(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id, status } = await req.json();
    if (!id || !VALID_STATUSES.includes(status)) {
      return NextResponse.json({ error: "Invalid id or status" }, { status: 400 });
    }
    const updated = await updateSubmissionStatus(id, status);
    if (!updated) {
      return NextResponse.json({ error: "Submission not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, submission: updated });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing submission id" }, { status: 400 });
  }

  const deleted = await deleteSubmission(id);
  if (!deleted) {
    return NextResponse.json({ error: "Submission not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
