import crypto from "crypto";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const cloudName =
      process.env.CLOUDINARY_CLOUD_NAME ||
      process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const uploadPreset =
      process.env.CLOUDINARY_UPLOAD_PRESET ||
      process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;

    if (!cloudName || (!uploadPreset && (!apiKey || !apiSecret))) {
      return NextResponse.json({ configured: false }, { status: 200 });
    }

    const formData = await req.formData();
    const file = formData.get("file");
    if (!file || !(file instanceof Blob)) {
      return NextResponse.json({ error: "No image file provided." }, { status: 400 });
    }

    const folder = "liveinluxury/villas";
    const uploadBody = new FormData();
    uploadBody.append("file", file);

    if (uploadPreset) {
      // Unsigned preset mode (no API secret required)
      uploadBody.append("upload_preset", uploadPreset);
      uploadBody.append("folder", folder);
    } else if (apiKey && apiSecret) {
      // Signed upload mode
      const timestamp = Math.floor(Date.now() / 1000);
      const signatureBase = `folder=${folder}&timestamp=${timestamp}${apiSecret}`;
      const signature = crypto.createHash("sha1").update(signatureBase).digest("hex");
      uploadBody.append("api_key", apiKey);
      uploadBody.append("timestamp", String(timestamp));
      uploadBody.append("folder", folder);
      uploadBody.append("signature", signature);
    }

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      { method: "POST", body: uploadBody }
    );

    const data = await res.json();
    if (!res.ok || !data.secure_url) {
      return NextResponse.json(
        { error: data.error?.message || "Cloudinary upload failed." },
        { status: 500 }
      );
    }

    return NextResponse.json({ configured: true, url: data.secure_url });
  } catch (error) {
    console.error("POST /api/admin/upload error:", error);
    return NextResponse.json({ error: "Upload error." }, { status: 500 });
  }
}
