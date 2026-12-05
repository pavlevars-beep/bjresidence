import { NextResponse } from "next/server";
import { formatExpoVolunteerInquiry, sendTelegramMessage } from "@/lib/telegram";

const MAX_FIELD = 500;

/** Lead endpoint for the /expo-2027 volunteer landing page — notifies the owner on Telegram. */
export async function POST(request: Request) {
  const raw = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!raw) return NextResponse.json({ ok: false, error: "invalid_body" }, { status: 400 });

  const field = (key: string) => (typeof raw[key] === "string" ? (raw[key] as string).trim().slice(0, MAX_FIELD) : "");
  const payload = {
    name: field("name"),
    email: field("email"),
    phone: field("phone"),
    country: field("country"),
    arrivalDate: field("arrivalDate"),
    departureDate: field("departureDate"),
    volunteerStatus: field("volunteerStatus"),
    note: field("note"),
    locale: field("locale"),
  };

  if (!payload.name || !payload.email || !payload.arrivalDate) {
    return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 400 });
  }

  await sendTelegramMessage(formatExpoVolunteerInquiry(payload)).catch((err) => {
    // eslint-disable-next-line no-console
    console.error("[expo-volunteer-inquiry] telegram notify failed:", err);
  });

  return NextResponse.json({ ok: true });
}
