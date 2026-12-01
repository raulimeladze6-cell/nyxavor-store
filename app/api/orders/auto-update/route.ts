import { NextResponse } from "next/server";

// ავტომატური "გაგზავნილია"/"დასრულებულია" სტატუსები გამორთულია.
// სტატუსი რეალურ გაგზავნას უნდა ასახავდეს (მომავალში CJ-ის webhook-იდან),
// და არა დროის გასვლას.
export async function GET() {
  return NextResponse.json(
    { success: false, message: "Disabled" },
    { status: 410 },
  );
}
