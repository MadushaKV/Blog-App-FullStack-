import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { v4 as uuidv4 } from "uuid";

const prisma = new PrismaClient();

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const cat = searchParams.get("cat") || "";
    const POSTS_PER_PAGE = 2;

    const where = cat ? { catSlug: cat } : {};

    const posts = await prisma.post.findMany({
      where,
      skip: POSTS_PER_PAGE * (page - 1),
      take: POSTS_PER_PAGE,
      orderBy: { createdAt: "desc" },
    });

    const count = await prisma.post.count({ where });

    return NextResponse.json({ posts, count });
  } catch (error) {
    console.error("GET posts error:", error);
    return NextResponse.json(
      { message: "Something went wrong", error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { title, desc, img, catSlug, userEmail } = body;

    if (!title || !desc || !catSlug || !userEmail) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    const slug = title.toLowerCase().replace(/ /g, "-") + "-" + uuidv4();

    const newPost = await prisma.post.create({
      data: {
        title,
        desc,
        img,
        slug,
        catSlug,
        userEmail,
      },
    });

    return NextResponse.json({ success: true, post: newPost });
  } catch (error) {
    console.log("Post creation error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
