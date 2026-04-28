import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/data/schema";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }
    // TODO: Replace with real email service (Resend, SendGrid, etc.)
    console.log("Contact form submission:", parsed.data);
    return NextResponse.json({ success: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
