import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// PUT /api/templates/[id]/days/[dayId]/exercises/[exerciseId] - Update exercise in day
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; dayId: string; exerciseId: string }> }
) {
  try {
    const { exerciseId } = await params;
    const body = await request.json();
    const { prescribed_sets, prescribed_reps_min, prescribed_reps_max, prescribed_rest_seconds, notes } = body;

    const dayExercise = await prisma.workoutDayExercise.update({
      where: { id: exerciseId },
      data: {
        prescribed_sets: prescribed_sets ?? undefined,
        prescribed_reps_min: prescribed_reps_min ?? undefined,
        prescribed_reps_max: prescribed_reps_max ?? undefined,
        prescribed_rest_seconds: prescribed_rest_seconds ?? undefined,
        notes: notes ?? undefined,
      },
      include: {
        exercise: true,
      },
    });

    return NextResponse.json(dayExercise);
  } catch (error) {
    console.error("Error updating exercise in day:", error);
    return NextResponse.json({ error: "Failed to update exercise" }, { status: 500 });
  }
}

// DELETE /api/templates/[id]/days/[dayId]/exercises/[exerciseId] - Remove exercise from day
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; dayId: string; exerciseId: string }> }
) {
  try {
    const { exerciseId } = await params;
    await prisma.workoutDayExercise.delete({
      where: { id: exerciseId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error removing exercise from day:", error);
    return NextResponse.json({ error: "Failed to remove exercise" }, { status: 500 });
  }
}
