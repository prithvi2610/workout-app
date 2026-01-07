"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewExercisePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      primary_muscle_group: formData.get("primary_muscle_group") as string,
      equipment: formData.get("equipment") as string,
      youtube_url: formData.get("youtube_url") as string,
      notes: formData.get("notes") as string,
      default_sets: formData.get("default_sets")
        ? parseInt(formData.get("default_sets") as string)
        : null,
      default_reps_min: formData.get("default_reps_min")
        ? parseInt(formData.get("default_reps_min") as string)
        : null,
      default_reps_max: formData.get("default_reps_max")
        ? parseInt(formData.get("default_reps_max") as string)
        : null,
      default_rest_seconds: formData.get("default_rest_seconds")
        ? parseInt(formData.get("default_rest_seconds") as string)
        : null,
    };

    try {
      const response = await fetch("/api/exercises", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to create exercise");
      }

      const exercise = await response.json();
      router.push(`/exercises/${exercise.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create exercise");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/exercises"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm mb-6"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Exercise Library
        </Link>

        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Add New Exercise
          </h1>
          <p className="text-gray-600">Create a new exercise with defaults and optional video</p>
        </div>

        {error && (
          <div className="mb-6 p-4 glass-effect border-2 border-red-200 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-5 h-5 text-red-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </div>
              <p className="text-red-800 font-medium">{error}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Info Section */}
          <div className="glass-effect p-6 rounded-2xl space-y-6">
            <h2 className="text-lg font-semibold text-gray-800">Basic Information</h2>

            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                Exercise Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                placeholder="e.g., Bench Press"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="primary_muscle_group"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Primary Muscle Group
                </label>
                <input
                  type="text"
                  id="primary_muscle_group"
                  name="primary_muscle_group"
                  className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  placeholder="e.g., Chest"
                />
              </div>

              <div>
                <label
                  htmlFor="equipment"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Equipment
                </label>
                <input
                  type="text"
                  id="equipment"
                  name="equipment"
                  className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  placeholder="e.g., Barbell"
                />
              </div>
            </div>

            {/* YouTube Link */}
            <div>
              <label
                htmlFor="youtube_url"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                YouTube Link
                <span className="text-gray-400 font-normal ml-2">(optional)</span>
              </label>
              <input
                type="url"
                id="youtube_url"
                name="youtube_url"
                className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                placeholder="https://www.youtube.com/watch?v=..."
              />
              <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Paste a YouTube URL to add form guidance video
              </p>
            </div>
          </div>

          {/* Default Settings */}
          <div className="glass-effect p-6 rounded-2xl space-y-6">
            <h2 className="text-lg font-semibold text-gray-800">Default Workout Settings</h2>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="default_sets"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Sets
                </label>
                <input
                  type="number"
                  id="default_sets"
                  name="default_sets"
                  min="1"
                  className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  placeholder="4"
                />
              </div>

              <div>
                <label
                  htmlFor="default_reps_min"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Reps Min
                </label>
                <input
                  type="number"
                  id="default_reps_min"
                  name="default_reps_min"
                  min="1"
                  className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  placeholder="6"
                />
              </div>

              <div>
                <label
                  htmlFor="default_reps_max"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Reps Max
                </label>
                <input
                  type="number"
                  id="default_reps_max"
                  name="default_reps_max"
                  min="1"
                  className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  placeholder="8"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="default_rest_seconds"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Rest Time (seconds)
              </label>
              <input
                type="number"
                id="default_rest_seconds"
                name="default_rest_seconds"
                min="0"
                step="15"
                className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                placeholder="180"
              />
            </div>
          </div>

          {/* Notes */}
          <div className="glass-effect p-6 rounded-2xl">
            <label htmlFor="notes" className="block text-sm font-semibold text-gray-700 mb-2">
              Notes
              <span className="text-gray-400 font-normal ml-2">(optional)</span>
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={4}
              className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none"
              placeholder="Any additional notes or cues..."
            />
          </div>

          {/* Submit */}
          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 gradient-primary text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {loading ? "Creating..." : "Create Exercise"}
            </button>
            <Link
              href="/exercises"
              className="px-8 py-4 glass-effect rounded-xl font-semibold hover:bg-white transition-all text-center"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
