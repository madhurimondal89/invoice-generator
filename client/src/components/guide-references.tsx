import { Link } from "wouter";
import { ExternalLink, BookOpen } from "lucide-react";

export interface GuideCitation {
  label: string;
  url: string;
  source: string;
}

export interface RelatedGuide {
  title: string;
  href: string;
}

interface GuideReferencesProps {
  citations: GuideCitation[];
  relatedGuides: RelatedGuide[];
}

export function GuideReferences({ citations, relatedGuides }: GuideReferencesProps) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-200 not-prose">
      <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
          Official References &amp; Citations
        </h3>
        <ul className="space-y-2 text-xs">
          {citations.map((c, idx) => (
            <li key={idx}>
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-blue-600 hover:underline font-medium"
              >
                <span>{c.label}</span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
              <span className="text-slate-500 ml-1">— {c.source}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
          <BookOpen className="w-4 h-4 text-blue-600" />
          <span>Related Billing Guides</span>
        </h3>
        <ul className="space-y-2 text-xs">
          {relatedGuides.map((g, idx) => (
            <li key={idx}>
              <Link href={g.href} className="text-blue-600 hover:underline font-medium">
                {g.title} →
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
