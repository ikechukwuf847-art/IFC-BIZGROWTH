import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.redirect(
    "https://github.com/ikechukwuf847-art/ifc-bizgrowth-releases/releases/latest/download/IFC-BIZGROWTH.apk",
    302
  );
}
