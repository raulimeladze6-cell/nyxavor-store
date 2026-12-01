import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

// რომელი მოქმედება რომელი სტატუსიდან რომელზე გადადის
const ACTIONS = {
  cancel: { from: ["pending"], to: "cancelled" },
  confirm_delivery: { from: ["shipped"], to: "completed" },
} as const;

export async function POST(req: Request) {
  if (!supabaseUrl || !serviceKey) {
    return NextResponse.json(
      { error: "server_not_configured" },
      { status: 500 },
    );
  }

  const authHeader = req.headers.get("authorization") || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
  if (!token) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  let body: { orderId?: unknown; action?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const orderId = typeof body.orderId === "string" ? body.orderId : "";
  const action = body.action;
  if (!orderId || (action !== "cancel" && action !== "confirm_delivery")) {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }
  const rule = ACTIONS[action];

  const supabase = createClient(supabaseUrl, serviceKey);

  // მომხმარებლის ვინაობა მოწმდება ტოკენით, არა კლიენტის მონაცემებით
  const { data: userData, error: userError } =
    await supabase.auth.getUser(token);
  if (userError || !userData.user) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  // იცვლება მხოლოდ მომხმარებლის საკუთარი შეკვეთა და მხოლოდ დასაშვებ სტატუსში
  const { data, error } = await supabase
    .from("orders")
    .update({ status: rule.to })
    .eq("id", orderId)
    .eq("user_id", userData.user.id)
    .in("status", [...rule.from])
    .select("id, status");

  if (error) {
    return NextResponse.json({ error: "db_error" }, { status: 500 });
  }
  if (!data || data.length === 0) {
    return NextResponse.json({ error: "not_allowed" }, { status: 409 });
  }

  return NextResponse.json({ ok: true, status: rule.to });
}
