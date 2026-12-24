import { NextResponse } from "next/server";
import { sendEmail } from "@/lib/sendEmail";
import { buildEmailTemplate } from "@/lib/template/baseTemplate";
import { submitLead, LEAD_FAILED_MESSAGE } from "@/lib/leads";
import { normalizeIndianPhone, isValidIndianPhone } from "@/lib/phone";

export const runtime = "nodejs";

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, phone, concern, pageUrl } = body;

    if (!name || !name.trim()) {
      return NextResponse.json(
        { success: false, message: "Please enter your name." },
        { status: 400 }
      );
    }

    if (!phone) {
      return NextResponse.json(
        { success: false, message: "Please enter your phone number." },
        { status: 400 }
      );
    }

    const sanitizedNumber = normalizeIndianPhone(phone);
    if (!isValidIndianPhone(sanitizedNumber)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid 10-digit Indian mobile number." },
        { status: 400 }
      );
    }

    const patientConcern = concern?.trim() || "General ENT / Surgery Consultation";
    const sourcePage = pageUrl || "https://www.drdhirendrasinghkushwah.com";
    const timestampStr = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) + " IST";

    // Save the lead, then email the clinic
    const { ok, lead } = await submitLead({
      type: "urgent_callback",
      name: name.trim(),
      phone: sanitizedNumber,
      city: "",
      department: patientConcern,
      message: `Website callback request. Concern: ${patientConcern} | Source: ${sourcePage}`,
    }, async () => {
      const emailHtml = buildEmailTemplate({
        title: "🚨 URGENT SURGICAL / CALLBACK LEAD (Website)",
        subtitle: "Dr. (Prof.) Dhirendra Singh Kushwah - Patient Lead Desk",
        fields: [
          { label: "Patient Name", value: name.trim() },
          { label: "Phone Number", value: sanitizedNumber, isPhone: true },
          { label: "Selected Concern", value: patientConcern },
          { label: "Page Where Lead Filled", value: sourcePage },
          { 
            label: "Direct WhatsApp", 
            value: `<a href="https://wa.me/91${sanitizedNumber}?text=Hello%20${encodeURIComponent(name.trim())},%20we%20received%20your%20callback%20request%20from%20Dr.%20Dhirendra%20Singh%20Kushwah's%20hospital." style="color:#16a34a;font-weight:bold;">Chat on WhatsApp &rarr;</a>` 
          },
          { label: "Submission Time", value: timestampStr },
        ],
      });

      await sendEmail({
        subject: `🚨 [URGENT LEAD] ${name.trim()} - ${sanitizedNumber} (${patientConcern})`,
        html: emailHtml,
      });
    });

    if (!ok) {
      return NextResponse.json({ success: false, message: LEAD_FAILED_MESSAGE }, { status: 500 });
    }

    return NextResponse.json(
      { 
        success: true, 
        message: "Callback request received. Our team will contact you within 10-15 minutes.",
        lead 
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Quick callback API error:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed to submit request" },
      { status: 500 }
    );
  }
}
