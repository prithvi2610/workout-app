import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// PUT /api/templates/[id]/days/[dayId] - Update workout day
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; dayId: string }> }
) {
  try {
    const { dayId } = await params;
    const body = await request.json();
    const { name } = body;

    const day = await prisma.workoutDayTemplate.update({
      where: { id: dayId },
      data: {
        name: name?.trim(),
      },
      include: {
        exercises: {
          include: {
            exercise: true,
          },
          orderBy: { order_index: "asc" },
        },
      },
    });

    return NextResponse.json(day);
  } catch (error) {
    console.error("Error updating workout day:", error);
    return NextResponse.json({ error: "Failed to update workout day" }, { status: 500 });
  }
}

// DELETE /api/templates/[id]/days/[dayId] - Delete workout day
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; dayId: string }> }
) {
  try {
    const { dayId } = await params;
    await prisma.workoutDayTemplate.delete({
      where: { id: dayId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting workout day:", error);
    return NextResponse.json({ error: "Failed to delete workout day" }, { status: 500 });
  }
}
