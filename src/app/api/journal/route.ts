import { NextRequest, NextResponse } from "next/server";
import { getAllJournalEntries, getJournalEntryBySlug, searchJournal } from "@/lib/data/journal";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const slug = searchParams.get("slug");
    const q = searchParams.get("q");

    let data;
    if (slug) {
      const entry = await getJournalEntryBySlug(slug);
      if (!entry) return NextResponse.json({ error: { code: "NOT_FOUND", message: "Journal entry not found" } }, { status: 404 });
      data = entry;
    } else if (q) {
      data = await searchJournal(q);
    } else {
      data = await getAllJournalEntries();
    }

    const response = NextResponse.json(data);
    response.headers.set("Cache-Control", "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400");
    response.headers.set("CDN-Cache-Control", "public, max-age=86400");
    return response;
  } catch {
    return NextResponse.json({ error: { code: "INTERNAL_ERROR", message: "Internal server error" } }, { status: 500 });
  }
}
