import { NextRequest, NextResponse } from "next/server";

export interface BookingPayload {
  from: string;
  to: string;
  date: string;
  returnDate: string;
  passengers: string;
  isReturn: boolean;
  name: string;
  phone: string;
  email: string;
  messenger: string;
  comment: string;
}

// Simple in-memory counter — resets on server restart.
// Replace with DB sequence (e.g. Postgres, Redis INCR) for production.
let bookingCounter = 0;

function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${d}.${m}.${y}`;
}



function buildMessage(n: number, b: BookingPayload): string {
  return [
    `📋 *BOOKING #${n}*`,
    ``,
    `🏙 City From: ${b.from}`,
    `🏙 City To: ${b.to}`,
    `📆 Date: ${b.date ? formatDate(b.date) : "—"}`,
    `🔄 Is return: ${b.isReturn ? "Yes" : "No"}`,
    ...(b.isReturn && b.returnDate ? [`📆 Return date: ${formatDate(b.returnDate)}`] : []),
    `👨‍👩‍👧‍👦 Passengers: ${b.passengers}`,
    `🙍‍♂️ Name: ${b.name}`,
    `📞 Phone: ${b.phone}`,
    `📧 Email: ${b.email || "—"}`,
    `💬 Messenger: ${b.messenger || "—"}`,
    `💬 Comment: ${b.comment || "—"}`,
    `______________________`,
  ].join("\n");
}

async function sendTelegram(text: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.warn("[Booking] TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID not set — skipping Telegram send.");
    return;
  }

  const url = `https://api.telegram.org/bot${token}/sendMessage`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: "Markdown",
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Telegram API error ${res.status}: ${body}`);
  }
}

export async function POST(req: NextRequest) {
  let body: BookingPayload;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // Basic validation
  const required: (keyof BookingPayload)[] = ["from", "to", "name", "phone"];
  for (const field of required) {
    if (!body[field]?.toString().trim()) {
      return NextResponse.json({ error: `Field "${field}" is required` }, { status: 422 });
    }
  }

  bookingCounter += 1;
  const bookingNumber = bookingCounter;
  const message = buildMessage(bookingNumber, body);

  try {
    await sendTelegram(message);
  } catch (err) {
    console.error("[Booking] Failed to send Telegram message:", err);
    // Don't fail the request — booking is still recorded
  }

  return NextResponse.json({ ok: true, bookingNumber });
}
