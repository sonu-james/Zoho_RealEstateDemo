import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Property from "@/models/Property";

export async function GET() {
  await connectDB();
  const properties = await Property.find().sort({ createdAt: -1 });
  return NextResponse.json(properties);
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();

    const property = await Property.create(body);

    return NextResponse.json(property);
  } catch (error) {
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}