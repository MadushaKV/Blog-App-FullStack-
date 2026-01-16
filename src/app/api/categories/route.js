import prisma from "@/utils/connect";
import { NextResponse } from "next/server";

export const GET = async () => {
  try {
    const categories = await prisma.category.findMany();
    //console.log("CATEGORIES:", categories); // <-- see if this runs
    return NextResponse.json(categories, { status: 200 });
  } catch (error) {
    console.error("API ERROR:", error); // <-- log the real error
    return NextResponse.json(
      { message: "Something went wrong", error: String(error) },
      { status: 500 }
    );
  }
};
