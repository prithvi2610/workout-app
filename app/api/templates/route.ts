import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/templates - List all templates
export async function GET() {
  try {
    const templates = await prisma.workoutTemplate.findMany({
      include: {
        workout_days: {
          include: {
            exercises: {
              include: {
                exercise: true,
              },
              orderBy: { order_index: "asc" },
            },
          },
          orderBy: { order_index: "asc" },
        },
      },
      orderBy: { created_at: "desc" },
    });

    return NextResponse.json(templates);
  } catch (error) {
    console.error("Error fetching templates:", error);
    return NextResponse.json({ error: "Failed to fetch templates" }, { status: 500 });
  }
}

// POST /api/templates - Create new template
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, days_per_week, workout_days } = body;

    if (!name || !name.trim()) {
      return NextResponse.json({ error: "Template name is required" }, { status: 400 });
    }

    const template = await prisma.workoutTemplate.create({
      data: {
        name: name.trim(),
        days_per_week: days_per_week || null,
        workout_days: workout_days
          ? {
              create: workout_days.map((day: any, index: number) => ({
                name: day.name,
                order_index: index,
                exercises: day.exercises
                  ? {
                      create: day.exercises.map((ex: any, exIndex: number) => ({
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
              })),
            }
          : undefined,
      },
      include: {
        workout_days: {
          include: {
            exercises: {
              include: {
                exercise: true,
              },
            },
          },
        },
      },
    });

    return NextResponse.json(template, { status: 201 });
  } catch (error) {
    console.error("Error creating template:", error);
    return NextResponse.json({ error: "Failed to create template" }, { status: 500 });
  }
}
