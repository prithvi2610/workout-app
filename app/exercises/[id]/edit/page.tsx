import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { EditExerciseForm } from "./EditExerciseForm";

export default async function EditExercisePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const exercise = await prisma.exercise.findUnique({
    where: { id },
  });

  if (!exercise) {
    notFound();
  }

  return <EditExerciseForm exercise={exercise} />;
}
