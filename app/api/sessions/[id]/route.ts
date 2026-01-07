import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/sessions/[id] - Get single session
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const session = await prisma.workoutSession.findUnique({
      where: { id },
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
    });

    if (!session) {
      return NextResponse.json({ error: "Session not found" }, { status: 404 });
    }

    return NextResponse.json(session);
  } catch (error) {
    console.error("Error fetching session:", error);
    return NextResponse.json({ error: "Failed to fetch session" }, { status: 500 });
  }
}

// PUT /api/sessions/[id] - Update session (e.g., end workout)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { ended_at, notes } = body;

    const session = await prisma.workoutSession.update({
      where: { id },
      data: {
        ended_at: ended_at ? new Date(ended_at) : undefined,
        notes: notes ?? undefined,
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

    return NextResponse.json(session);
  } catch (error) {
    console.error("Error updating session:", error);
    return NextResponse.json({ error: "Failed to update session" }, { status: 500 });
  }
}
