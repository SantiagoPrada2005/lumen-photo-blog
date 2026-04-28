import { getAllJournalEntries } from "@/lib/data/journal";

export async function GET() {
  const entries = await getAllJournalEntries();
  const sorted = [...entries].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const items = sorted
    .map(
      (entry) => `    <item>
      <title><![CDATA[${entry.title}]]></title>
      <link>https://lumen.gallery/journal/${entry.slug}</link>
      <description><![CDATA[${entry.excerpt}]]></description>
      <author>${entry.author}</author>
      <pubDate>${new Date(entry.date).toUTCString()}</pubDate>
      <guid>https://lumen.gallery/journal/${entry.slug}</guid>
    </item>`,
    )
    .join("\n");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>LUMEN — Fine Art Photography Journal</title>
    <link>https://lumen.gallery/journal</link>
    <description>Essays, interviews, and dispatches from the frontiers of fine art photography.</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="https://lumen.gallery/rss.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
