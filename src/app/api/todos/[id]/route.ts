import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import db from "@/lib/mongodb";

const todos = db.collection("todos");

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const updates = await request.json();
  await todos.updateOne({ _id: new ObjectId(id) }, { $set: updates });
  return NextResponse.json({ ok: true });
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await todos.deleteOne({ _id: new ObjectId(id) });
  return NextResponse.json({ ok: true });
}
