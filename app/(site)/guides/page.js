import Link from 'next/link';
import PageBand from '@/components/PageBand';
import { SITE } from '@/lib/content';
import { JsonLd, breadcrumbs, ORG_ID } from '@/lib/seo';
import { GUIDES, GUIDE_CATS, GUIDES_UPDATED_TEXT, readMinutes } from '@/lib/guides';
import '../../guides.css';

export const metadata = {
  title: { absolute: 'RV Park Buying & Selling Guides (2026) | RV Park Sales' },
  description: 'Free 2026 guides for RV park buyers and sellers: cap rates, prices per site, valuation, financing, due diligence, taxes and how to sell an RV park or campground.',
  alternates: { canonical: '/guides/', types: { 'application/rss+xml': '/guides/feed.xml' } },
};

export default function GuidesHub() {
  const url = `${SITE.url}/guides/`;
  return (
    <>
      <JsonLd data={[
        { '@type': 'CollectionPage', '@id': url, url, name: 'RV park buying and selling guides', publisher: { '@id': ORG_ID },
          mainEntity: { '@type': 'ItemList', itemListElement: GUIDES.map((g, i) => ({ '@type': 'ListItem', position: i + 1, url: `${url}${g.slug}/`, name: g.h1 })) } },
        breadcrumbs([['Home', '/'], ['Guides']]),
      ]} />
      <PageBand title="RV Park Guides" kicker="Buy, sell, finance" sub={`Straight answers for RV park and campground buyers and sellers, with 2026 market numbers. Updated ${GUIDES_UPDATED_TEXT}.`} crumbs={[{ label: 'Guides' }]} compact />
      <section className="l-section gd-sec">
        <div className="l-section-h">
          {GUIDE_CATS.map((cat) => {
            const list = GUIDES.filter((g) => g.cat === cat);
            if (!list.length) return null;
            return (
              <div key={cat} className="gd-cat">
                <h2 className="gd-cat-h">{cat}</h2>
                <div className="gd-cards">
                  {list.map((g) => (
                    <Link key={g.slug} href={`/guides/${g.slug}/`} className="gd-tile">
                      <span className="gd-k">{g.cat} · {readMinutes(g)} min</span>
                      <h3>{g.h1}</h3>
                      <p>{g.short.split('. ')[0]}.</p>
                      <span className="gd-go">Read the guide</span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
          <div className="gd-cta">
            <div>
              <h2>Ready to buy or sell?</h2>
              <p>Browse RV parks for sale nationwide, or put your park in front of buyers.</p>
            </div>
            <div className="gd-cta-b">
              <Link className="btn" href="/listings/?_listing_status=for-sale">Browse parks for sale</Link>
              <Link className="btn btn-2" href="/sell-my-rv-park/">Sell my RV park</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
