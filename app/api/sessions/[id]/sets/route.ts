import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// POST /api/sessions/[id]/sets - Log a set
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const body = await request.json();
    const { workout_session_exercise_id, set_number, weight, reps, rpe } = body;

    if (!workout_session_exercise_id || set_number == null || weight == null || reps == null) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const set = await prisma.workoutSet.create({
      data: {
        workout_session_exercise_id,
        set_number,
        weight,
        reps,
        rpe: rpe || null,
        completed_at: new Date(),
      },
    });

    return NextResponse.json(set, { status: 201 });
  } catch (error) {
    console.error("Error logging set:", error);
    return NextResponse.json({ error: "Failed to log set" }, { status: 500 });
  }
}
