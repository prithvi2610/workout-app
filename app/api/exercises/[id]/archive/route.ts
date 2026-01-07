import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// POST /api/exercises/[id]/archive - Archive exercise
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const exercise = await prisma.exercise.update({
      where: { id },
      data: { is_archived: true },
    });

    return NextResponse.json(exercise);
  } catch (error) {
    console.error("Error archiving exercise:", error);
    return NextResponse.json({ error: "Failed to archive exercise" }, { status: 500 });
  }
}
