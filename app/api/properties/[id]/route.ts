// import { connectDB } from "@/lib/db";
// import Property from "@/models/Property";
// import { NextResponse } from "next/server";

// export async function PUT(
//   req: Request,
//   { params }: { params: { id: string } }
// ) {
//   await connectDB();
//   const body = await req.json();

//   const updated = await Property.findByIdAndUpdate(params.id, body, {
//     new: true,
//   });

//   return NextResponse.json(updated);
// }

// export async function DELETE(
//   req: Request,
//   { params }: { params: { id: string } }
// ) {
//   await connectDB();
//   await Property.findByIdAndDelete(params.id);

//   return NextResponse.json({ message: "Deleted" });
// }