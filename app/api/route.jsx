import { NextResponse } from "next/server";


// lib/prisma.js
import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis

const prisma = globalForPrisma.prisma || new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

export default prisma


export async function POST() {
  try {
    const user = await prisma.user.create({
      data: {
        clerkUserId: "example123",
        email: "test@example.com",
        name: "Test User",
        imageUrl: "https://example.com/avatar.png",
        phone: "1234567890",
      },
    });

    return NextResponse.json({ success: true, user });
  } catch (error) {
    console.error("Error inserting user:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
