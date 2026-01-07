import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

export default async function SessionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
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
    notFound();
  }

  const duration = session.ended_at
    ? Math.round((new Date(session.ended_at).getTime() - new Date(session.started_at).getTime()) / 60000)
    : null;

  const totalSets = session.exercises.reduce((sum, ex) => sum + ex.sets.length, 0);
  const totalVolume = session.exercises.reduce(
    (sum, ex) => sum + ex.sets.reduce((exSum, set) => exSum + set.weight * set.reps, 0),
    0
  );

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/calendar"
          className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 text-sm mb-6"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Calendar
        </Link>

        {/* Header */}
        <div className="mb-8">
          <p className="text-sm text-gray-600 mb-1">
            {new Date(session.started_at).toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
          <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            {session.workout_day_template?.name || "Custom Workout"}
          </h1>
          {session.workout_template && (
            <p className="text-gray-600">{session.workout_template.name}</p>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {duration && (
            <div className="glass-effect p-6 rounded-2xl">
              <p className="text-sm text-gray-600 mb-1">Duration</p>
              <p className="text-3xl font-bold text-gray-900">{duration} min</p>
            </div>
          )}
          <div className="glass-effect p-6 rounded-2xl">
            <p className="text-sm text-gray-600 mb-1">Total Sets</p>
            <p className="text-3xl font-bold text-gray-900">{totalSets}</p>
          </div>
          <div className="glass-effect p-6 rounded-2xl">
            <p className="text-sm text-gray-600 mb-1">Total Volume</p>
            <p className="text-3xl font-bold text-gray-900">
              {totalVolume.toLocaleString()} lbs
            </p>
          </div>
        </div>

        {/* Exercises */}
        <div className="space-y-6">
          {session.exercises.map((exercise, index) => (
            <div key={exercise.id} className="glass-effect p-6 rounded-2xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center font-bold text-purple-800">
                  {index + 1}
                </div>
                <h2 className="text-2xl font-bold text-gray-800">{exercise.exercise.name}</h2>
              </div>

              {exercise.sets.length === 0 ? (
                <p className="text-gray-500 italic">No sets logged</p>
              ) : (
                <div className="space-y-2">
                  {exercise.sets.map((set) => (
                    <div
                      key={set.id}
                      className="bg-white p-4 rounded-xl flex items-center justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-bold text-gray-600">Set {set.set_number}</span>
                        <span className="text-lg font-bold text-gray-900">
                          {set.weight} lbs × {set.reps} reps
                        </span>
                        {set.rpe && (
                          <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-semibold">
                            RPE {set.rpe}
                          </span>
                        )}
                      </div>
                      <span className="text-sm text-gray-500">
                        {set.weight * set.reps} lbs volume
                      </span>
                    </div>
                  ))}

                  {/* Exercise Summary */}
                  <div className="mt-4 pt-4 border-t-2 border-gray-100">
                    <div className="flex gap-6 text-sm">
                      <div>
                        <span className="text-gray-600">Total Sets:</span>{" "}
                        <span className="font-bold text-gray-900">{exercise.sets.length}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Total Volume:</span>{" "}
                        <span className="font-bold text-gray-900">
                          {exercise.sets
                            .reduce((sum, set) => sum + set.weight * set.reps, 0)
                            .toLocaleString()}{" "}
                          lbs
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-600">Avg Weight:</span>{" "}
                        <span className="font-bold text-gray-900">
                          {(
                            exercise.sets.reduce((sum, set) => sum + set.weight, 0) /
                            exercise.sets.length
                          ).toFixed(1)}{" "}
                          lbs
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
