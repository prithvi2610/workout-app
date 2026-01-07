import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { TemplateBuilder } from "./TemplateBuilder";

export default async function TemplateDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const template = await prisma.workoutTemplate.findUnique({
    where: { id },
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
  });

  if (!template) {
    notFound();
  }

  const exercises = await prisma.exercise.findMany({
    where: { is_archived: false },
    orderBy: { name: "asc" },
  });

  return <TemplateBuilder template={template} exercises={exercises} />;
}
