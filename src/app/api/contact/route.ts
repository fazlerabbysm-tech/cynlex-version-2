import { NextRequest, NextResponse } from "next/server";
import { createSubmission, SubmissionType } from "@/lib/submissions";
import { buildAdminEmailHtml, sendClientConfirmationEmail, sendCynlexEmail } from "@/lib/email";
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

    const htmlContent = buildAdminEmailHtml({
      badge: isPackage ? "Package Quote" : "Contact Inquiry",
      title: badgeLabel,
      fields: [
        { label: "Name", value: cleanName, highlight: true },
        { label: "Email", value: cleanEmail, href: `mailto:${cleanEmail}` },
        ...(cleanPhone
          ? [{ label: "Phone", value: cleanPhone, href: `tel:${cleanPhone}` }]
          : []),
        {
          label: isPackage ? "Package" : "Service",
          value: cleanService,
          highlight: true,
        },
      ],
      detailsLabel: "Project / Inquiry Details",
      detailsText: cleanDetails,
      replyEmail: cleanEmail,
      replyName: cleanName,
      source: resolvedSource,
      recordId: record.id,
    });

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
