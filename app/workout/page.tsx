import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function WorkoutPage() {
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

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            Start Workout
          </h1>
          <p className="text-gray-600">Choose a workout day from your templates</p>
        </div>

        {templates.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-full mx-auto mb-6 flex items-center justify-center">
              <svg
                className="w-12 h-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-700 mb-3">No templates yet</h2>
            <p className="text-gray-600 mb-6">
              Create a workout template first to start logging workouts!
            </p>
            <Link
              href="/templates/new"
              className="inline-block bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105"
            >
              Create Your First Template
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {templates.map((template) => (
              <div key={template.id} className="glass-effect p-6 rounded-2xl">
                <h2 className="text-2xl font-bold mb-4 text-gray-800">{template.name}</h2>

                {template.workout_days.length === 0 ? (
                  <p className="text-gray-500 italic">No workout days in this template yet.</p>
                ) : (
                  <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                    {template.workout_days.map((day) => (
                      <Link
                        key={day.id}
                        href={`/workout/session?templateId=${template.id}&dayId=${day.id}`}
                        className="group"
                      >
                        <div className="bg-white p-4 rounded-xl hover:shadow-lg transition-all border-2 border-transparent hover:border-orange-500">
                          <h3 className="font-bold text-gray-800 mb-2 group-hover:text-orange-600 transition-colors">
                            {day.name}
                          </h3>
                          <p className="text-sm text-gray-600 mb-3">
                            {day.exercises.length} exercises
                          </p>
                          <div className="flex items-center text-orange-600 font-semibold text-sm group-hover:translate-x-1 transition-transform">
                            Start Workout
                            <svg
                              className="w-4 h-4 ml-1"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 5l7 7-7 7"
                              />
                            </svg>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
