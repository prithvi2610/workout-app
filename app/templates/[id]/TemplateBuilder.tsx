"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Exercise = {
  id: string;
  name: string;
  primary_muscle_group: string | null;
  equipment: string | null;
  default_sets: number | null;
  default_reps_min: number | null;
  default_reps_max: number | null;
  default_rest_seconds: number | null;
};

type WorkoutDayExercise = {
  id: string;
  exercise_id: string;
  order_index: number;
  prescribed_sets: number | null;
  prescribed_reps_min: number | null;
  prescribed_reps_max: number | null;
  prescribed_rest_seconds: number | null;
  notes: string | null;
  exercise: Exercise;
};

type WorkoutDay = {
  id: string;
  name: string;
  order_index: number;
  exercises: WorkoutDayExercise[];
};

type Template = {
  id: string;
  name: string;
  days_per_week: number | null;
  workout_days: WorkoutDay[];
};

export function TemplateBuilder({
  template: initialTemplate,
  exercises,
}: {
  template: Template;
  exercises: Exercise[];
}) {
  const router = useRouter();
  const [template, setTemplate] = useState(initialTemplate);
  const [showAddDay, setShowAddDay] = useState(false);
  const [showAddExercise, setShowAddExercise] = useState<string | null>(null);
  const [newDayName, setNewDayName] = useState("");
  const [selectedExercise, setSelectedExercise] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleAddDay() {
    if (!newDayName.trim()) return;

    setLoading(true);
    try {
      const response = await fetch(`/api/templates/${template.id}/days`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newDayName }),
      });

      if (response.ok) {
        router.refresh();
        setNewDayName("");
        setShowAddDay(false);
      }
    } catch (error) {
      console.error("Failed to add day:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteDay(dayId: string) {
    if (!confirm("Are you sure you want to delete this workout day?")) return;

    try {
      const response = await fetch(`/api/templates/${template.id}/days/${dayId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        router.refresh();
      }
    } catch (error) {
      console.error("Failed to delete day:", error);
    }
  }

  async function handleAddExercise(dayId: string) {
    if (!selectedExercise) return;

    setLoading(true);
    try {
      const response = await fetch(`/api/templates/${template.id}/days/${dayId}/exercises`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ exercise_id: selectedExercise }),
      });

      if (response.ok) {
        router.refresh();
        setSelectedExercise("");
        setShowAddExercise(null);
      }
    } catch (error) {
      console.error("Failed to add exercise:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleRemoveExercise(dayId: string, exerciseId: string) {
    try {
      const response = await fetch(
        `/api/templates/${template.id}/days/${dayId}/exercises/${exerciseId}`,
        {
          method: "DELETE",
        }
      );

      if (response.ok) {
        router.refresh();
      }
    } catch (error) {
      console.error("Failed to remove exercise:", error);
    }
  }

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/templates"
          className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 text-sm mb-6"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Templates
        </Link>

        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              {template.name}
            </h1>
            {template.days_per_week && (
              <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                {template.days_per_week} days/week
              </span>
            )}
          </div>
        </div>

        {/* Workout Days */}
        <div className="space-y-6">
          {template.workout_days.map((day) => (
            <div key={day.id} className="glass-effect p-6 rounded-2xl">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-800">{day.name}</h2>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowAddExercise(day.id)}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg font-semibold hover:shadow-lg transition-all text-sm"
                  >
                    + Add Exercise
                  </button>
                  <button
                    onClick={() => handleDeleteDay(day.id)}
                    className="bg-red-100 text-red-700 px-4 py-2 rounded-lg font-semibold hover:bg-red-200 transition-all text-sm"
                  >
                    Delete Day
                  </button>
                </div>
              </div>

              {/* Add Exercise Form */}
              {showAddExercise === day.id && (
                <div className="mb-4 p-4 bg-blue-50 rounded-xl">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Select Exercise
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={selectedExercise}
                      onChange={(e) => setSelectedExercise(e.target.value)}
                      className="flex-1 px-4 py-2 bg-white border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Choose an exercise...</option>
                      {exercises.map((ex) => (
                        <option key={ex.id} value={ex.id}>
                          {ex.name}
                          {ex.primary_muscle_group && ` - ${ex.primary_muscle_group}`}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => handleAddExercise(day.id)}
                      disabled={!selectedExercise || loading}
                      className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50"
                    >
                      Add
                    </button>
                    <button
                      onClick={() => {
                        setShowAddExercise(null);
                        setSelectedExercise("");
                      }}
                      className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {/* Exercise List */}
              {day.exercises.length === 0 ? (
                <p className="text-gray-500 italic text-center py-8">
                  No exercises added yet. Click "Add Exercise" to get started.
                </p>
              ) : (
                <div className="space-y-3">
                  {day.exercises.map((ex, index) => (
                    <div key={ex.id} className="bg-white p-4 rounded-xl flex items-center gap-4">
                      <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center font-bold text-gray-600">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800">{ex.exercise.name}</h3>
                        <div className="text-sm text-gray-600 flex items-center gap-4 mt-1">
                          {ex.prescribed_sets && <span>{ex.prescribed_sets} sets</span>}
                          {ex.prescribed_reps_min && ex.prescribed_reps_max && (
                            <span>
                              {ex.prescribed_reps_min === ex.prescribed_reps_max
                                ? `${ex.prescribed_reps_min} reps`
                                : `${ex.prescribed_reps_min}-${ex.prescribed_reps_max} reps`}
                            </span>
                          )}
                          {ex.prescribed_rest_seconds && (
                            <span>{ex.prescribed_rest_seconds}s rest</span>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveExercise(day.id, ex.id)}
                        className="text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Add Day Button */}
          {!showAddDay ? (
            <button
              onClick={() => setShowAddDay(true)}
              className="w-full glass-effect p-6 rounded-2xl border-2 border-dashed border-gray-300 hover:border-green-500 transition-colors flex items-center justify-center gap-2 text-gray-600 hover:text-green-600 font-semibold"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Add Workout Day
            </button>
          ) : (
            <div className="glass-effect p-6 rounded-2xl">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Workout Day Name
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newDayName}
                  onChange={(e) => setNewDayName(e.target.value)}
                  placeholder="e.g., Push Day, Pull Day, Leg Day"
                  className="flex-1 px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleAddDay();
                  }}
                />
                <button
                  onClick={handleAddDay}
                  disabled={!newDayName.trim() || loading}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50"
                >
                  Add Day
                </button>
                <button
                  onClick={() => {
                    setShowAddDay(false);
                    setNewDayName("");
                  }}
                  className="bg-gray-200 text-gray-700 px-4 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        {template.workout_days.length === 0 && !showAddDay && (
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
                  d="M12 4v16m8-8H4"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-700 mb-3">No workout days yet</h2>
            <p className="text-gray-600 mb-6">Add your first workout day to start building!</p>
            <button
              onClick={() => setShowAddDay(true)}
              className="inline-block bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105"
            >
              Add Your First Day
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
