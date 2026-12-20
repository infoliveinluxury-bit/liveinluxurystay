import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Inquiry from "@/models/Inquiry";
import { getAdminStore } from "@/lib/adminStore";
import { sendInquiryEmails } from "@/lib/mailer";

export async function GET() {
  try {
    const conn = await connectDB();
    if (conn) {
      const inquiries = await Inquiry.find().sort({ createdAt: -1 }).lean();
      return NextResponse.json({ source: "mongodb", inquiries });
    }
    return NextResponse.json({
      source: "memory",
      inquiries: getAdminStore().inquiries,
    });
  } catch (error) {
    console.error("GET /api/inquiries error:", error);
    return NextResponse.json({
      source: "memory-fallback",
      inquiries: getAdminStore().inquiries,
    });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { type, name, email, phone, subject, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const conn = await connectDB();
    if (conn) {
      const created = await Inquiry.create({
        type: type === "partner" ? "partner" : "contact",
        name,
        email,
        phone: phone || "",
        subject: subject || "",
        message,
      });
      await sendInquiryEmails({
        type: type === "partner" ? "partner" : "contact",
        name,
        email,
        phone: phone || "",
        subject: subject || "",
        message,
      });
      return NextResponse.json({
        success: true,
        inquiry: created,
        message: "Thank you! We have received your message and will get back to you soon.",
      });
    }

    const store = getAdminStore();
    const record = {
      _id: `inq-${Date.now()}`,
      type: (type === "partner" ? "partner" : "contact") as "contact" | "partner",
      name,
      email,
      phone: phone || "",
      subject: subject || "",
      message,
      createdAt: new Date().toISOString(),
    };
    store.inquiries.unshift(record);

    await sendInquiryEmails({
      type: type === "partner" ? "partner" : "contact",
      name,
      email,
      phone: phone || "",
      subject: subject || "",
      message,
    });

    return NextResponse.json({
      success: true,
      inquiry: record,
      message: "Thank you! We have received your message and will get back to you soon.",
    });
  } catch (error) {
    console.error("POST /api/inquiries error:", error);
    return NextResponse.json(
      { error: "Unable to submit your inquiry right now." },
      { status: 500 }
    );
  }
}
