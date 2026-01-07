import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { extractYoutubeVideoId, isValidYoutubeUrl } from "@/lib/youtube";

// GET /api/exercises - List all exercises (excluding archived by default)
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const includeArchived = searchParams.get("includeArchived") === "true";

    const exercises = await prisma.exercise.findMany({
      where: includeArchived ? {} : { is_archived: false },
      orderBy: { created_at: "desc" },
    });

    return NextResponse.json(exercises);
  } catch (error) {
    console.error("Error fetching exercises:", error);
    return NextResponse.json({ error: "Failed to fetch exercises" }, { status: 500 });
  }
}

// POST /api/exercises - Create new exercise
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, youtube_url, ...rest } = body;

    // Validate required fields
    if (!name || !name.trim()) {
      return NextResponse.json({ error: "Exercise name is required" }, { status: 400 });
    }

    // Validate YouTube URL if provided
    let youtube_video_id = null;
    if (youtube_url) {
      if (!isValidYoutubeUrl(youtube_url)) {
        return NextResponse.json(
          { error: "Invalid YouTube URL format" },
          { status: 400 }
        );
      }
      youtube_video_id = extractYoutubeVideoId(youtube_url);
    }

    const exercise = await prisma.exercise.create({
      data: {
        name: name.trim(),
        youtube_url: youtube_url || null,
        youtube_video_id,
        ...rest,
      },
    });

    return NextResponse.json(exercise, { status: 201 });
  } catch (error) {
    console.error("Error creating exercise:", error);
    return NextResponse.json({ error: "Failed to create exercise" }, { status: 500 });
  }
}
