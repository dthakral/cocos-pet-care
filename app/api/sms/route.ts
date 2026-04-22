import { NextRequest, NextResponse } from "next/server";
import { twilioClient, TWILIO_PHONE_NUMBER } from "@/lib/twilio";

export async function POST(req: NextRequest) {
  const { to, message } = await req.json();

  if (!to || !message) {
    return NextResponse.json(
      { error: "Missing required fields: to, message" },
      { status: 400 }
    );
  }

  const result = await twilioClient.messages.create({
    body: message,
    from: TWILIO_PHONE_NUMBER,
    to,
  });

  return NextResponse.json({ sid: result.sid, status: result.status });
}
