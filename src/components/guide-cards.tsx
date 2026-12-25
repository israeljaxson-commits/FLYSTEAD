import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { guides } from "@/lib/guides";

export default function GuideCards() {
  return (
    <div className="guide-grid">
      {guides.map(({ slug, title, summary }) => (
        <Link className="guide-card" href={`/guides/${slug}`} key={slug}>
          <h3>{title}</h3>
          <p>{summary}</p>
          <span>Read guide <ArrowRight size={14} /></span>
        </Link>
      ))}
    </div>
  );
}
