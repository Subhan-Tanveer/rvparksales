import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageBand from '@/components/PageBand';
import { SITE, loadContent, listingsForSale } from '@/lib/content';
import { JsonLd, absUrl, breadcrumbs, ORG_ID } from '@/lib/seo';
import { GUIDES, guideBySlug, guideText, readMinutes, sectionId, GUIDES_UPDATED, GUIDES_UPDATED_TEXT } from '@/lib/guides';
import '../../../guides.css';

export const dynamicParams = false;
export const generateStaticParams = () => GUIDES.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const g = guideBySlug(slug);
  if (!g) return {};
  return {
    title: { absolute: `${g.title} | RV Park Sales` },
    description: g.desc,
    alternates: { canonical: `/guides/${g.slug}/` },
    openGraph: { type: 'article', title: g.title, description: g.desc, url: `/guides/${g.slug}/`, publishedTime: GUIDES_UPDATED, modifiedTime: GUIDES_UPDATED },
  };
}

export default async function GuidePage({ params }) {
  await loadContent();
  const { slug } = await params;
  const g = guideBySlug(slug);
  if (!g) notFound();
  const url = `${SITE.url}/guides/${g.slug}/`;
  const rel = g.rel.map(guideBySlug).filter(Boolean);
  const forSale = listingsForSale().length;
  const jsonLd = [
    {
      '@type': 'BlogPosting', '@id': `${url}#article`, headline: g.h1, name: g.title, description: g.desc, abstract: g.short,
      url, mainEntityOfPage: url, datePublished: GUIDES_UPDATED, dateModified: GUIDES_UPDATED, inLanguage: 'en-US',
      image: absUrl('/images/site/Parks-for-sale.webp'), keywords: g.kw, articleSection: g.cat,
      author: { '@type': 'Person', name: 'Marie Hansen', url: `${SITE.url}/about-selling-an-rv-park/` },
      publisher: { '@id': ORG_ID },
      ...(g.src.length ? { citation: g.src.map(([name, u]) => ({ '@type': 'CreativeWork', name, url: u })) } : {}),
    },
    { '@type': 'FAQPage', mainEntity: g.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    breadcrumbs([['Home', '/'], ['Guides', '/guides/'], [g.h1]]),
  ];
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageBand title={g.h1} kicker={`${g.cat} guide`} sub={g.desc} crumbs={[{ label: 'Guides', href: '/guides/' }, { label: g.h1 }]} compact />
      <section className="l-section gd-sec">
        <div className="l-section-h gd-grid">
          <article className="gd-main">
            <p className="gd-meta">
              <span>Updated <time dateTime={GUIDES_UPDATED}>{GUIDES_UPDATED_TEXT}</time></span>
              <span>{readMinutes(g)} min read</span>
              <span>By Marie Hansen, RVParkSales.com</span>
            </p>
            <div className="gd-ans">
              <b>Short answer</b>
              <p>{g.short}</p>
            </div>
            <nav className="gd-toc" aria-label="On this page">
              <b>On this page</b>
              <ol>{g.sections.map(([h]) => <li key={h}><a href={`#${sectionId(h)}`}>{h}</a></li>)}<li><a href="#faq">Questions</a></li></ol>
            </nav>
            <div className="prose gd-prose">
              {g.sections.map(([h, html]) => (
                <section key={h} id={sectionId(h)}>
                  <h2>{h}</h2>
                  <div dangerouslySetInnerHTML={{ __html: html }} />
                </section>
              ))}
              <section id="faq">
                <h2>Questions</h2>
                {g.faq.map(([q, a]) => (
                  <details key={q} className="gd-faq" open>
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
              </section>
            </div>
            {g.src.length > 0 && (
              <div className="gd-src">
                <b>Sources</b>
                <ul>{g.src.map(([name, u]) => <li key={u}><a href={u} target="_blank" rel="noopener nofollow">{name}</a></li>)}</ul>
                <p>Market figures are ranges from the sources above, not an appraisal of any park. Talk to a broker, lender or CPA about your situation.</p>
              </div>
            )}
            {rel.length > 0 && (
              <div className="gd-rel">
                <b>Keep reading</b>
                <div>{rel.map((r) => <Link key={r.slug} href={`/guides/${r.slug}/`}>{r.h1}</Link>)}</div>
              </div>
            )}
          </article>
          <aside className="gd-side">
            <div className="gd-card">
              <p className="gd-k">Buying?</p>
              <h3>{forSale} RV parks for sale now</h3>
              <p>Campgrounds, RV parks, resorts and RV / MH communities across the country.</p>
              <Link className="btn" href="/listings/?_listing_status=for-sale">Browse parks</Link>
            </div>
            <div className="gd-card gd-card-ink">
              <p className="gd-k">Selling?</p>
              <h3>Put your park in front of buyers</h3>
              <p>Sell it yourself with no commission, or with Marie as your broker.</p>
              <Link className="btn" href="/sell-my-rv-park/">Sell my RV park</Link>
              <a className="gd-call" href={SITE.calendly} target="_blank" rel="noopener">Book a free consultation</a>
            </div>
            <div className="gd-card">
              <p className="gd-k">All guides</p>
              <ul className="gd-list">{GUIDES.filter((x) => x.slug !== g.slug).slice(0, 8).map((x) => <li key={x.slug}><Link href={`/guides/${x.slug}/`}>{x.h1}</Link></li>)}</ul>
              <Link className="gd-more" href="/guides/">See every guide</Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

