import { NextRequest, NextResponse } from "next/server";
import { getAllPhotos, getPhotoById, getPhotosByCategory, searchPhotos } from "@/lib/data/photos";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const id = searchParams.get("id");
    const category = searchParams.get("category");
    const q = searchParams.get("q");

    let data;
    if (id) {
      const photo = await getPhotoById(id);
      if (!photo) return NextResponse.json({ error: { code: "NOT_FOUND", message: "Photo not found" } }, { status: 404 });
      data = photo;
    } else if (category) {
      data = await getPhotosByCategory(category);
    } else if (q) {
      data = await searchPhotos(q);
    } else {
      data = await getAllPhotos();
    }

    const response = NextResponse.json(data);
    response.headers.set("Cache-Control", "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400");
    response.headers.set("CDN-Cache-Control", "public, max-age=86400");
    return response;
  } catch {
    return NextResponse.json({ error: { code: "INTERNAL_ERROR", message: "Internal server error" } }, { status: 500 });
  }
}
