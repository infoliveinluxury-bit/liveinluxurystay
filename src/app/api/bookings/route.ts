import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Booking from "@/models/Booking";
import { getAdminStore } from "@/lib/adminStore";
import { sendBookingEmails } from "@/lib/mailer";

export async function GET() {
  try {
    const conn = await connectDB();
    if (conn) {
      const bookings = await Booking.find().sort({ createdAt: -1 }).lean();
      return NextResponse.json({ source: "mongodb", bookings });
    }
    return NextResponse.json({
      source: "memory",
      bookings: getAdminStore().bookings,
    });
  } catch (error) {
    console.error("GET /api/bookings error:", error);
    return NextResponse.json({
      source: "memory-fallback",
      bookings: getAdminStore().bookings,
    });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { villaSlug, villaName, name, phone, email, checkIn, checkOut, guests, notes } = body;

    if (!villaSlug || !name || !phone || !email || !checkIn || !checkOut) {
      return NextResponse.json(
        { error: "Please fill in all required booking fields." },
        { status: 400 }
      );
    }

    const conn = await connectDB();
    if (conn) {
      const created = await Booking.create({
        villaSlug,
        villaName: villaName || villaSlug,
        name,
        phone,
        email,
        checkIn,
        checkOut,
        guests: Number(guests) || 2,
        notes: notes || "",
      });
      await sendBookingEmails({
        villaName: villaName || villaSlug,
        name,
        phone,
        email,
        checkIn,
        checkOut,
        guests: Number(guests) || 2,
        notes: notes || "",
      });
      return NextResponse.json({
        success: true,
        booking: created,
        message:
          "Booking request received! Our team will contact you shortly to confirm availability.",
      });
    }

    const store = getAdminStore();
    const record = {
      _id: `bk-${Date.now()}`,
      villaSlug,
      villaName: villaName || villaSlug,
      name,
      phone,
      email,
      checkIn,
      checkOut,
      guests: Number(guests) || 2,
      notes: notes || "",
      status: "pending" as const,
      createdAt: new Date().toISOString(),
    };
    store.bookings.unshift(record);

    await sendBookingEmails({
      villaName: villaName || villaSlug,
      name,
      phone,
      email,
      checkIn,
      checkOut,
      guests: Number(guests) || 2,
      notes: notes || "",
    });

    return NextResponse.json({
      success: true,
      booking: record,
      message:
        "Booking request received! Our team will contact you shortly to confirm availability.",
    });
  } catch (error) {
    console.error("POST /api/bookings error:", error);
    return NextResponse.json(
      { error: "Unable to process booking request right now." },
      { status: 500 }
    );
  }
}
