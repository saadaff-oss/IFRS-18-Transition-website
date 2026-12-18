import { sources, type SourceName } from "@/app/data/sources";

// Shows a small "Source:" line with a link to the IFRS Foundation page.
// "page" is optional: the page number inside the PDF, e.g. "page 15".
export default function Source({ from, page }: { from: SourceName; page?: string }) {
  const source = sources[from];
  return (
    <p className="source">
      Source:{" "}
      <a href={source.url} target="_blank" rel="noopener noreferrer">
        {source.title}
      </a>
      {page ? `, ${page}` : ""}
    </p>
  );
}
