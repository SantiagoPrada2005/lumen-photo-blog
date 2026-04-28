import { NextRequest, NextResponse } from "next/server";
import { getAllPhotos, getPhotoById, getPhotosByCategory, searchPhotos } from "@/lib/data/photos";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const id = searchParams.get("id");
    const category = searchParams.get("category");
    const q = searchParams.get("q");
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "24", 10)));

    let data;
    if (id) {
      const photo = await getPhotoById(id);
      if (!photo) return NextResponse.json({ error: { code: "NOT_FOUND", message: "Photo not found" } }, { status: 404 });
      const response = NextResponse.json(photo);
      response.headers.set("Cache-Control", "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400");
      response.headers.set("CDN-Cache-Control", "public, max-age=86400");
      return response;
    }

    if (q) {
      data = await searchPhotos(q);
      const response = NextResponse.json(data);
      response.headers.set("Cache-Control", "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400");
      response.headers.set("CDN-Cache-Control", "public, max-age=86400");
      return response;
    }

    data = category ? await getPhotosByCategory(category) : await getAllPhotos();

    if (Array.isArray(data)) {
      const total = data.length;
      const totalPages = Math.ceil(total / limit);
      const start = (page - 1) * limit;
      const paged = data.slice(start, start + limit);

      const response = NextResponse.json({ data: paged, total, page, totalPages });
      response.headers.set("Cache-Control", "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400");
      response.headers.set("CDN-Cache-Control", "public, max-age=86400");
      return response;
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: { code: "INTERNAL_ERROR", message: "Internal server error" } }, { status: 500 });
  }
}
