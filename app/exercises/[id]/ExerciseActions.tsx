"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function ExerciseActions({
  exerciseId,
  isArchived,
}: {
  exerciseId: string;
  isArchived: boolean;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleArchive() {
    if (!confirm("Are you sure you want to archive this exercise?")) return;

    setLoading(true);
    try {
      const response = await fetch(`/api/exercises/${exerciseId}/archive`, {
        method: "POST",
      });

      if (!response.ok) throw new Error("Failed to archive");

      router.push("/exercises");
      router.refresh();
    } catch (error) {
      alert("Failed to archive exercise");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    if (
      !confirm(
        "Are you sure you want to permanently delete this exercise? This cannot be undone."
      )
    )
      return;

    setLoading(true);
    try {
      const response = await fetch(`/api/exercises/${exerciseId}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete");

      router.push("/exercises");
      router.refresh();
    } catch (error) {
      alert("Failed to delete exercise");
    } finally {
      setLoading(false);
    }
  }

  if (isArchived) {
    return (
      <button
        onClick={handleDelete}
        disabled={loading}
        className="bg-gradient-to-r from-red-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
      >
        {loading ? "Deleting..." : "Delete"}
      </button>
    );
  }

  return (
    <button
      onClick={handleArchive}
      disabled={loading}
      className="gradient-secondary text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
    >
      {loading ? "Archiving..." : "Archive"}
    </button>
  );
}
