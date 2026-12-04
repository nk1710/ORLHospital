import { NextResponse } from "next/server";
import { recordLead } from "@/lib/leads";
import { sendEmail } from "@/lib/sendEmail";
import { buildEmailTemplate } from "@/lib/template/baseTemplate";
import { normalizeIndianPhone, isValidIndianPhone } from "@/lib/phone";

export const runtime = "nodejs";

export async function POST(req) {
  try {
    const data = await req.json();
    const rawPhone = data.phone || data.number || "";
    const sanitizedPhone = normalizeIndianPhone(rawPhone);

    if (!data.name?.trim() || !isValidIndianPhone(sanitizedPhone)) {
      return NextResponse.json(
        { success: false, message: "Please enter your name and a valid 10-digit mobile number." },
        { status: 400 }
      );
    }

    const leadPayload = {
      type: "contact",
      name: data.name.trim(),
      phone: sanitizedPhone,
      email: data.email?.trim() || "",
      city: data.city?.trim() || data.location?.trim() || "South Delhi",
      department: data.department || "General ENT",
      message: data.message?.trim() || "Contact Form Inquiry",
    };

    const recorded = await recordLead(leadPayload);

    try {
      const html = buildEmailTemplate({
        title: "New Contact Inquiry",
        subtitle: "Website Contact Form",
        fields: [
          { label: "Name", value: leadPayload.name },
          { label: "Phone", value: leadPayload.phone, isPhone: true },
          { label: "Email", value: leadPayload.email },
          { label: "City", value: leadPayload.city },
          { label: "Department", value: leadPayload.department },
          { label: "Message", value: leadPayload.message },
        ],
      });
      await sendEmail({
        subject: `New Website Inquiry - ${leadPayload.name}`,
        html,
      });
    } catch (emailErr) {
      console.warn("Contact email notification:", emailErr.message);
    }

    return NextResponse.json({ success: true, lead: recorded });
  } catch (err) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}
