import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { CalendarView } from "./CalendarView";

export default async function CalendarPage() {
  // Get current month's sessions
  const now = new Date();
  const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
  const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  const sessions = await prisma.workoutSession.findMany({
    where: {
      started_at: {
        gte: firstDay,
        lte: lastDay,
      },
    },
    include: {
      workout_template: true,
      workout_day_template: true,
      exercises: {
        include: {
          sets: true,
        },
      },
    },
    orderBy: { started_at: "desc" },
  });

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Workout Calendar
          </h1>
          <p className="text-gray-600">Track your consistency and review past workouts</p>
        </div>

        <CalendarView sessions={sessions} currentMonth={now} />

        {/* Recent Sessions */}
        {sessions.length > 0 && (
          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Recent Workouts</h2>
            <div className="space-y-3">
              {sessions.slice(0, 5).map((session) => (
                <Link
                  key={session.id}
                  href={`/calendar/session/${session.id}`}
                  className="group"
                >
                  <div className="glass-effect p-4 rounded-xl card-hover flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center flex-shrink-0">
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
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800 group-hover:text-purple-600 transition-colors">
                        {session.workout_day_template?.name || "Custom Workout"}
                      </h3>
                      <div className="text-sm text-gray-600 flex items-center gap-3">
                        <span>{new Date(session.started_at).toLocaleDateString()}</span>
                        <span>•</span>
                        <span>{session.exercises.length} exercises</span>
                        <span>•</span>
                        <span>
                          {session.exercises.reduce((sum, ex) => sum + ex.sets.length, 0)} sets
                        </span>
                      </div>
                    </div>
                    <svg
                      className="w-6 h-6 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all"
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
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
