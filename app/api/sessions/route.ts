import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/sessions - List sessions with optional date range
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const from = searchParams.get("from");
    const to = searchParams.get("to");

    const where: any = {};
    if (from || to) {
      where.started_at = {};
      if (from) where.started_at.gte = new Date(from);
      if (to) where.started_at.lte = new Date(to);
    }

    const sessions = await prisma.workoutSession.findMany({
      where,
      include: {
        workout_template: true,
        workout_day_template: true,
        exercises: {
          include: {
            exercise: true,
            sets: {
              orderBy: { set_number: "asc" },
            },
          },
          orderBy: { order_index: "asc" },
        },
      },
      orderBy: { started_at: "desc" },
    });

    return NextResponse.json(sessions);
  } catch (error) {
    console.error("Error fetching sessions:", error);
    return NextResponse.json({ error: "Failed to fetch sessions" }, { status: 500 });
  }
}

// POST /api/sessions - Create new workout session
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { workout_template_id, workout_day_template_id, exercises } = body;

    const session = await prisma.workoutSession.create({
      data: {
        workout_template_id: workout_template_id || null,
        workout_day_template_id: workout_day_template_id || null,
        started_at: new Date(),
        exercises: exercises
          ? {
              create: exercises.map((ex: any, index: number) => ({
                exercise_id: ex.exercise_id,
                order_index: index,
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
            sets: true,
          },
        },
      },
    });

    return NextResponse.json(session, { status: 201 });
  } catch (error) {
    console.error("Error creating session:", error);
    return NextResponse.json({ error: "Failed to create session" }, { status: 500 });
  }
}
