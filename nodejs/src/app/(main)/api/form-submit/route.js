import { NextResponse } from "next/server";
import { sendAppointmentEmail } from "@/lib/sendAppointmentEmail";
import { recordLead } from "@/lib/leads";
import { normalizeIndianPhone, isValidIndianPhone, isValidEmail } from "@/lib/phone";

export const runtime = "nodejs";

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, number, email, city, department, type = "appointment" } = body;

    if (!name?.trim() || !number || !city?.trim()) {
      return NextResponse.json(
        { success: false, message: "Please fill in your name, phone number, and city." },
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
    const recorded = await recordLead({
      type,
      name: name.trim(),
      phone: sanitizedNumber,
      email: email?.trim() || "",
      city: city.trim(),
      department: department || "General ENT",
    });

    try {
      await sendAppointmentEmail({
        name: name.trim(),
        number: sanitizedNumber,
        email: email?.trim() || "",
        city: city.trim(),
        department,
      });
    } catch (emailError) {
      console.warn("Appointment email notification:", emailError.message);
    }

    return NextResponse.json({ success: true, lead: recorded }, { status: 200 });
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
