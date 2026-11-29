import Link from 'next/link';
import { guideBySlug } from '@/lib/guides';
import '../app/guides.css';

// A row of guide cards placed on high traffic pages, so every money page links
// into the guides and the guides pass authority back (internal linking).
export default function GuidesStrip({ title = 'RV park guides', picks }) {
  const list = picks.map(guideBySlug).filter(Boolean);
  return (
    <section className="gd-strip">
      <div className="l-section-h">
        <div className="gd-strip-h">
          <h2>{title}</h2>
          <Link className="gd-more" href="/guides/">All guides</Link>
        </div>
        <div className="gd-cards">
          {list.map((g) => (
            <Link key={g.slug} href={`/guides/${g.slug}/`} className="gd-tile">
              <span className="gd-k">{g.cat} guide</span>
              <h3>{g.h1}</h3>
              <p>{g.short.split('. ')[0]}.</p>
              <span className="gd-go">Read the guide</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
