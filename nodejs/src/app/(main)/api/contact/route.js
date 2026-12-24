import { NextResponse } from "next/server";
import { submitLead, LEAD_FAILED_MESSAGE } from "@/lib/leads";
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
      city: data.city?.trim() || data.location?.trim() || "",
      department: data.department || "General ENT",
      message: data.message?.trim() || "Contact Form Inquiry",
    };

    const { ok, lead } = await submitLead(leadPayload, async () => {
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
    });

    if (!ok) {
      return NextResponse.json({ success: false, message: LEAD_FAILED_MESSAGE }, { status: 500 });
    }

    return NextResponse.json({ success: true, lead });
  } catch (err) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}
