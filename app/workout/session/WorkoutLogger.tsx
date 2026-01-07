"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Exercise = {
  id: string;
  name: string;
};

type WorkoutDayExercise = {
  id: string;
  exercise_id: string;
  prescribed_sets: number | null;
  prescribed_reps_min: number | null;
  prescribed_reps_max: number | null;
  prescribed_rest_seconds: number | null;
  exercise: Exercise;
};

type WorkoutDay = {
  id: string;
  name: string;
  exercises: WorkoutDayExercise[];
};

type Template = {
  id: string;
  name: string;
};

type LoggedSet = {
  set_number: number;
  weight: number;
  reps: number;
  rpe?: number;
};

export function WorkoutLogger({ template, day }: { template: Template; day: WorkoutDay }) {
  const router = useRouter();
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [sessionExerciseIds, setSessionExerciseIds] = useState<string[]>([]);
  const [loggedSets, setLoggedSets] = useState<{ [exerciseId: string]: LoggedSet[] }>({});
  const [currentWeight, setCurrentWeight] = useState("");
  const [currentReps, setCurrentReps] = useState("");
  const [currentRpe, setCurrentRpe] = useState("");
  const [restTimer, setRestTimer] = useState<number | null>(null);
  const [timerActive, setTimerActive] = useState(false);
  const [loading, setLoading] = useState(false);

  const currentExercise = day.exercises[currentExerciseIndex];
  const currentSessionExerciseId = sessionExerciseIds[currentExerciseIndex];
  const currentSets = loggedSets[currentSessionExerciseId] || [];
  const nextSetNumber = currentSets.length + 1;

  // Initialize session on mount
  useEffect(() => {
    async function createSession() {
      try {
        const response = await fetch("/api/sessions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            workout_template_id: template.id,
            workout_day_template_id: day.id,
            exercises: day.exercises.map((ex, index) => ({
              exercise_id: ex.exercise_id,
              order_index: index,
              prescribed_sets: ex.prescribed_sets,
              prescribed_reps_min: ex.prescribed_reps_min,
              prescribed_reps_max: ex.prescribed_reps_max,
              prescribed_rest_seconds: ex.prescribed_rest_seconds,
            })),
          }),
        });

        const session = await response.json();
        setSessionId(session.id);
        setSessionExerciseIds(session.exercises.map((ex: any) => ex.id));
      } catch (error) {
        console.error("Failed to create session:", error);
      }
    }

    createSession();
  }, []);

  // Rest timer countdown
  useEffect(() => {
    if (!timerActive || restTimer === null || restTimer <= 0) return;

    const interval = setInterval(() => {
      setRestTimer((prev) => {
        if (prev === null || prev <= 1) {
          setTimerActive(false);
          // Play a sound or notification here
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timerActive, restTimer]);

  function startRestTimer() {
    const restSeconds = currentExercise.prescribed_rest_seconds || 90;
    setRestTimer(restSeconds);
    setTimerActive(true);
  }

  function adjustTimer(seconds: number) {
    setRestTimer((prev) => Math.max(0, (prev || 0) + seconds));
  }

  async function logSet() {
    if (!currentWeight || !currentReps || !sessionId || !currentSessionExerciseId) return;

    setLoading(true);
    try {
      const response = await fetch(`/api/sessions/${sessionId}/sets`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          workout_session_exercise_id: currentSessionExerciseId,
          set_number: nextSetNumber,
          weight: parseFloat(currentWeight),
          reps: parseInt(currentReps),
          rpe: currentRpe ? parseFloat(currentRpe) : null,
        }),
      });

      if (response.ok) {
        const newSet = {
          set_number: nextSetNumber,
          weight: parseFloat(currentWeight),
          reps: parseInt(currentReps),
          rpe: currentRpe ? parseFloat(currentRpe) : undefined,
        };

        setLoggedSets({
          ...loggedSets,
          [currentSessionExerciseId]: [...currentSets, newSet],
        });

        // Clear inputs but keep weight for next set
        setCurrentReps("");
        setCurrentRpe("");

        // Start rest timer if not the last set
        const totalSets = currentExercise.prescribed_sets || 3;
        if (nextSetNumber < totalSets) {
          startRestTimer();
        }
      }
    } catch (error) {
      console.error("Failed to log set:", error);
    } finally {
      setLoading(false);
    }
  }

  function goToNextExercise() {
    if (currentExerciseIndex < day.exercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
      setCurrentWeight("");
      setCurrentReps("");
      setCurrentRpe("");
      setRestTimer(null);
      setTimerActive(false);
    }
  }

  function goToPreviousExercise() {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(currentExerciseIndex - 1);
      setRestTimer(null);
      setTimerActive(false);
    }
  }

  async function finishWorkout() {
    if (!sessionId) return;

    try {
      await fetch(`/api/sessions/${sessionId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ended_at: new Date().toISOString() }),
      });

      router.push("/calendar");
    } catch (error) {
      console.error("Failed to finish workout:", error);
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <main className="min-h-screen p-8 pb-32">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/workout"
          className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 text-sm mb-6"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Cancel Workout
        </Link>

        {/* Header */}
        <div className="mb-8">
          <p className="text-sm text-gray-600 mb-1">{template.name}</p>
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            {day.name}
          </h1>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <span>
              Exercise {currentExerciseIndex + 1} of {day.exercises.length}
            </span>
            <span>•</span>
            <span>
              Set {nextSetNumber} of {currentExercise.prescribed_sets || 3}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8 bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-orange-600 to-red-600 h-2 rounded-full transition-all"
            style={{
              width: `${((currentExerciseIndex + 1) / day.exercises.length) * 100}%`,
            }}
          />
        </div>

        {/* Current Exercise */}
        <div className="glass-effect p-6 rounded-2xl mb-6">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">{currentExercise.exercise.name}</h2>

          {currentExercise.prescribed_reps_min && currentExercise.prescribed_reps_max && (
            <div className="bg-orange-50 p-4 rounded-xl mb-6">
              <p className="text-lg font-semibold text-gray-800">
                Target:{" "}
                {currentExercise.prescribed_reps_min === currentExercise.prescribed_reps_max
                  ? `${currentExercise.prescribed_reps_min} reps`
                  : `${currentExercise.prescribed_reps_min}-${currentExercise.prescribed_reps_max} reps`}
              </p>
            </div>
          )}

          {/* Logged Sets */}
          {currentSets.length > 0 && (
            <div className="mb-6 space-y-2">
              <h3 className="text-sm font-semibold text-gray-600 mb-3">COMPLETED SETS</h3>
              {currentSets.map((set) => (
                <div key={set.set_number} className="bg-white p-3 rounded-lg flex items-center gap-4">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="font-bold text-gray-800">Set {set.set_number}</span>
                  <span className="text-gray-600">
                    {set.weight} lbs × {set.reps} reps
                  </span>
                  {set.rpe && <span className="text-gray-500">RPE {set.rpe}</span>}
                </div>
              ))}
            </div>
          )}

          {/* Log Set Form */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Weight (lbs) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={currentWeight}
                  onChange={(e) => setCurrentWeight(e.target.value)}
                  className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-lg font-bold"
                  placeholder="135"
                  step="2.5"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Reps <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={currentReps}
                  onChange={(e) => setCurrentReps(e.target.value)}
                  className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-lg font-bold"
                  placeholder="8"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                RPE (optional)
              </label>
              <input
                type="number"
                value={currentRpe}
                onChange={(e) => setCurrentRpe(e.target.value)}
                className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                placeholder="7.5"
                step="0.5"
                min="1"
                max="10"
              />
            </div>

            <button
              onClick={logSet}
              disabled={!currentWeight || !currentReps || loading}
              className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
            >
              {loading ? "Logging..." : `Log Set ${nextSetNumber}`}
            </button>
          </div>
        </div>

        {/* Rest Timer */}
        {timerActive && restTimer !== null && (
          <div className="glass-effect p-6 rounded-2xl mb-6">
            <div className="text-center">
              <p className="text-sm font-semibold text-gray-600 mb-2">REST TIMER</p>
              <p className="text-6xl font-bold text-gray-800 mb-4">{formatTime(restTimer)}</p>
              <div className="flex gap-2 justify-center">
                <button
                  onClick={() => adjustTimer(-15)}
                  className="bg-gray-200 px-4 py-2 rounded-lg font-semibold hover:bg-gray-300"
                >
                  -15s
                </button>
                <button
                  onClick={() => adjustTimer(15)}
                  className="bg-gray-200 px-4 py-2 rounded-lg font-semibold hover:bg-gray-300"
                >
                  +15s
                </button>
                <button
                  onClick={() => setTimerActive(false)}
                  className="bg-red-100 text-red-700 px-4 py-2 rounded-lg font-semibold hover:bg-red-200"
                >
                  Skip
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex gap-4">
          <button
            onClick={goToPreviousExercise}
            disabled={currentExerciseIndex === 0}
            className="flex-1 bg-gray-200 text-gray-700 px-6 py-4 rounded-xl font-semibold hover:bg-gray-300 transition-colors disabled:opacity-50"
          >
            ← Previous Exercise
          </button>
          {currentExerciseIndex < day.exercises.length - 1 ? (
            <button
              onClick={goToNextExercise}
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              Next Exercise →
            </button>
          ) : (
            <button
              onClick={finishWorkout}
              className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              Finish Workout ✓
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
