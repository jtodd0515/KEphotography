import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Review from "@/models/Review";

export async function GET() {
  try {
    await connectDB();
    const reviews = await Review.find().sort({ createdAt: -1 });
    return NextResponse.json(reviews);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch reviews" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { name, comment, rating } = await req.json();
    if (!name || !comment || !rating) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    await connectDB();
    const newReview = await Review.create({ name, comment, rating });
    return NextResponse.json(newReview);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to add review" }, { status: 500 });
  }
}
