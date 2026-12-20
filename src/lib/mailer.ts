import nodemailer from "nodemailer";
import { CONTACT_INFO } from "@/data/seedData";

function getTransporter() {
  const user = process.env.GMAIL_USER || CONTACT_INFO.email;
  const pass = process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export interface BookingEmailPayload {
  villaName: string;
  name: string;
  phone: string;
  email: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  notes?: string;
}

export async function sendBookingEmails(data: BookingEmailPayload) {
  const transporter = getTransporter();
  if (!transporter) {
    console.warn("Skipping booking emails: GMAIL_APP_PASSWORD is not configured.");
    return;
  }

  const fromEmail = process.env.GMAIL_USER || CONTACT_INFO.email;
  const ownerEmail = process.env.OWNER_EMAIL || fromEmail;

  const detailsRows = `
    <tr><td style="padding:6px 0;color:#666;">Villa</td><td style="padding:6px 0;font-weight:700;">${escapeHtml(data.villaName)}</td></tr>
    <tr><td style="padding:6px 0;color:#666;">Guest Name</td><td style="padding:6px 0;font-weight:700;">${escapeHtml(data.name)}</td></tr>
    <tr><td style="padding:6px 0;color:#666;">Phone</td><td style="padding:6px 0;">${escapeHtml(data.phone)}</td></tr>
    <tr><td style="padding:6px 0;color:#666;">Email</td><td style="padding:6px 0;">${escapeHtml(data.email)}</td></tr>
    <tr><td style="padding:6px 0;color:#666;">Check-In</td><td style="padding:6px 0;font-weight:600;">${escapeHtml(data.checkIn)}</td></tr>
    <tr><td style="padding:6px 0;color:#666;">Check-Out</td><td style="padding:6px 0;font-weight:600;">${escapeHtml(data.checkOut)}</td></tr>
    <tr><td style="padding:6px 0;color:#666;">Total Guests</td><td style="padding:6px 0;">${data.guests}</td></tr>
    ${data.notes ? `<tr><td style="padding:6px 0;color:#666;">Details / Notes</td><td style="padding:6px 0;">${escapeHtml(data.notes)}</td></tr>` : ""}
  `;

  try {
    await Promise.all([
      // 1. Owner Notification
      transporter.sendMail({
        from: `"Live In Luxury" <${fromEmail}>`,
        to: ownerEmail,
        replyTo: data.email,
        subject: `New Villa Booking Request: ${data.villaName} (${data.name})`,
        html: `
          <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;border:1px solid #eee;border-radius:12px;overflow:hidden;">
            <div style="background:#ff7000;color:#fff;padding:16px 20px;font-size:18px;font-weight:700;">
              New Villa Booking Request
            </div>
            <div style="padding:20px;">
              <table style="width:100%;border-collapse:collapse;font-size:14px;">${detailsRows}</table>
            </div>
          </div>
        `,
      }),
      // 2. Guest Confirmation Copy
      transporter.sendMail({
        from: `"Live In Luxury" <${fromEmail}>`,
        to: data.email,
        subject: `Your Booking Request for ${data.villaName} — Live In Luxury`,
        html: `
          <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;border:1px solid #eee;border-radius:12px;overflow:hidden;">
            <div style="background:#ff7000;color:#fff;padding:16px 20px;font-size:18px;font-weight:700;">
              Live In Luxury — Booking Request Received
            </div>
            <div style="padding:20px;font-size:14px;color:#222;">
              <p>Hi <strong>${escapeHtml(data.name)}</strong>,</p>
              <p>Thank you for choosing Live In Luxury! We have received your booking request with the details below. Our team will reach out shortly to confirm availability.</p>
              <table style="width:100%;border-collapse:collapse;font-size:14px;margin:16px 0;">${detailsRows}</table>
              <p style="margin-top:16px;color:#555;">Need quick assistance? Call us at <strong>${CONTACT_INFO.phonePrimary}</strong> or message us on <a href="${CONTACT_INFO.whatsappUrl}" style="color:#ff7000;font-weight:700;">WhatsApp</a>.</p>
            </div>
          </div>
        `,
      }),
    ]);
  } catch (err) {
    console.error("Error sending booking emails:", err);
  }
}

export interface InquiryEmailPayload {
  type: "contact" | "partner";
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}

export async function sendInquiryEmails(data: InquiryEmailPayload) {
  const transporter = getTransporter();
  if (!transporter) {
    console.warn("Skipping inquiry emails: GMAIL_APP_PASSWORD is not configured.");
    return;
  }

  const fromEmail = process.env.GMAIL_USER || CONTACT_INFO.email;
  const ownerEmail = process.env.OWNER_EMAIL || fromEmail;
  const label = data.type === "partner" ? "List Your Property" : "Contact Inquiry";

  const detailsRows = `
    <tr><td style="padding:6px 0;color:#666;">Type</td><td style="padding:6px 0;font-weight:700;">${label}</td></tr>
    <tr><td style="padding:6px 0;color:#666;">Name</td><td style="padding:6px 0;font-weight:700;">${escapeHtml(data.name)}</td></tr>
    <tr><td style="padding:6px 0;color:#666;">Email</td><td style="padding:6px 0;">${escapeHtml(data.email)}</td></tr>
    ${data.phone ? `<tr><td style="padding:6px 0;color:#666;">Phone</td><td style="padding:6px 0;">${escapeHtml(data.phone)}</td></tr>` : ""}
    ${data.subject ? `<tr><td style="padding:6px 0;color:#666;">${data.type === "partner" ? "Property Location" : "Subject"}</td><td style="padding:6px 0;">${escapeHtml(data.subject)}</td></tr>` : ""}
    <tr><td style="padding:6px 0;color:#666;">Message</td><td style="padding:6px 0;">${escapeHtml(data.message)}</td></tr>
  `;

  try {
    await Promise.all([
      // 1. Owner Notification
      transporter.sendMail({
        from: `"Live In Luxury" <${fromEmail}>`,
        to: ownerEmail,
        replyTo: data.email,
        subject: `New ${label}: ${data.name}`,
        html: `
          <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;border:1px solid #eee;border-radius:12px;overflow:hidden;">
            <div style="background:#ff7000;color:#fff;padding:16px 20px;font-size:18px;font-weight:700;">
              New ${label}
            </div>
            <div style="padding:20px;">
              <table style="width:100%;border-collapse:collapse;font-size:14px;">${detailsRows}</table>
            </div>
          </div>
        `,
      }),
      // 2. User Confirmation Copy
      transporter.sendMail({
        from: `"Live In Luxury" <${fromEmail}>`,
        to: data.email,
        subject: `We Received Your ${label} — Live In Luxury`,
        html: `
          <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;border:1px solid #eee;border-radius:12px;overflow:hidden;">
            <div style="background:#ff7000;color:#fff;padding:16px 20px;font-size:18px;font-weight:700;">
              Live In Luxury — Thank You!
            </div>
            <div style="padding:20px;font-size:14px;color:#222;">
              <p>Hi <strong>${escapeHtml(data.name)}</strong>,</p>
              <p>Thank you for reaching out to Live In Luxury! Here is a copy of your submitted details. Our team will get back to you shortly.</p>
              <table style="width:100%;border-collapse:collapse;font-size:14px;margin:16px 0;">${detailsRows}</table>
              <p style="margin-top:16px;color:#555;">Call us: <strong>${CONTACT_INFO.phonePrimary}</strong> | <a href="${CONTACT_INFO.whatsappUrl}" style="color:#ff7000;font-weight:700;">Chat on WhatsApp</a></p>
            </div>
          </div>
        `,
      }),
    ]);
  } catch (err) {
    console.error("Error sending inquiry emails:", err);
  }
}
