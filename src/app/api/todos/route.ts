import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import db from "@/lib/mongodb";

const todos = db.collection("todos");

export async function GET() {
  const docs = await todos.find().toArray();
  return NextResponse.json(
    docs.map((d) => ({ ...d, id: d._id.toString(), _id: undefined })),
  );
}

export async function POST(request: Request) {
  const { text } = await request.json();
  const doc = { text, done: false, description: "", dueDate: null };
  const result = await todos.insertOne(doc);
  return NextResponse.json({ ...doc, id: result.insertedId.toString() }, { status: 201 });
}
