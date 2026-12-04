"use client"

import { useState } from "react";
import { normalizeIndianPhone, isValidIndianPhone } from "@/lib/phone";
import { GTMEvents } from "@/lib/gtm";

export default function ChatForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    department: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", text: "" });

  const handleChange = (e) => {
    if (status.text) setStatus({ type: "", text: "" });
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", text: "" });

    const trimmedName = form.name.trim();
    const trimmedCity = form.city.trim();
    const sanitizedPhone = normalizeIndianPhone(form.phone);

    if (!trimmedName || !trimmedCity || !form.phone.trim()) {
      setStatus({ type: "error", text: "Please fill in your name, phone number, and city." });
      return;
    }

    if (!isValidIndianPhone(sanitizedPhone)) {
      setStatus({ type: "error", text: "Please enter a valid 10-digit Indian mobile number." });
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/call-request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          name: trimmedName,
          city: trimmedCity,
          phone: sanitizedPhone,
        }),
      });

      const data = await res.json();

      if (data.success) {
        GTMEvents.formSubmit(trimmedCity, "chat_callback", form.department || "General ENT");
        setStatus({ type: "success", text: "Thank you! Our team will contact you shortly." });
        setForm({
          name: "",
          phone: "",
          city: "",
          department: "",
          message: "",
        });
      } else {
        setStatus({ type: "error", text: data.message || "Failed to submit request." });
        GTMEvents.formError(trimmedCity, data.message || "chat_callback_error");
      }
    } catch (err) {
      setStatus({ type: "error", text: "Network error. Please call +91-9311449825 directly." });
      GTMEvents.formError(trimmedCity || "chat", "network_error");
    } finally {
      setLoading(false);
    }
  };
  const inputStyle = "w-full !border !border-slate-200 !rounded-lg !p-3 !my-2 !text-sm !bg-slate-50/50 focus:!bg-white focus:!ring-2 focus:!ring-teal-600/20 focus:!outline-none !transition-all";

  return(
    <form onSubmit={handleSubmit} className="!p-1 mx-auto w-full">

      <h4 className="!text-lg !font-bold !text-teal-900 !mb-4 !text-center">Request a Call Back</h4>
      
      <label htmlFor="name" className="hidden">Your Name</label>
      <input
        id="name"
        name="name"
        value={form.name}
        placeholder="Your Name"
        required
        onChange={handleChange}
        className={inputStyle}
      />

      <label htmlFor="phone" className="hidden">Phone Number</label>
      <input
        id="phone"
        name="phone"
        value={form.phone}
        placeholder="Phone Number"
        required
        onChange={handleChange}
        className={inputStyle}
      />

      <label htmlFor="city" className="hidden">City</label>
      <input
        id="city"
        name="city"
        value={form.city}
        placeholder="Your City"
        required
        onChange={handleChange}
        className={inputStyle}
      />

      <label htmlFor="departments" className="hidden">Department</label>
      <select
        id="departments"
        name="department"
        value={form.department}
        onChange={handleChange}
        className={inputStyle + " !cursor-pointer"}
      >
        <option value="">Select Department</option>
        <option>Ear (Otology)</option>
        <option>Nose (Rhinology)</option>
        <option>Throat (Laryngology)</option>
        <option>Cochlear Implant</option>
      </select>

      <label htmlFor="message" className="hidden">Your Message</label>
      <textarea
        id="message"
        name="message"
        value={form.message}
        placeholder="How can we help?"
        rows={2}
        onChange={handleChange}
        className={inputStyle + " !resize-none"}
      />

      {status.text && (
        <div
          className={`!mt-2 !rounded-lg !px-3 !py-2 !text-xs !font-medium ${
            status.type === "success"
              ? "!bg-emerald-50 !text-emerald-800 !border !border-emerald-200"
              : "!bg-red-50 !text-red-700 !border !border-red-200"
          }`}
        >
          {status.text}
        </div>
      )}

      {/* Forced button padding and layout */}
      <button 
        type="submit" 
        disabled={loading}
        className="!w-full !mt-4 !bg-teal-700 !text-white !font-bold !py-3.5 !px-6 !rounded-xl !shadow-md hover:!bg-teal-800 active:!scale-95 !transition-all !duration-200 disabled:!opacity-50"
      >
        {loading ? "Submitting..." : "Send Request →"}
      </button>

    </form>
  )
}