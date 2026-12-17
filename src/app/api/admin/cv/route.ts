import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSubmissionById } from "@/lib/submissions";

export async function GET(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing submission id" }, { status: 400 });
  }

  const submission = await getSubmissionById(id);
  const cvData = submission?.meta?.cvData;
  if (!submission || !cvData) {
    return NextResponse.json({ error: "CV not found" }, { status: 404 });
  }

  const fileName = submission.meta.cvFileName || "resume.pdf";
  const mimeType = submission.meta.cvMimeType || "application/pdf";
  const download = req.nextUrl.searchParams.get("download") === "1";

  const base64Part = cvData.includes(",") ? cvData.split(",")[1] : cvData;
  const buffer = Buffer.from(base64Part, "base64");

  return new NextResponse(buffer, {
    status: 200,
    headers: {
      "Content-Type": mimeType,
      "Content-Disposition": `${download ? "attachment" : "inline"}; filename="${fileName.replace(/"/g, "")}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
