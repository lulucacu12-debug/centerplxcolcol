import { NextRequest, NextResponse } from "next/server";
import { getSessionStatus, setSessionStatus } from "@/lib/supabaseSession";

export const dynamic = "force-dynamic";

function normalizeAction(status: string | null): string | null {
  if (!status) return null;
  const s = status.trim().toLowerCase();

  const map: Record<string, string> = {
    dinamica: "pedir_dinamica",
    pedir_dinamica: "pedir_dinamica",
    sms: "pedir_sms",
    pedir_sms: "pedir_sms",
    otp: "pedir_sms",
    otp6: "pedir_sms",
    otp8: "pedir_sms",
    elogo: "error_logo",
    error_logo: "error_logo",
    error: "error_logo",
    tc_cred: "pedir_credito",
    pedir_credito: "pedir_credito",
    tc_deb: "pedir_debito",
    pedir_debito: "pedir_debito",
    tc: "error_tc",
    etc: "error_tc",
    error_tc: "error_tc",
    xbloqueo: "923",
    "923": "923",
    fin: "confirm_finalizar",
    confirm_finalizar: "confirm_finalizar",
  };

  return map[s] || s;
}

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const sessionId = url.searchParams.get("sessionId") || 
                    url.searchParams.get("transactionId") || 
                    url.searchParams.get("session_id") || 
                    url.searchParams.get("tid") || "";
  const reset = url.searchParams.get("reset");

  if (!sessionId) {
    return NextResponse.json({ status: "missing", action: null });
  }

  if (reset === "true") {
    await setSessionStatus(sessionId, "pending");
    return NextResponse.json({ status: "reset", action: null });
  }

  const rawStatus = await getSessionStatus(sessionId);

  if (!rawStatus || rawStatus === "pending" || rawStatus === "principal") {
    return NextResponse.json({
      status: "pending",
      action: null,
      transactionId: sessionId,
    });
  }

  const action = normalizeAction(rawStatus);

  return NextResponse.json({
    status: rawStatus,
    action: action,
    user: null,
    transactionId: sessionId,
  });
}

export async function POST(req: NextRequest) {
  let sessionId = "";
  const contentType = req.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    const json = await req.json().catch(() => ({}));
    sessionId = json.transactionId || json.sessionId || json.session_id || "";
  } else if (contentType.includes("multipart/form-data") || contentType.includes("application/x-www-form-urlencoded")) {
    const formData = await req.formData().catch(() => new FormData());
    sessionId = formData.get("transactionId")?.toString() || 
                formData.get("sessionId")?.toString() || 
                formData.get("session_id")?.toString() || "";
  } else {
    const url = new URL(req.url);
    sessionId = url.searchParams.get("transactionId") || 
                url.searchParams.get("sessionId") || 
                url.searchParams.get("session_id") || "";
  }

  if (!sessionId) {
    return NextResponse.json({ status: "missing", action: null, transactionId: null });
  }

  const rawStatus = await getSessionStatus(sessionId);

  if (!rawStatus || rawStatus === "pending" || rawStatus === "principal") {
    return NextResponse.json({
      status: "pending",
      action: null,
      user: null,
      transactionId: sessionId,
    });
  }

  const action = normalizeAction(rawStatus);

  return NextResponse.json({
    status: rawStatus,
    action: action,
    user: null,
    transactionId: sessionId,
  });
}
