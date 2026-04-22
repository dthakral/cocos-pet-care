import { NextRequest, NextResponse } from "next/server";
import sgMail from "@sendgrid/mail";

if (!process.env.SENDGRID_API_KEY) throw new Error("Missing SENDGRID_API_KEY");
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export async function POST(req: NextRequest) {
  const { to, subject, text, html } = await req.json();

  if (!to || !subject || (!text && !html)) {
    return NextResponse.json(
      { error: "Missing required fields: to, subject, and text or html" },
      { status: 400 }
    );
  }

  await sgMail.send({
    to,
    from: process.env.SENDGRID_FROM_EMAIL!,
    subject,
    text,
    html,
  });

  return NextResponse.json({ success: true });
}
