import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { WorkoutLogger } from "./WorkoutLogger";

export default async function WorkoutSessionPage({
  searchParams,
}: {
  searchParams: Promise<{ templateId?: string; dayId?: string }>;
}) {
  const params = await searchParams;
  const { templateId, dayId } = params;

  if (!templateId || !dayId) {
    notFound();
  }

  const template = await prisma.workoutTemplate.findUnique({
    where: { id: templateId },
  });

  const day = await prisma.workoutDayTemplate.findUnique({
    where: { id: dayId },
    include: {
      exercises: {
        include: {
          exercise: true,
        },
        orderBy: { order_index: "asc" },
      },
    },
  });

  if (!template || !day) {
    notFound();
  }

  return <WorkoutLogger template={template} day={day} />;
}
