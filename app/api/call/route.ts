import { NextRequest, NextResponse } from "next/server";
import { twilioClient, TWILIO_PHONE_NUMBER } from "@/lib/twilio";

export async function POST(req: NextRequest) {
  const { to, message } = await req.json();

  if (!to) {
    return NextResponse.json(
      { error: "Missing required field: to" },
      { status: 400 }
    );
  }

  const twiml = `<Response><Say>${message ?? "Hello from Coco's Pet Care! Please hold while we connect you."}</Say></Response>`;

  const call = await twilioClient.calls.create({
    twiml,
    from: TWILIO_PHONE_NUMBER,
    to,
  });

  return NextResponse.json({ sid: call.sid, status: call.status });
}
