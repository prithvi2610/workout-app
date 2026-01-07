import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function TemplatesPage() {
  const templates = await prisma.workoutTemplate.findMany({
    include: {
      workout_days: {
        include: {
          exercises: true,
        },
      },
    },
    orderBy: { created_at: "desc" },
  });

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            Workout Templates
          </h1>
          <p className="text-gray-600">
            Create structured workout programs with days and exercises
          </p>
        </div>

        <div className="flex justify-between items-center mb-6">
          <div className="text-sm text-gray-600">
            {templates.length} {templates.length === 1 ? "template" : "templates"}
          </div>
          <Link
            href="/templates/new"
            className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            Create Template
          </Link>
        </div>

        {templates.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-full mx-auto mb-6 flex items-center justify-center">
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
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-700 mb-3">No templates yet</h2>
            <p className="text-gray-600 mb-6">
              Create your first workout template to get started!
            </p>
            <Link
              href="/templates/new"
              className="inline-block bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105"
            >
              Create Your First Template
            </Link>
          </div>
        ) : (
          <div className="grid gap-4">
            {templates.map((template) => (
              <Link key={template.id} href={`/templates/${template.id}`} className="group">
                <div className="glass-effect p-6 rounded-2xl card-hover">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center flex-shrink-0">
                          <svg
                            className="w-6 h-6 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h2 className="text-xl font-bold mb-2 text-gray-800 group-hover:text-green-600 transition-colors">
                            {template.name}
                          </h2>
                          <div className="flex flex-wrap gap-2 mb-3">
                            {template.days_per_week && (
                              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                                {template.days_per_week} days/week
                              </span>
                            )}
                            <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">
                              {template.workout_days.length} workout days
                            </span>
                            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                              {template.workout_days.reduce(
                                (sum, day) => sum + day.exercises.length,
                                0
                              )}{" "}
                              exercises
                            </span>
                          </div>
                          {template.workout_days.length > 0 && (
                            <div className="text-sm text-gray-600">
                              <span className="font-medium">Days: </span>
                              {template.workout_days.map((day) => day.name).join(", ")}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <svg
                      className="w-6 h-6 text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all"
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
    </main>
  );
}
