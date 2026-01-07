import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// POST /api/templates/[id]/days/[dayId]/exercises - Add exercise to workout day
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; dayId: string }> }
) {
  try {
    const { dayId } = await params;
    const body = await request.json();
    const { exercise_id, prescribed_sets, prescribed_reps_min, prescribed_reps_max, prescribed_rest_seconds, notes } = body;

    if (!exercise_id) {
      return NextResponse.json({ error: "Exercise ID is required" }, { status: 400 });
    }

    // Get the next order index
    const lastExercise = await prisma.workoutDayExercise.findFirst({
      where: { workout_day_template_id: dayId },
      orderBy: { order_index: "desc" },
    });

    const nextOrderIndex = lastExercise ? lastExercise.order_index + 1 : 0;

    // Get exercise defaults if not provided
    const exercise = await prisma.exercise.findUnique({
      where: { id: exercise_id },
    });

    const dayExercise = await prisma.workoutDayExercise.create({
      data: {
        workout_day_template_id: dayId,
        exercise_id,
        order_index: nextOrderIndex,
        prescribed_sets: prescribed_sets ?? exercise?.default_sets,
        prescribed_reps_min: prescribed_reps_min ?? exercise?.default_reps_min,
        prescribed_reps_max: prescribed_reps_max ?? exercise?.default_reps_max,
        prescribed_rest_seconds: prescribed_rest_seconds ?? exercise?.default_rest_seconds,
        notes: notes || null,
      },
      include: {
        exercise: true,
      },
    });

    return NextResponse.json(dayExercise, { status: 201 });
  } catch (error) {
    console.error("Error adding exercise to day:", error);
    return NextResponse.json({ error: "Failed to add exercise" }, { status: 500 });
  }
}
