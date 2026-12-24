import { NextResponse } from "next/server";
import { sendAppointmentEmail } from "@/lib/sendAppointmentEmail";
import { submitLead, LEAD_FAILED_MESSAGE } from "@/lib/leads";
import { normalizeIndianPhone, isValidIndianPhone, isValidEmail } from "@/lib/phone";

export const runtime = "nodejs";

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, number, email, city, department, type = "appointment" } = body;

    if (!name?.trim() || !number) {
      return NextResponse.json(
        { success: false, message: "Please fill in your name and phone number." },
        { status: 400 }
      );
    }

    const sanitizedNumber = normalizeIndianPhone(number);
    if (!isValidIndianPhone(sanitizedNumber)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid 10-digit Indian mobile number." },
        { status: 400 }
      );
    }

    if (email && email.trim() && !isValidEmail(email)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Record lead in verified store & DB
    const { ok, lead } = await submitLead({
      type,
      name: name.trim(),
      phone: sanitizedNumber,
      email: email?.trim() || "",
      city: city?.trim() || "",
      department: department || "General ENT",
    }, () => sendAppointmentEmail({
      name: name.trim(),
      number: sanitizedNumber,
      email: email?.trim() || "",
      city: city?.trim() || "",
      department,
    }));

    if (!ok) {
      return NextResponse.json({ success: false, message: LEAD_FAILED_MESSAGE }, { status: 500 });
    }

    return NextResponse.json({ success: true, lead }, { status: 200 });
  } catch (error) {
    console.error("Backend Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Something went wrong",
        code: error.code || "",
      },
      { status: 500 }
    );
  }
}
