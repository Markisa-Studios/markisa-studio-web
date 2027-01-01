import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = contactSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { success: false, errors: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = result.data;

    // Email delivery would be configured via environment variables.
    // For now, log the submission (replace with actual provider in production).
    console.log("Contact form submission:", {
      name: data.name,
      email: data.email,
      company: data.company,
      projectType: data.projectType,
      budget: data.budget,
      description: data.description,
      timeline: data.timeline,
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { success: false, errors: { form: ["An unexpected error occurred."] } },
      { status: 500 }
    );
  }
}
