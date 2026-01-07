"use client";

import Link from "next/link";

type WorkoutSession = {
  id: string;
  started_at: Date;
  ended_at: Date | null;
  workout_day_template: { name: string } | null;
};

export function CalendarView({
  sessions,
  currentMonth,
}: {
  sessions: WorkoutSession[];
  currentMonth: Date;
}) {
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  // Get first day of month and its day of week
  const firstDay = new Date(year, month, 1);
  const firstDayOfWeek = firstDay.getDay(); // 0 = Sunday

  // Get last day of month
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();

  // Create array of days
  const days = [];
  for (let i = 0; i < firstDayOfWeek; i++) {
    days.push(null); // Empty cells before first day
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  // Group sessions by date
  const sessionsByDate: { [key: string]: WorkoutSession[] } = {};
  sessions.forEach((session) => {
    const date = new Date(session.started_at);
    const key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
    if (!sessionsByDate[key]) {
      sessionsByDate[key] = [];
    }
    sessionsByDate[key].push(session);
  });

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="glass-effect p-6 rounded-2xl">
      {/* Month Header */}
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-gray-800">
          {monthNames[month]} {year}
        </h2>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2">
        {/* Day names */}
        {dayNames.map((day) => (
          <div key={day} className="text-center font-semibold text-gray-600 py-2 text-sm">
            {day}
          </div>
        ))}

        {/* Calendar days */}
        {days.map((day, index) => {
          if (day === null) {
            return <div key={`empty-${index}`} className="aspect-square" />;
          }

          const dateKey = `${year}-${month}-${day}`;
          const daySessions = sessionsByDate[dateKey] || [];
          const hasWorkout = daySessions.length > 0;

          const isToday =
            day === new Date().getDate() &&
            month === new Date().getMonth() &&
            year === new Date().getFullYear();

          return (
            <div
              key={day}
              className={`aspect-square p-2 rounded-lg border-2 transition-all ${
                isToday
                  ? "border-purple-500 bg-purple-50"
                  : hasWorkout
                  ? "border-green-500 bg-green-50"
                  : "border-gray-200 bg-white"
              } ${hasWorkout ? "hover:shadow-lg cursor-pointer" : ""}`}
            >
              <div className="text-sm font-semibold text-gray-800 mb-1">{day}</div>
              {hasWorkout && (
                <div className="space-y-1">
                  {daySessions.map((session) => (
                    <Link key={session.id} href={`/calendar/session/${session.id}`}>
                      <div className="text-xs bg-green-600 text-white px-2 py-1 rounded truncate hover:bg-green-700 transition-colors">
                        {session.workout_day_template?.name || "Workout"}
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-6 flex gap-6 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded border-2 border-purple-500 bg-purple-50" />
          <span>Today</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded border-2 border-green-500 bg-green-50" />
          <span>Workout Completed</span>
        </div>
      </div>
    </div>
  );
}
