import { NextRequest, NextResponse } from "next/server";
import { createSubmission, SubmissionType } from "@/lib/submissions";
import { escapeHtml, sendClientConfirmationEmail, sendCynlexEmail } from "@/lib/email";
import { verifyTurnstileToken } from "@/lib/turnstile";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      name,
      email,
      phone,
      service,
      details,
      source,
      type,
      website,
      mathAnswer,
      mathExpected,
      turnstileToken,
    } = body;

    if (
      mathExpected === undefined ||
      mathAnswer === undefined ||
      Number(mathAnswer) !== Number(mathExpected)
    ) {
      return NextResponse.json(
        { success: false, error: "Incorrect verification answer. Please try again." },
        { status: 400 }
      );
    }

    const turnstileCheck = await verifyTurnstileToken(turnstileToken);
    if (!turnstileCheck.valid) {
      return NextResponse.json(
        { success: false, error: turnstileCheck.error },
        { status: 400 }
      );
    }

    if (!name?.trim() || !email?.trim() || !phone?.trim() || !details?.trim()) {
      return NextResponse.json(
        { success: false, error: "Please fill in all required fields including phone number." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanPhone = (phone || "").trim();
    const cleanService = (service || "General Inquiry").trim();
    const cleanDetails = details.trim();
    const cleanWebsite = (website || "").trim();

    const resolvedSource =
      typeof source === "string" && source.trim()
        ? source.trim()
        : cleanService.toLowerCase().includes("package")
        ? "packages-page"
        : "contact-page";

    const resolvedType: SubmissionType =
      type === "packages" || resolvedSource === "packages-page" ? "packages" : "contact";

    const record = await createSubmission({
      type: resolvedType,
      source: resolvedSource,
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      subject: cleanService,
      details: cleanDetails,
      meta: cleanWebsite ? { website: cleanWebsite } : {},
    });

    const isPackage = resolvedType === "packages";
    const badgeLabel = isPackage ? "New Package Inquiry" : "New Contact Inquiry";

    const htmlContent = `
      <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #04010A; color: #ffffff; padding: 32px; border-radius: 12px; border: 1px solid #3c1e66;">
        <div style="border-bottom: 2px solid #CA7AFF; padding-bottom: 16px; margin-bottom: 24px;">
          <h1 style="margin: 0; font-size: 22px; color: #ffffff; letter-spacing: -0.02em;">
            Cynlex<span style="color: #CA7AFF;"> Digital</span> — ${badgeLabel}
          </h1>
        </div>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 10px 0; color: #a78bfa; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; width: 130px;">Name</td>
            <td style="padding: 10px 0; color: #ffffff; font-size: 15px;">${escapeHtml(cleanName)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #a78bfa; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Email</td>
            <td style="padding: 10px 0; color: #ffffff; font-size: 15px;"><a href="mailto:${escapeHtml(cleanEmail)}" style="color: #CA7AFF;">${escapeHtml(cleanEmail)}</a></td>
          </tr>
          ${cleanPhone ? `
          <tr>
            <td style="padding: 10px 0; color: #a78bfa; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Phone</td>
            <td style="padding: 10px 0; color: #ffffff; font-size: 15px;">${escapeHtml(cleanPhone)}</td>
          </tr>` : ""}
          <tr>
            <td style="padding: 10px 0; color: #a78bfa; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">${isPackage ? "Package" : "Service"}</td>
            <td style="padding: 10px 0; color: #CA7AFF; font-size: 15px; font-weight: 600;">${escapeHtml(cleanService)}</td>
          </tr>
        </table>
        <div style="margin-top: 20px; padding: 16px; background: #0D031E; border-radius: 8px; border-left: 3px solid #CA7AFF;">
          <p style="margin: 0 0 8px 0; color: #a78bfa; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Details</p>
          <p style="margin: 0; color: #e5e5e5; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(cleanDetails)}</p>
        </div>
        <p style="margin-top: 24px; font-size: 11px; color: #71717a;">
          Source: ${escapeHtml(resolvedSource)} &middot; ID: ${escapeHtml(record.id)}
        </p>
      </div>
    `;

    const textContent = `${badgeLabel} from ${cleanName} (${cleanEmail})\nPhone: ${cleanPhone || "Not provided"}\nService/Package: ${cleanService}\nSource: ${resolvedSource}\n\nDetails:\n${cleanDetails}`;

    const [teamEmail, clientEmail] = await Promise.all([
      sendCynlexEmail({
        subject: `[Cynlex ${isPackage ? "Package" : "Inquiry"}] ${cleanService} — ${cleanName}`,
        replyTo: { email: cleanEmail, name: cleanName },
        htmlContent,
        textContent,
      }),
      sendClientConfirmationEmail({
        toEmail: cleanEmail,
        toName: cleanName,
        type: resolvedType,
        subjectLabel: cleanService,
      }),
    ]);

    if (!teamEmail.sent || !clientEmail.sent) {
      console.error("[Contact Email Delivery]", { teamEmail, clientEmail });
    }

    return NextResponse.json({
      success: true,
      id: record.id,
      emailDelivery: { team: teamEmail, client: clientEmail },
    });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { success: false, error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
