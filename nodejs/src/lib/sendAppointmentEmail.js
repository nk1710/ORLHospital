import { sendEmail } from "./sendEmail";
import { appointmentTemplate } from "./template/appointmentTemplate";
import { appointmentUserTemplate } from "./template/appointmentUserTemplate";


export async function sendAppointmentEmail(data) {
  const adminHtml = appointmentTemplate(data);
  const userHtml = appointmentUserTemplate(data);

  // The clinic's copy decides success; the patient's confirmation is optional.
  await sendEmail({
    subject: "New Appointment Booking",
    html: adminHtml,
  });

  if (data.email && data.email.trim() !== "") {
    try {
      await sendEmail({
        to: data.email,
        subject: "Appointment Request Received",
        html: userHtml,
      });
    } catch (err) {
      console.warn("Patient confirmation email failed:", err.message);
    }
  }
}