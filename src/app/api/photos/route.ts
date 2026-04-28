import { NextRequest, NextResponse } from "next/server";
import { getAllPhotos, getPhotoById, getPhotosByCategory, searchPhotos } from "@/lib/data/photos";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const category = searchParams.get("category");
  const query = searchParams.get("q");

  try {
    if (id) {
      const photo = await getPhotoById(id);
      if (!photo) return NextResponse.json({ error: "Not found" }, { status: 404 });
      return NextResponse.json(photo);
    }
    if (query) {
      const results = await searchPhotos(query);
      return NextResponse.json(results);
    }
    if (category) {
      const results = await getPhotosByCategory(category);
      return NextResponse.json(results);
    }
    const photos = await getAllPhotos();
    return NextResponse.json(photos);
  } catch {
    return NextResponse.json({ error: "Failed to fetch photos" }, { status: 500 });
  }
}
