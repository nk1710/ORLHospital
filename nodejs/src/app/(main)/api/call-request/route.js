import { NextResponse } from "next/server";
import { sendEmail } from "@/lib/sendEmail";
import { buildEmailTemplate } from "@/lib/template/baseTemplate";
import { submitLead, LEAD_FAILED_MESSAGE } from "@/lib/leads";
import { normalizeIndianPhone, isValidIndianPhone } from "@/lib/phone";

export const runtime = "nodejs";

async function sendCallRequestEmail(data) {
  const html = buildEmailTemplate({
    title: "New Callback Request",
    subtitle: "ENT Specialist Callback Form",
    fields: [
      { label: "Name", value: data.name },
      { label: "Phone", value: data.phone, isPhone: true },
      { label: "City", value: data.city },
      { label: "Department", value: data.department },
      { label: "Message", value: data.message },
    ],
  });

  await sendEmail({
    subject: "New CallBack Request - Dr. (Prof.) Dhirendra Singh Kushwah",
    html,
  });
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, phone, city, department, message } = body;

    if (!name?.trim() || !phone) {
      return NextResponse.json(
        { success: false, message: "Please fill in your name and phone number." },
        { status: 400 }
      );
    }

    const sanitizedPhone = normalizeIndianPhone(phone);
    if (!isValidIndianPhone(sanitizedPhone)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid 10-digit Indian mobile number." },
        { status: 400 }
      );
    }

    const { ok, lead } = await submitLead({
      type: "callback",
      name: name.trim(),
      phone: sanitizedPhone,
      city: city?.trim() || "",
      department: department || "General ENT",
      message: message || "Urgent Callback Requested",
    }, sendCallRequestEmail);

    if (!ok) {
      return NextResponse.json({ success: false, message: LEAD_FAILED_MESSAGE }, { status: 500 });
    }

    return NextResponse.json({ success: true, lead }, { status: 200 });
  } catch (error) {
    console.error("API ERROR:", error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
