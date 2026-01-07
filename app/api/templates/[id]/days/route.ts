import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// POST /api/templates/[id]/days - Add workout day to template
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { name, exercises } = body;

    if (!name || !name.trim()) {
      return NextResponse.json({ error: "Day name is required" }, { status: 400 });
    }

    // Get the next order index
    const lastDay = await prisma.workoutDayTemplate.findFirst({
      where: { workout_template_id: id },
      orderBy: { order_index: "desc" },
    });

    const nextOrderIndex = lastDay ? lastDay.order_index + 1 : 0;

    const day = await prisma.workoutDayTemplate.create({
      data: {
        workout_template_id: id,
        name: name.trim(),
        order_index: nextOrderIndex,
        exercises: exercises
          ? {
              create: exercises.map((ex: any, exIndex: number) => ({
                exercise_id: ex.exercise_id,
                order_index: exIndex,
                prescribed_sets: ex.prescribed_sets || null,
                prescribed_reps_min: ex.prescribed_reps_min || null,
                prescribed_reps_max: ex.prescribed_reps_max || null,
                prescribed_rest_seconds: ex.prescribed_rest_seconds || null,
                notes: ex.notes || null,
              })),
            }
          : undefined,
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

    return NextResponse.json(day, { status: 201 });
  } catch (error) {
    console.error("Error creating workout day:", error);
    return NextResponse.json({ error: "Failed to create workout day" }, { status: 500 });
  }
}
