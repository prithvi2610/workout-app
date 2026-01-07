"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Exercise } from "@prisma/client";

export function EditExerciseForm({ exercise }: { exercise: Exercise }) {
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
      const response = await fetch(`/api/exercises/${exercise.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to update exercise");
      }

      router.push(`/exercises/${exercise.id}`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update exercise");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-2xl mx-auto">
        <Link
          href={`/exercises/${exercise.id}`}
          className="text-blue-600 hover:underline text-sm mb-2 block"
        >
          ← Back to Exercise
        </Link>
        <h1 className="text-4xl font-bold mb-8">Edit Exercise</h1>

        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-800 rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-2">
              Exercise Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              defaultValue={exercise.name}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., Bench Press"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="primary_muscle_group" className="block text-sm font-medium mb-2">
                Primary Muscle Group
              </label>
              <input
                type="text"
                id="primary_muscle_group"
                name="primary_muscle_group"
                defaultValue={exercise.primary_muscle_group || ""}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., Chest"
              />
            </div>

            <div>
              <label htmlFor="equipment" className="block text-sm font-medium mb-2">
                Equipment
              </label>
              <input
                type="text"
                id="equipment"
                name="equipment"
                defaultValue={exercise.equipment || ""}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., Barbell"
              />
            </div>
          </div>

          {/* YouTube Link */}
          <div>
            <label htmlFor="youtube_url" className="block text-sm font-medium mb-2">
              YouTube Link (optional)
            </label>
            <input
              type="url"
              id="youtube_url"
              name="youtube_url"
              defaultValue={exercise.youtube_url || ""}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="https://www.youtube.com/watch?v=..."
            />
            <p className="text-xs text-gray-500 mt-1">
              Paste a YouTube URL to add form guidance video
            </p>
          </div>

          {/* Default Settings */}
          <div className="border-t pt-6">
            <h2 className="text-lg font-semibold mb-4">Default Workout Settings</h2>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label htmlFor="default_sets" className="block text-sm font-medium mb-2">
                  Sets
                </label>
                <input
                  type="number"
                  id="default_sets"
                  name="default_sets"
                  min="1"
                  defaultValue={exercise.default_sets || ""}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., 4"
                />
              </div>

              <div>
                <label htmlFor="default_reps_min" className="block text-sm font-medium mb-2">
                  Reps Min
                </label>
                <input
                  type="number"
                  id="default_reps_min"
                  name="default_reps_min"
                  min="1"
                  defaultValue={exercise.default_reps_min || ""}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., 6"
                />
              </div>

              <div>
                <label htmlFor="default_reps_max" className="block text-sm font-medium mb-2">
                  Reps Max
                </label>
                <input
                  type="number"
                  id="default_reps_max"
                  name="default_reps_max"
                  min="1"
                  defaultValue={exercise.default_reps_max || ""}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., 8"
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="default_rest_seconds" className="block text-sm font-medium mb-2">
                Rest Time (seconds)
              </label>
              <input
                type="number"
                id="default_rest_seconds"
                name="default_rest_seconds"
                min="0"
                step="15"
                defaultValue={exercise.default_rest_seconds || ""}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., 180"
              />
            </div>
          </div>

          {/* Notes */}
          <div>
            <label htmlFor="notes" className="block text-sm font-medium mb-2">
              Notes
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              defaultValue={exercise.notes || ""}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Any additional notes or cues..."
            />
          </div>

          {/* Submit */}
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
            <Link
              href={`/exercises/${exercise.id}`}
              className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition-colors text-center"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
