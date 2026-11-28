
import { NextRequest, NextResponse } from "next/server";
import { config as loadEnv } from "dotenv";
import bcrypt from "bcryptjs";
import { SignJWT } from "jose";
import { randomBytes } from "crypto";

// Local development: explicitly load the latest .env values
if (process.env.NODE_ENV !== "production") {
  loadEnv({ override: true });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    const adminEmail = process.env.ADMIN_EMAIL;
    const passwordHash = process.env.ADMIN_PASSWORD_HASH;
    const secret = process.env.ADMIN_SESSION_SECRET;

    if (!adminEmail || !passwordHash || !secret) {
      return NextResponse.json(
        { error: "Admin authentication is not configured." },
        { status: 500 }
      );
    }

    const emailMatches = email === adminEmail.trim().toLowerCase();
    const passwordMatches = await bcrypt.compare(password, passwordHash);

    if (!emailMatches || !passwordMatches) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const key = new TextEncoder().encode(secret);
    const sessionId = randomBytes(32).toString("hex");

    const token = await new SignJWT({
      role: "ADMIN",
      sid: sessionId,
    })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("2h")
      .sign(key);

    const response = NextResponse.json({
      success: true,
      message: "Login successful.",
    });

    response.cookies.set("vipnex_admin_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 2,
    });

    return response;
  } catch (error) {
    console.error("Admin login error:", error);

    return NextResponse.json(
      { error: "Invalid request." },
      { status: 400 }
    );
  }
}
