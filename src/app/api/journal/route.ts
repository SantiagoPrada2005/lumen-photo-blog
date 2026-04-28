import { NextRequest, NextResponse } from "next/server";
import { getAllJournalEntries, getJournalEntryBySlug, searchJournal } from "@/lib/data/journal";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");
  const query = searchParams.get("q");

  try {
    if (slug) {
      const entry = await getJournalEntryBySlug(slug);
      if (!entry) return NextResponse.json({ error: "Not found" }, { status: 404 });
      return NextResponse.json(entry);
    }
    if (query) {
      const results = await searchJournal(query);
      return NextResponse.json(results);
    }
    const entries = await getAllJournalEntries();
    return NextResponse.json(entries);
  } catch {
    return NextResponse.json({ error: "Failed to fetch journal entries" }, { status: 500 });
  }
}
