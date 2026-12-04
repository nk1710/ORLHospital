"use client";

import { useState } from "react";
import { normalizeIndianPhone, isValidIndianPhone, isValidEmail } from "@/lib/phone";
import { GTMEvents } from "@/lib/gtm";

const initialState = {
  name: "",
  number: "",
  email: "",
  city: "",
  department: "",
};

export default function useFormHandler(type = "appointment") {
  const [formData, setFormData] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (error) setError("");
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => setFormData(initialState);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const trimmedName = formData.name.trim();
    const trimmedCity = formData.city.trim();
    const sanitizedPhone = normalizeIndianPhone(formData.number);
    const trimmedEmail = formData.email.trim();

    if (!trimmedName || !trimmedCity || !formData.number.trim()) {
      const msg = "Please fill in your name, phone number, and city.";
      setError(msg);
      GTMEvents.formError(trimmedCity || "unknown", msg);
      return;
    }

    if (!isValidIndianPhone(sanitizedPhone)) {
      const msg = "Please enter a valid 10-digit Indian mobile number.";
      setError(msg);
      GTMEvents.formError(trimmedCity, msg);
      return;
    }

    if (trimmedEmail && !isValidEmail(trimmedEmail)) {
      const msg = "Please enter a valid email address.";
      setError(msg);
      GTMEvents.formError(trimmedCity, msg);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/form-submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          name: trimmedName,
          city: trimmedCity,
          email: trimmedEmail,
          number: sanitizedPhone,
          type,
        }),
      });

      const data = await res.json();

      if (data.success) {
        GTMEvents.formSubmit(trimmedCity, type, formData.department || "General ENT");
        setShowSuccess(true);
        resetForm();
      } else {
        const msg = data.message || "Something went wrong. Please try again.";
        setError(msg);
        GTMEvents.formError(trimmedCity, msg);
      }
    } catch (err) {
      const msg = "Network error. Please call +91-9311449825 directly.";
      setError(msg);
      GTMEvents.formError(trimmedCity || "unknown", msg);
    } finally {
      setLoading(false);
    }
  };

  return {
    formData,
    loading,
    error,
    showSuccess,
    setShowSuccess,
    handleChange,
    handleSubmit,
    setFormData,
  };
}
