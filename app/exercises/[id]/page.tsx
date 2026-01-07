import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ExerciseActions } from "./ExerciseActions";

export default async function ExerciseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const exercise = await prisma.exercise.findUnique({
    where: { id },
  });

  if (!exercise) {
    notFound();
  }

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/exercises"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm mb-6"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Exercise Library
        </Link>

        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {exercise.name}
            </h1>
            <div className="flex items-center gap-3">
              {exercise.primary_muscle_group && (
                <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                  {exercise.primary_muscle_group}
                </span>
              )}
              {exercise.equipment && (
                <span className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full text-sm font-semibold">
                  {exercise.equipment}
                </span>
              )}
              {exercise.is_archived && (
                <span className="px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-semibold">
                  Archived
                </span>
              )}
            </div>
          </div>
          <div className="flex gap-3">
            <Link
              href={`/exercises/${exercise.id}/edit`}
              className="gradient-primary text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105"
            >
              Edit
            </Link>
            <ExerciseActions exerciseId={exercise.id} isArchived={exercise.is_archived} />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content - Video + Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video Embed */}
            {exercise.youtube_video_id && (
              <div className="glass-effect p-6 rounded-2xl">
                <h2 className="text-xl font-semibold mb-4 text-gray-800">Form Video</h2>
                <div className="aspect-video bg-black rounded-xl overflow-hidden mb-4 shadow-lg">
                  <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${exercise.youtube_video_id}`}
                    title={exercise.name}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                {exercise.youtube_url && (
                  <a
                    href={exercise.youtube_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors"
                  >
                    Open in YouTube
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                )}
              </div>
            )}

            {/* Exercise Details */}
            {(exercise.notes || !exercise.youtube_video_id) && (
              <div className="glass-effect p-6 rounded-2xl">
                <h2 className="text-xl font-semibold mb-4 text-gray-800">Exercise Details</h2>
                {exercise.notes && (
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <p className="text-gray-700">{exercise.notes}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sidebar - Default Settings */}
          <div className="space-y-6">
            <div className="glass-effect p-6 rounded-2xl">
              <h2 className="text-xl font-semibold mb-6 text-gray-800">Default Settings</h2>

              {exercise.default_sets || exercise.default_reps_min || exercise.default_rest_seconds ? (
                <div className="space-y-4">
                  {exercise.default_sets && (
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        <span className="text-sm font-medium text-gray-600">Sets</span>
                      </div>
                      <p className="text-3xl font-bold text-gray-900">{exercise.default_sets}</p>
                    </div>
                  )}

                  {exercise.default_reps_min && exercise.default_reps_max && (
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        <span className="text-sm font-medium text-gray-600">Reps</span>
                      </div>
                      <p className="text-3xl font-bold text-gray-900">
                        {exercise.default_reps_min === exercise.default_reps_max
                          ? exercise.default_reps_min
                          : `${exercise.default_reps_min}-${exercise.default_reps_max}`}
                      </p>
                    </div>
                  )}

                  {exercise.default_rest_seconds && (
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-sm font-medium text-gray-600">Rest</span>
                      </div>
                      <p className="text-3xl font-bold text-gray-900">{exercise.default_rest_seconds}s</p>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-gray-500 italic text-center py-4">No default settings configured</p>
              )}
            </div>

            {/* Metadata */}
            <div className="glass-effect p-6 rounded-2xl">
              <h3 className="text-sm font-semibold text-gray-600 mb-4">METADATA</h3>
              <div className="space-y-3 text-sm text-gray-600">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Created</p>
                  <p className="font-medium">{new Date(exercise.created_at).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Last Updated</p>
                  <p className="font-medium">{new Date(exercise.updated_at).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
