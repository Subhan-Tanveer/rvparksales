// Evergreen buyer and seller guides (/guides/<slug>/), written for search
// and for AI answer engines: every guide opens with a short, quotable answer,
// then sections, FAQ (FAQPage schema), sources and related links.
// Market figures are dated and sourced; re-check them each quarter and bump
// GUIDES_UPDATED. Never state Marie's commission % or unverified claims.
import { AD_PLANS } from './plans.js';

export const GUIDES_UPDATED = '2026-11-29';
export const GUIDES_UPDATED_TEXT = 'November 29, 2026';

const diy = AD_PLANS.find((p) => p.key === 'level1');
const broker = AD_PLANS.find((p) => p.key === 'withbroker');

export const GUIDE_CATS = ['Market', 'Buying', 'Selling', 'Financing'];

const S = {
  koa: ['KOA 2026 Camping & Outdoor Hospitality Report (press release)', 'https://www.koapressroom.com/press/2026-camping-hospitality-report/'],
  koaRv: ['RV PRO: KOA report, 52M households camped in 2025', 'https://rv-pro.com/news/koa-outdoor-hospitality-report-52m-americans-camped-in-2025/'],
  rvia: ['RV Trader: RVIA lowers 2026 wholesale shipment forecast (July 2026)', 'https://www.rvtrader.com/blog/2026/07/13/rvia-lowers-2026-rv-wholesale-shipment-forecast/'],
  rviaNews: ['RVIA news and market reports', 'https://www.rvia.org/news-insights'],
  mmcg: ['MMCG Invest: US RV Park and Campground Market Outlook 2026', 'https://www.mmcginvest.com/post/us-rv-park-and-campground-market-outlook-2026-full-campgrounds-unforgiving-math'],
  newmark: ['Newmark Valuation & Advisory 2026 North American Market Survey', 'https://www.nmrk.com/insights/market-report/newmark-v-a-market-surveys'],
  kidder: ['Kidder Mathews (Hoffman Wallace) 2025 Year in Review, RV and MH park sales', 'https://eflyer.kidder.com/Kidder_Mathews/Team_Hoffman_Wallace/images/2025_Year_In_Review/2025_Year_In_Review_Newsletter.pdf'],
  woodalls: ['Woodall’s Campground Magazine: impact of a 5% Treasury on campground values', 'https://woodallscm.com/hoffman-impact-of-a-5-treasury-on-campground-values/'],
  sba7a: ['U.S. SBA: 7(a) loans', 'https://www.sba.gov/funding-programs/loans/7a-loans'],
  sba504: ['U.S. SBA: 504 loans', 'https://www.sba.gov/funding-programs/loans/504-loans'],
  irs1031: ['IRS: Like-kind exchanges, real estate tax tips', 'https://www.irs.gov/newsroom/like-kind-exchanges-real-estate-tax-tips'],
  irs705: ['IRS Topic 705: Installment sales', 'https://www.irs.gov/taxtopics/tc705'],
  gt: ['Grant Thornton: OBBBA offers new ways to accelerate depreciation', 'https://www.grantthornton.com/insights/alerts/tax/2025/insights/obbba-offers-new-ways-to-accelerate-depreciation'],
  ftc: ['FTC: Report fraud', 'https://reportfraud.ftc.gov/'],
};

export const GUIDES = [
  {
    slug: 'rv-park-cap-rates', cat: 'Market', kw: 'RV park cap rates 2026',
    title: 'RV Park Cap Rates in 2026: What Parks Are Selling For',
    h1: 'RV park cap rates in 2026',
    desc: 'Current RV park and campground cap rates for 2026 by park class, size and type, why they moved, and how to use a cap rate to price a park you want to buy or sell.',
    short: 'In 2026 most stabilized RV parks trade at cap rates of roughly 8 to 9 percent. A widely cited 2026 Newmark survey puts Class A and B RV parks near 8.0 percent and Class C parks near 9.0 percent. Small parks, seasonal parks, and parks that need work usually trade higher, often 10 to 12 percent or more, while large resort parks with long operating history can trade below 8 percent.',
    sections: [
      ['What a cap rate is', '<p>The capitalization rate is the park’s <b>net operating income (NOI)</b> divided by its price. A park that nets $240,000 a year and sells for $3,000,000 trades at an 8 percent cap rate. A higher cap rate means a lower price for the same income, and a buyer who expects more risk asks for a higher cap rate.</p>'],
      ['2026 cap rate ranges by park type', '<table><thead><tr><th>Park type</th><th>Typical 2026 range</th></tr></thead><tbody><tr><td>Class A and B parks, stabilized, strong records</td><td>About 8%</td></tr><tr><td>Class C parks, older, fewer amenities</td><td>About 9%</td></tr><tr><td>Small parks (under about 25 sites), seasonal parks</td><td>10% to 12%+</td></tr><tr><td>Value add or turnaround parks</td><td>11% to 12%+</td></tr><tr><td>Large resort parks, institutional quality</td><td>Can trade below 8%</td></tr></tbody></table><p>These are market ranges, not appraisals. The Class A, B and C figures come from Newmark’s 2026 survey as reported by MMCG Invest; individual closed sales in 2025 ranged from about 7.2 to 7.6 percent for strong West Coast parks in a Kidder Mathews year in review.</p>'],
      ['Why cap rates rose since 2021', '<p>Cap rates track borrowing costs. When the 10 year Treasury and bank loan rates climbed, buyers could no longer pay 2021 prices and still cover their loan payments, so cap rates moved up. Lenders today often quote loan constants near 9 percent on a 25 year amortization, which means a park bought at a 7 percent cap rate with heavy debt can lose money in year one. That gap is why well run parks with clean books still sell, while parks with thin records sit.</p>'],
      ['What pushes a park’s cap rate down (a higher price)', '<ul><li>Two or more years of clean profit and loss statements and tax returns that match</li><li>A high share of monthly and annual guests, or strong repeat transient demand</li><li>Full hookups with 50 amp service, good Wi-Fi, and city water and sewer</li><li>A location on an interstate or near a lake, beach, national park or major employer</li><li>Room to grow: extra land, approved expansion, or below market rates</li></ul>'],
      ['What pushes it up (a lower price)', '<ul><li>Cash income that is not on the books</li><li>Septic or well systems near the end of their life, deferred maintenance</li><li>Heavy seasonality or one big customer (for example a single pipeline crew)</li><li>Flood zone exposure or rising insurance cost</li><li>Zoning that is non conforming or permits that do not match the site count</li></ul>'],
      ['How to use a cap rate when you buy or sell', '<p>Start with a true NOI: total revenue minus every operating expense, including a management fee and a reserve for replacements, but not the mortgage or depreciation. Then divide by the cap rate that fits the park’s class and risk. Sellers who want a full price should have the books that prove the NOI. Buyers should rebuild the NOI themselves from bank deposits and tax returns. See our guide on <a href="/guides/how-to-value-an-rv-park/">how to value an RV park</a>.</p>'],
    ],
    faq: [
      ['What is a good cap rate for an RV park?', 'For a stabilized RV park in 2026, about 8 to 9 percent is typical. A buyer should expect 10 percent or more for small, seasonal or value add parks, and may accept less than 8 percent for a large resort park with years of strong records.'],
      ['Are RV park cap rates higher than mobile home park cap rates?', 'Usually yes. Mobile home parks have long term residents who own their homes, so income is steadier and cap rates are typically lower. RV parks carry more turnover and operating work, so buyers ask for a higher cap rate.'],
      ['Will RV park cap rates go down in 2027?', 'Cap rates follow interest rates. If long term rates fall, cap rates usually compress and prices rise. Nobody can promise the direction, so price a park on today’s rates and treat any drop as upside.'],
    ],
    src: [S.mmcg, S.newmark, S.kidder, S.woodalls],
    rel: ['how-to-value-an-rv-park', 'how-much-does-an-rv-park-cost', 'is-an-rv-park-a-good-investment'],
  },
  {
    slug: 'how-much-does-an-rv-park-cost', cat: 'Buying', kw: 'how much does an RV park cost',
    title: 'How Much Does It Cost to Buy an RV Park in 2026?',
    h1: 'How much does it cost to buy an RV park?',
    desc: 'What RV parks and campgrounds cost in 2026: price per site, typical price ranges by size, the cash you need to close, and the hidden costs buyers forget.',
    short: 'Most RV parks sold in the United States in 2026 are priced between about $500,000 and $10 million, and many listings land between roughly $25,000 and $45,000 per site. Small rural parks can list under $15,000 per site, while resort parks with cabins can pass $80,000 per site. With an SBA loan, plan on at least 10 percent down plus closing costs and working capital.',
    sections: [
      ['Price per site', '<p>Price per site is the quick way to compare parks. Recent listings and sales show a wide spread:</p><ul><li><b>Under $15,000 per site:</b> small, older or rural parks, often with limited amenities or cash heavy books.</li><li><b>About $25,000 to $45,000 per site:</b> where many working parks with full hookups land.</li><li><b>$50,000 to $85,000+ per site:</b> resort parks, KOA type properties, parks with park owned cabins or prime locations.</li></ul><p>Price per site is a sanity check only. Two parks with the same site count can be worth very different amounts because the income is different. The real price comes from the income and the <a href="/guides/rv-park-cap-rates/">cap rate</a>.</p>'],
      ['Typical price ranges by size', '<table><thead><tr><th>Park size</th><th>Common price range</th></tr></thead><tbody><tr><td>Under 30 sites</td><td>$300,000 to $1.5 million</td></tr><tr><td>30 to 80 sites</td><td>$1 million to $4 million</td></tr><tr><td>80 to 200 sites</td><td>$3 million to $10 million</td></tr><tr><td>200+ sites, resorts</td><td>$8 million and up</td></tr></tbody></table><p>These are broad ranges from current listings, not appraisals. Browse <a href="/listings/?_listing_status=for-sale">RV parks for sale</a> to see real asking prices by state.</p>'],
      ['Cash you need to close', '<ul><li><b>Down payment:</b> about 10 percent on many SBA 7(a) purchases, 10 to 20 percent on SBA 504 loans, and 25 to 35 percent on conventional bank loans.</li><li><b>Closing costs:</b> commonly 2 to 4 percent of the price, including loan fees, title, appraisal and legal.</li><li><b>Due diligence:</b> an environmental report, a septic and well inspection, a survey and an inspection can run from several thousand dollars to $20,000 or more.</li><li><b>Working capital:</b> keep cash for payroll, a slow first season and surprise repairs.</li></ul>'],
      ['Costs buyers forget', '<ul><li>Insurance, which has risen sharply in coastal and wildfire areas</li><li>Property tax reassessment after the sale</li><li>Replacing pedestals, roads, septic or water lines</li><li>Software, Wi-Fi upgrades and online booking fees</li><li>Hiring a manager if you will not live on site</li></ul>'],
      ['Building instead of buying', '<p>New construction is not cheaper in most markets. Industry sources put a quality new RV site at about $30,000 to $70,000 per site before land, and new parks take years to fill. That is why existing parks with history keep selling at solid prices.</p>'],
    ],
    faq: [
      ['What is the cheapest way to buy an RV park?', 'Look for a small park with room to improve, and ask the seller to carry part of the price as a seller note. Seller financing lowers the cash you need and shows the seller believes in the income.'],
      ['How much income does a 50 site RV park make?', 'It depends on rates and occupancy. A 50 site park averaging $600 a month per site at 80 percent occupancy brings in about $288,000 a year before expenses. Expenses often take 40 to 60 percent of revenue, so NOI might land near $115,000 to $175,000.'],
      ['Can I buy an RV park with no experience?', 'Yes. Many first time buyers do, often with a manager in place or a seller who agrees to train them. Lenders will want a plan for who runs the park day to day.'],
    ],
    src: [S.mmcg, S.kidder, S.sba7a, S.sba504],
    rel: ['rv-park-financing', 'rv-park-due-diligence-checklist', 'how-much-do-rv-park-owners-make'],
  },
  {
    slug: 'how-to-value-an-rv-park', cat: 'Selling', kw: 'how to value an RV park',
    title: 'How to Value an RV Park or Campground (Step by Step)',
    h1: 'How to value an RV park or campground',
    desc: 'A plain step by step method to value an RV park: build a true NOI, pick the right cap rate, check price per site, and adjust for land, upside and risk.',
    short: 'Value an RV park with the income approach: take the park’s yearly revenue, subtract all operating expenses (including a management fee and a reserve, but not the mortgage) to get net operating income, then divide by a market cap rate. A park with $300,000 NOI at an 8.5 percent cap rate is worth about $3.5 million. Check the answer against price per site and recent sales nearby.',
    sections: [
      ['Step 1: Get the real revenue', '<p>Use the last 24 to 36 months of revenue, split by nightly, weekly, monthly and annual sites, plus storage, laundry, store, cabin and fee income. Only count income that shows on bank deposits and tax returns. Buyers and lenders do not pay for cash they cannot verify.</p>'],
      ['Step 2: Subtract every operating expense', '<p>Include payroll, utilities, repairs, insurance, property tax, software, marketing, supplies and booking fees. Add a <b>management fee</b> (often 5 to 10 percent of revenue) even if you manage it yourself, and a <b>replacement reserve</b> for roads, pedestals and septic. Do not subtract the mortgage, depreciation or personal expenses.</p>'],
      ['Step 3: Pick the cap rate', '<p>Match the park to its market. In 2026, stabilized Class A and B parks trade near 8 percent, Class C near 9 percent, and small, seasonal or value add parks often at 10 to 12 percent or more. Read <a href="/guides/rv-park-cap-rates/">RV park cap rates in 2026</a> for what moves the number.</p>'],
      ['Step 4: Divide', '<p><b>Value = NOI ÷ cap rate.</b> Example: $300,000 NOI ÷ 0.085 = $3,529,000.</p>'],
      ['Step 5: Cross check', '<ul><li><b>Price per site</b> against nearby listings and sales.</li><li><b>Extra land</b> that could hold more sites, cabins or storage.</li><li><b>Upside</b> like below market rates, empty sites or missing 50 amp service. Buyers pay something for upside, but rarely full value.</li><li><b>Risk</b> like flood zones, old septic, permits that do not match the site count, or one big customer.</li></ul>'],
      ['Get a second opinion', '<p>A broker opinion of value is free from many brokers, and a formal appraisal is required by lenders. Talk to an <a href="/brokers/">RV park broker</a> before you set a price; an overpriced park sits, and a stale listing loses buyers.</p>'],
    ],
    faq: [
      ['Is an RV park valued like a hotel or like real estate?', 'Mostly like income real estate, using NOI and a cap rate. Parks that run heavy nightly business with cabins and a store carry some hospitality risk, so buyers ask for a slightly higher cap rate.'],
      ['Do buyers pay for unreported cash income?', 'No. Lenders lend only on income that shows on tax returns, so unreported income lowers the price a buyer can pay.'],
      ['How often should I value my park?', 'Once a year, and any time you are thinking about selling, refinancing or adding sites.'],
    ],
    src: [S.mmcg, S.newmark, S.kidder],
    rel: ['rv-park-cap-rates', 'how-to-sell-an-rv-park', 'how-much-do-rv-park-owners-make'],
  },
  {
    slug: 'how-to-sell-an-rv-park', cat: 'Selling', kw: 'how to sell an RV park',
    title: 'How to Sell an RV Park or Campground: 10 Steps for 2026',
    h1: 'How to sell an RV park or campground',
    desc: 'The 10 steps to sell an RV park or campground in 2026: clean books, a realistic price, the right way to market it, screening buyers, and getting to closing.',
    short: 'To sell an RV park, get two to three years of clean books together, price it on verified net operating income and a market cap rate, fix cheap problems that scare buyers, then market it where serious RV park buyers look, either yourself or with a broker. Screen buyers for proof of funds, sign a letter of intent, and expect 60 to 120 days from contract to closing.',
    sections: [
      ['1. Decide your goal and timeline', '<p>Know your bottom line, how soon you need to close, and whether you would carry a seller note. Sellers who are flexible on terms often get a higher price.</p>'],
      ['2. Clean up the books', '<p>Two to three years of profit and loss statements that match your tax returns, a current rent roll, utility bills and a list of capital improvements. This is the single biggest driver of price.</p>'],
      ['3. Price it right', '<p>Use NOI and a market cap rate. See <a href="/guides/how-to-value-an-rv-park/">how to value an RV park</a>. Overpricing is the most common reason parks sit for years.</p>'],
      ['4. Fix cheap problems', '<p>Fresh gravel, working pedestals, clean bathhouses, trimmed trees and current permits cost little and make photos and tours far better.</p>'],
      ['5. Gather the documents', '<p>Survey, permits, septic and well records, environmental reports, insurance history, equipment list, and any contracts or leases.</p>'],
      ['6. Choose how to sell', '<p>You can sell it yourself or list it with a broker. Read <a href="/guides/sell-rv-park-by-owner-vs-broker/">by owner vs. broker</a>. On RVParkSales.com you can advertise it yourself for $' + diy.price + '/month with no commission, or pay $' + broker.price + '/month with Marie Hansen as your listing broker and a commission only if it sells. See <a href="/pricing/">pricing</a>.</p>'],
      ['7. Market it where buyers look', '<p>Great photos and a drone video, a clear summary of income, and exposure on RV park marketplaces and to buyer databases. Keep the exact address and books behind a confidentiality agreement if you need privacy.</p>'],
      ['8. Screen buyers', '<p>Ask for proof of funds or a lender pre qualification before tours or sharing full financials.</p>'],
      ['9. Sign a letter of intent, then a contract', '<p>Agree on price, deposit, due diligence period (often 30 to 60 days), financing deadline and what is included.</p>'],
      ['10. Close', '<p>Expect 60 to 120 days with bank or SBA financing. Plan your taxes early; see <a href="/guides/rv-park-taxes-when-selling/">taxes when you sell</a>.</p>'],
    ],
    faq: [
      ['How long does it take to sell an RV park?', 'A well priced park with clean books often finds a buyer in 3 to 9 months, then takes 60 to 120 days to close. Overpriced parks or parks with poor records can sit for a year or more.'],
      ['Should I sell my RV park with seller financing?', 'Carrying a note can widen your buyer pool and raise your price, and spreading the gain over years can help with taxes. Protect yourself with a strong down payment, a first or second lien, and a lawyer’s review.'],
      ['Do I need a broker to sell my RV park?', 'No. Many owners sell on their own by advertising to buyers directly. A broker helps with pricing, screening and negotiation and is paid a commission when it sells.'],
    ],
    src: [S.mmcg, S.irs705],
    rel: ['how-to-value-an-rv-park', 'sell-rv-park-by-owner-vs-broker', 'rv-park-taxes-when-selling'],
  },
  {
    slug: 'rv-park-financing', cat: 'Financing', kw: 'RV park financing',
    title: 'RV Park Financing in 2026: SBA 7(a), SBA 504, Bank and Seller Loans',
    h1: 'RV park financing in 2026',
    desc: 'How buyers finance RV parks and campgrounds in 2026: SBA 7(a) and 504 loans, bank and credit union loans, seller financing, and what lenders want to see.',
    short: 'Most RV parks are bought with an SBA 7(a) loan (often about 10 percent down, up to $5 million), an SBA 504 loan (a bank first mortgage plus an SBA second, usually 10 to 20 percent down), a local bank loan (often 25 to 35 percent down), or seller financing. Lenders want two to three years of tax returns from the park, a debt service coverage ratio of about 1.25 or better, and a buyer with experience or a management plan.',
    sections: [
      ['SBA 7(a) loans', '<p>The most common loan for a park with a going business. The SBA guarantees part of a bank loan, which allows lower down payments, often around 10 percent of the project, and terms up to 25 years when real estate is most of the deal. The standard 7(a) maximum is $5 million; larger deals pair a 7(a) with a conventional loan. A seller note can sometimes count toward part of the down payment when it is on standby.</p>'],
      ['SBA 504 loans', '<p>A 504 splits the deal: a bank first mortgage for about 50 percent, an SBA backed debenture for about 40 percent, and about 10 percent from the buyer. Special purpose properties or new businesses may need 15 to 20 percent down. Good for larger parks where real estate is most of the value.</p>'],
      ['Bank, credit union and USDA loans', '<p>Local banks and credit unions lend on parks they know, usually with 25 to 35 percent down and shorter terms. In rural areas, USDA Business and Industry guarantees can also help. Insurance companies and CMBS lenders finance large stabilized resorts.</p>'],
      ['Seller financing', '<p>Many RV park sales include a seller note for part of the price. It lowers the cash you need, and it tells you the seller trusts the income. Typical notes run 5 to 10 years with a balloon.</p>'],
      ['What lenders look at', '<ul><li>Two to three years of park tax returns and profit and loss statements</li><li>Debt service coverage of about 1.25 times or better</li><li>Your experience, or a manager and a written operating plan</li><li>Appraisal, environmental report and, for SBA, a business valuation</li><li>Your credit, liquidity and personal guarantee</li></ul>'],
      ['How to get approved faster', '<p>Pick lenders that already do RV parks, get pre qualified before you make offers, and ask sellers for clean books before you sign a letter of intent. RVParkSelect buyer members can request a lender introduction; see <a href="/pricing/#buyers">buyer plans</a>.</p>'],
    ],
    faq: [
      ['What credit score do I need to buy an RV park?', 'Most SBA and bank lenders want a personal score around 680 or higher, plus cash for the down payment and reserves. Every lender sets its own bar.'],
      ['Can I use an SBA loan to build a new RV park?', 'Yes, both 7(a) and 504 can fund construction, but lenders want a feasibility study, a larger down payment, and experience, because a new park has no income history.'],
      ['How long does RV park financing take?', 'Plan on 45 to 90 days for an SBA loan once you have a signed contract and the seller’s documents.'],
    ],
    src: [S.sba7a, S.sba504, S.mmcg],
    rel: ['how-much-does-an-rv-park-cost', 'rv-park-due-diligence-checklist', 'is-an-rv-park-a-good-investment'],
  },
  {
    slug: 'rv-park-due-diligence-checklist', cat: 'Buying', kw: 'RV park due diligence checklist',
    title: 'RV Park Due Diligence Checklist: 40 Things to Check Before You Buy',
    h1: 'RV park due diligence checklist',
    desc: 'A complete due diligence checklist for buying an RV park or campground: financials, utilities, permits, environmental, insurance, operations and the site walk.',
    short: 'Before you buy an RV park, verify the income against bank deposits and tax returns, inspect the water, septic and electrical systems, confirm zoning and permits match the site count, order an environmental report and survey, check flood zone and insurance cost, and review every contract, reservation and staff arrangement. Most buyers get 30 to 60 days for this work.',
    sections: [
      ['Financials', '<ul><li>3 years of profit and loss statements and tax returns</li><li>12 to 24 months of bank statements to match deposits to revenue</li><li>Rent roll with monthly and annual guests, rates and move in dates</li><li>Reservation system reports: occupancy by month, average daily rate</li><li>Utility bills and how much is billed back to guests</li><li>Property tax bills and expected reassessment</li></ul>'],
      ['Utilities and infrastructure', '<ul><li>Water source: city or well; well permits and water tests</li><li>Sewer: city or septic; septic permits, capacity, pump records, a camera inspection</li><li>Electric: 30 and 50 amp count, pedestal condition, transformer capacity</li><li>Roads, pads, drainage and erosion</li><li>Buildings: bathhouse, laundry, office, store; roof and HVAC age</li><li>Wi-Fi coverage and contract</li></ul>'],
      ['Legal, zoning and permits', '<ul><li>Zoning allows an RV park at the current site count</li><li>State health department or campground license</li><li>Survey, title, easements and access</li><li>Rules for long term stays, which some cities limit</li><li>Any open code violations or lawsuits</li></ul>'],
      ['Environmental and risk', '<ul><li>Phase I environmental site assessment (lenders usually require it)</li><li>Flood zone map and flood insurance cost</li><li>Old fuel tanks, dump stations, wetlands</li><li>Insurance quotes before you remove contingencies</li></ul>'],
      ['Operations', '<ul><li>Staff, work campers and what they are paid</li><li>Contracts: laundry, vending, cable, booking software, marketing</li><li>Online reviews and repeat guest share</li><li>Seasonality and any single large customer</li><li>Equipment list that conveys with the sale</li></ul>'],
      ['The site walk', '<p>Walk every site. Check pedestals, sewer caps, water pressure at the far end of the park, standing water, and what guests say. Visit on a busy weekend and on a weekday.</p>'],
    ],
    faq: [
      ['How long is due diligence on an RV park?', 'Usually 30 to 60 days after the contract is signed, sometimes longer for parks on well and septic or with a complex history.'],
      ['Do I need a Phase I environmental report for an RV park?', 'If you use a bank or SBA loan, almost always yes. It is a smart idea even with cash, because cleanup costs can follow the owner.'],
      ['What is the biggest hidden problem in RV parks?', 'Septic and water systems near the end of their life. A camera inspection and records review are worth every dollar.'],
    ],
    src: [S.sba7a, S.mmcg],
    rel: ['how-much-does-an-rv-park-cost', 'rv-park-financing', 'is-an-rv-park-a-good-investment'],
  },
  {
    slug: 'is-an-rv-park-a-good-investment', cat: 'Market', kw: 'is an RV park a good investment',
    title: 'Is Buying an RV Park a Good Investment in 2026?',
    h1: 'Is an RV park a good investment in 2026?',
    desc: 'The honest case for and against buying an RV park in 2026: camping demand, RV sales, cap rates, financing costs, the work involved, and who RV parks fit best.',
    short: 'An RV park can be a strong investment in 2026 when you buy on verified income at a realistic cap rate. Demand is steady: KOA reports more than 52 million North American households camped in 2025, well above 2019. The risks are higher borrowing costs, softer RV sales in 2026, seasonality, insurance and the hands on work. Parks with long stay guests, strong locations and clean books hold up best.',
    sections: [
      ['Why investors like RV parks', '<ul><li><b>Steady camping demand.</b> KOA’s 2026 report says over 52 million North American households camped in 2025, about 24 percent more than in 2019.</li><li><b>Higher yields than many property types.</b> Stabilized parks trade near 8 to 9 percent cap rates.</li><li><b>Hard to build new.</b> Zoning, utilities and cost limit new supply.</li><li><b>Tax benefits.</b> Much of a park is land improvements that can be depreciated faster; see <a href="/guides/rv-park-taxes-when-selling/">taxes</a>.</li><li><b>Many ways to add value.</b> Raising below market rates, adding 50 amp, cabins, storage or Wi-Fi.</li></ul>'],
      ['The risks in 2026', '<ul><li><b>Financing costs.</b> Loan rates near 9 percent can exceed what some parks earn.</li><li><b>Softer RV sales.</b> RVIA cut its 2026 wholesale forecast to a median of about 314,000 units, down about 8 percent from 2025. Fewer new rigs can mean slower growth in some transient markets.</li><li><b>Seasonality and weather.</b> Storms, floods and wildfires hit income and insurance.</li><li><b>It is a business.</b> Guests, staff and repairs need attention every day.</li></ul>'],
      ['Who RV parks fit best', '<p>Buyers who want hands on income, can bring 10 to 30 percent down, and are willing to learn operations or hire a manager. Parks with monthly guests (workers, snowbirds, retirees) behave more like housing and are steadier than pure vacation parks.</p>'],
      ['How to lower your risk', '<ul><li>Buy on trailing, verified income, not projections</li><li>Keep debt service coverage at 1.25 or better</li><li>Budget for septic, roads and insurance</li><li>Pick locations with year round demand drivers</li></ul><p>Start by browsing <a href="/listings/?_listing_status=for-sale">RV parks for sale</a> and reading the <a href="/guides/rv-park-due-diligence-checklist/">due diligence checklist</a>.</p>'],
    ],
    faq: [
      ['Is an RV park better than an apartment building?', 'RV parks usually offer higher yields and lower building costs, but more operating work and seasonality. Apartments offer steadier income with less daily management.'],
      ['How much money can you make owning an RV park?', 'Many parks net 40 to 60 percent of revenue before debt. A park with $500,000 in revenue might produce $200,000 to $300,000 of NOI. See our income guide.'],
      ['Is the RV park market slowing down?', 'Camping demand is holding near record levels, but RV sales and some transient bookings softened in 2026 and financing is expensive. Prices have adjusted, which helps buyers who pay on real income.'],
    ],
    src: [S.koa, S.koaRv, S.rvia, S.mmcg],
    rel: ['rv-park-cap-rates', 'how-much-do-rv-park-owners-make', 'camping-and-rv-industry-trends-2026'],
  },
  {
    slug: 'how-much-do-rv-park-owners-make', cat: 'Market', kw: 'how much do RV park owners make',
    title: 'How Much Do RV Park Owners Make? Income, Expenses and Margins',
    h1: 'How much do RV park owners make?',
    desc: 'RV park income explained: where the revenue comes from, typical expenses and margins, sample numbers for small and mid size parks, and how owners raise NOI.',
    short: 'RV park owners commonly keep about 40 to 60 percent of revenue as net operating income before the mortgage. A 60 site park earning $450,000 a year might net $180,000 to $270,000 before debt. Profit depends on occupancy, rates, the mix of nightly and monthly guests, and how much of the work the owner does.',
    sections: [
      ['Where the money comes from', '<ul><li>Nightly, weekly, monthly and annual site rent</li><li>Cabins, glamping units and park model rentals</li><li>Utility billing for metered sites</li><li>Boat and RV storage</li><li>Store, laundry, propane, firewood and fees</li></ul>'],
      ['Typical expenses', '<p>Payroll, utilities, repairs, insurance, property tax, booking software and marketing are the big lines. Parks with lots of nightly guests, pools and activities spend more; parks with mostly monthly guests spend less, which is why their margins are often higher.</p>'],
      ['Sample numbers', '<table><thead><tr><th></th><th>40 sites, mostly monthly</th><th>100 sites, mixed</th></tr></thead><tbody><tr><td>Revenue</td><td>$260,000</td><td>$900,000</td></tr><tr><td>Expenses</td><td>$105,000 (40%)</td><td>$495,000 (55%)</td></tr><tr><td>NOI</td><td>$155,000</td><td>$405,000</td></tr></tbody></table><p>Illustrative only. Every park is different; ask for the real books.</p>'],
      ['How owners raise NOI', '<ul><li>Raise rates to market and add dynamic pricing in peak season</li><li>Bill back electric on monthly sites</li><li>Add 50 amp sites, cabins or storage</li><li>Online booking and better reviews</li><li>Cut waste in utilities and contracts</li></ul><p>Every $1 of added NOI adds about $11 to $12 of value at today’s cap rates.</p>'],
    ],
    faq: [
      ['Is owning an RV park profitable?', 'Most established parks are profitable before debt. Whether you make money after the mortgage depends on the price you paid and your loan terms.'],
      ['Do RV park owners have to live on site?', 'Small parks often need an owner or manager on site. Larger parks usually have a resident manager and staff.'],
      ['What is a good occupancy rate for an RV park?', 'Many stabilized parks run 65 to 85 percent average occupancy over the year; parks with mostly monthly guests can run higher.'],
    ],
    src: [S.mmcg, S.koa],
    rel: ['how-to-value-an-rv-park', 'is-an-rv-park-a-good-investment', 'how-much-does-an-rv-park-cost'],
  },
  {
    slug: 'sell-rv-park-by-owner-vs-broker', cat: 'Selling', kw: 'sell RV park by owner',
    title: 'Selling Your RV Park by Owner vs. With a Broker',
    h1: 'Sell your RV park by owner or with a broker?',
    desc: 'The real pros and cons of selling an RV park yourself versus hiring an RV park broker: cost, reach, pricing, privacy, buyer screening and closing.',
    short: 'Selling by owner saves the commission and keeps you in control, but you handle pricing, marketing, buyer screening and negotiation yourself. A broker costs a commission at closing but brings pricing help, buyer networks and deal management. On RVParkSales.com you can do either: $' + diy.price + '/month to sell it yourself with no commission, or $' + broker.price + '/month with Marie Hansen as your broker and a commission only if it sells.',
    sections: [
      ['Selling by owner: pros and cons', '<ul><li><b>Pros:</b> no commission, full control, you know the park best.</li><li><b>Cons:</b> you field every call, screen buyers, write the offering summary, and negotiate. Many owners underprice or overprice without comps.</li></ul>'],
      ['Selling with a broker: pros and cons', '<ul><li><b>Pros:</b> pricing from recent sales, buyer lists, confidentiality, screening, and someone to keep the deal on track through financing and closing.</li><li><b>Cons:</b> commission at closing, and you need a broker who actually sells RV parks.</li></ul>'],
      ['Questions to ask any broker', '<ul><li>How many RV parks have you sold in the last three years?</li><li>How will you market my park and to whom?</li><li>What price do you suggest, and which sales back it up?</li><li>How long is the listing agreement?</li></ul><p>See the <a href="/brokers/">RV park broker directory</a>.</p>'],
      ['The middle path on RVParkSales.com', '<p><b>Sell It Yourself</b> ($' + diy.price + '/month, ' + diy.min + '): your park on RVParkSales.com, marketed to our buyer database, and inquiries go straight to you. <b>Sell With Marie</b> ($' + broker.price + '/month, ' + broker.min + '): Marie Hansen is your listing broker, with a commission only if your park sells. Compare them on the <a href="/pricing/">pricing page</a> or <a href="/sell-my-rv-park/">sell my RV park</a>.</p>'],
    ],
    faq: [
      ['What commission do RV park brokers charge?', 'It varies by park size and broker and is set in the listing agreement. Ask every broker for their rate and what it covers in writing.'],
      ['Can I list my RV park for sale by owner online?', 'Yes. RVParkSales.com lets owners advertise their park to RV park buyers without a broker.'],
      ['Will buyers take a for sale by owner park seriously?', 'Yes, if the listing is professional and the books are ready. Buyers care about the income and condition, not who lists it.'],
    ],
    src: [],
    rel: ['how-to-sell-an-rv-park', 'how-to-value-an-rv-park', 'rv-park-taxes-when-selling'],
  },
  {
    slug: 'rv-park-taxes-when-selling', cat: 'Selling', kw: 'RV park 1031 exchange taxes',
    title: 'Taxes When You Sell an RV Park: 1031 Exchange, Installment Sale and More',
    h1: 'Taxes when you sell an RV park',
    desc: 'What taxes RV park sellers face (capital gains, depreciation recapture, state tax) and the common ways to defer or spread them: 1031 exchanges, installment sales and more.',
    short: 'When you sell an RV park you may owe federal capital gains tax on the profit, depreciation recapture on what you wrote off, and state income tax. Many sellers defer the tax with a 1031 like kind exchange into other investment real estate, or spread it out with an installment sale where they carry a note. Talk to a CPA before you list, because the deal structure changes the tax bill.',
    sections: [
      ['What you may owe', '<ul><li><b>Capital gains tax</b> on the gain above your adjusted basis.</li><li><b>Depreciation recapture</b> on depreciation you claimed, including on land improvements.</li><li><b>State income tax</b> in most states.</li><li>Possibly the net investment income tax.</li></ul>'],
      ['1031 exchange', '<p>Sell the park and buy other investment real estate of equal or greater value through a qualified intermediary. You have 45 days to identify the replacement and 180 days to close. Many RV park owners exchange into another park, a mobile home park, or net leased property.</p>'],
      ['Installment sale (seller financing)', '<p>If you carry a note, you generally report the gain as you collect principal over the years, which can keep you in a lower bracket. Recapture rules still apply in the year of sale.</p>'],
      ['How the price is split matters', '<p>The purchase agreement allocates the price among land, improvements, equipment and goodwill. Buyers want more in short life assets to depreciate fast; sellers often want more in long term capital assets. Agree on it with your CPA before you sign.</p>'],
      ['For buyers: faster depreciation', '<p>Much of an RV park’s value is land improvements such as roads, utilities and pads, which are 15 year property. Under the 2025 tax law, 100 percent bonus depreciation is permanent for qualifying property acquired and placed in service after January 19, 2025. A cost segregation study can move more of the price into short lives. State rules differ.</p>'],
    ],
    faq: [
      ['Can I do a 1031 exchange from an RV park into a house?', 'Only into investment or business property, not your personal home. A rental property can qualify.'],
      ['Is an RV park business income or real estate for taxes?', 'Both can apply. The real estate part follows real estate rules, while equipment and goodwill are taxed differently. A CPA can help you allocate it.'],
      ['When should I talk to a tax advisor?', 'Before you sign a listing agreement or a letter of intent, so the structure of the sale works for you.'],
    ],
    src: [S.irs1031, S.irs705, S.gt],
    rel: ['how-to-sell-an-rv-park', 'sell-rv-park-by-owner-vs-broker', 'is-an-rv-park-a-good-investment'],
  },
  {
    slug: 'rv-park-vs-mobile-home-park', cat: 'Buying', kw: 'RV park vs mobile home park investment',
    title: 'RV Park vs. Mobile Home Park: Which Is the Better Investment?',
    h1: 'RV park vs. mobile home park',
    desc: 'RV parks and mobile home parks compared for investors: income stability, cap rates, management, growth potential, financing and which fits your goals.',
    short: 'Mobile home parks usually give steadier income because residents own their homes and stay for years, so they trade at lower cap rates (higher prices). RV parks have more turnover and more operating work but higher yields and more ways to grow revenue through rates, cabins and amenities. Many buyers choose RV parks with mostly monthly guests or combined RV and mobile home communities to get some of both.',
    sections: [
      ['Side by side', '<table><thead><tr><th></th><th>RV park</th><th>Mobile home park</th></tr></thead><tbody><tr><td>Guests</td><td>Nightly to annual</td><td>Long term residents</td></tr><tr><td>Income stability</td><td>Lower to medium</td><td>High</td></tr><tr><td>Cap rates</td><td>About 8% to 12%</td><td>Usually lower</td></tr><tr><td>Management</td><td>Hospitality, daily</td><td>Lighter, landlord style</td></tr><tr><td>Growth levers</td><td>Rates, cabins, amenities, events</td><td>Rent increases, filling lots</td></tr></tbody></table>'],
      ['When an RV park wins', '<p>When you want higher yield and enjoy operating a hospitality business, in a location with strong travel or worker demand.</p>'],
      ['When a mobile home park wins', '<p>When you want quiet, steady income with less daily work and can accept a lower yield.</p>'],
      ['Combined communities', '<p>RV and mobile home communities mix both incomes. Browse <a href="/listings/?_listing_category=rv-mh-communities&_listing_status=for-sale">RV / MH communities for sale</a>.</p>'],
    ],
    faq: [
      ['Are RV parks riskier than mobile home parks?', 'Generally yes, because guests can leave at any time and income swings with seasons and travel. That risk is why RV parks trade at higher cap rates.'],
      ['Can an RV park be converted to a mobile home park?', 'Sometimes, but zoning, lot sizes and utilities often do not allow it. Check with the city or county first.'],
    ],
    src: [S.mmcg, S.kidder],
    rel: ['is-an-rv-park-a-good-investment', 'rv-park-cap-rates', 'how-much-does-an-rv-park-cost'],
  },
  {
    slug: 'campground-vs-rv-park-vs-rv-resort', cat: 'Buying', kw: 'campground vs RV park vs RV resort',
    title: 'Campground vs. RV Park vs. RV Resort: What Buyers Should Know',
    h1: 'Campground vs. RV park vs. RV resort',
    desc: 'The difference between a campground, an RV park and an RV resort, and what each means for price, income, guests and the work of owning one.',
    short: 'A campground usually mixes tent sites, RV sites and cabins in a natural setting and often runs seasonally. An RV park focuses on RV sites with hookups and often serves longer stays. An RV resort adds premium amenities like pools, paved sites, clubhouses and activities, and charges higher rates. Resorts cost more to buy and run but earn more per site.',
    sections: [
      ['Campgrounds', '<p>Tent sites, RV sites and cabins, often in the woods or near lakes. Strong summer business, more seasonal, and growing glamping demand: KOA reports glamping was 29 percent of camping in 2025.</p>'],
      ['RV parks', '<p>RV sites with water, sewer and electric. Many serve monthly guests such as traveling workers, retirees and snowbirds. Simpler to run, with steadier income when monthly share is high.</p>'],
      ['RV resorts', '<p>Paved or concrete pads, 50 amp, pools, fitness, clubhouses and planned activities. Higher nightly rates and higher costs, and usually the highest prices per site.</p>'],
      ['Which to buy', '<p>Pick based on how hands on you want to be, the demand in that location, and your budget. Browse <a href="/listings/?_listing_category=rv-parks-campgrounds&_listing_status=for-sale">RV parks and campgrounds for sale</a>.</p>'],
    ],
    faq: [
      ['Is a campground a good business?', 'It can be, especially near lakes, parks and highways with strong summer demand. Expect seasonality and plan cash for the slow months.'],
      ['What makes an RV park a resort?', 'Premium sites and amenities: paved pads, full hookups with 50 amp, pools, clubhouses, and staff run activities.'],
    ],
    src: [S.koa],
    rel: ['how-much-does-an-rv-park-cost', 'rv-park-vs-mobile-home-park', 'camping-and-rv-industry-trends-2026'],
  },
  {
    slug: 'camping-and-rv-industry-trends-2026', cat: 'Market', kw: 'RV park industry trends 2026',
    title: 'Camping and RV Park Industry Trends for 2026',
    h1: 'Camping and RV park industry trends for 2026',
    desc: 'The 2026 numbers RV park buyers and sellers should know: camping households, glamping, RV shipments, cap rates and financing, with sources.',
    short: 'Camping demand is holding near record levels: KOA says more than 52 million North American households camped in 2025 and 31 percent of campers plan more nights in 2026. RV sales are softer, with RVIA forecasting about 314,000 wholesale shipments in 2026, down about 8 percent from 2025. Cap rates sit near 8 to 9 percent for stabilized parks and borrowing costs remain high, so well run parks with clean books sell best.',
    sections: [
      ['Camping demand', '<ul><li>More than 52 million North American households camped in 2025, about 24 percent above 2019.</li><li>RV camping was 47 percent of trips, the lowest share in KOA’s report history, as cabins and glamping grow.</li><li>Glamping was 29 percent of camping, and over half of campers say they plan to glamp in 2026.</li><li>31 percent of campers plan to camp more nights in 2026.</li></ul>'],
      ['RV sales', '<p>RVIA counted about 342,200 wholesale RV shipments in 2025 and in mid 2026 lowered its 2026 forecast to a median of about 314,000. Fewer new RVs is not the same as fewer campers, but it can slow growth for parks that rely on new transient RVers.</p>'],
      ['Prices and cap rates', '<p>Stabilized Class A and B parks trade near 8 percent cap rates and Class C near 9 percent. Parks with cabins, 50 amp service, long stay demand and clean records keep commanding the best prices. See <a href="/guides/rv-park-cap-rates/">cap rates</a>.</p>'],
      ['What it means for sellers', '<p>Buyers are careful, not gone. Price on verified income, show your occupancy and rate history, and point out upside like cabins or extra land. <a href="/sell-my-rv-park/">Sell your RV park</a>.</p>'],
      ['What it means for buyers', '<p>Better pricing than 2021 and 2022, but financing is tight. Buy on real income, favor parks with year round demand, and budget for insurance. <a href="/listings/?_listing_status=for-sale">See parks for sale</a>.</p>'],
    ],
    faq: [
      ['Is camping still growing in 2026?', 'Camping is holding near record levels. Household numbers in 2025 were about even with 2024 but well above 2019, and many campers plan more nights in 2026.'],
      ['Are RV sales down in 2026?', 'Yes. RVIA lowered its 2026 wholesale shipment forecast to a median of about 314,000 units, down about 8 percent from 2025.'],
    ],
    src: [S.koa, S.koaRv, S.rvia, S.rviaNews, S.mmcg],
    rel: ['is-an-rv-park-a-good-investment', 'rv-park-cap-rates', 'campground-vs-rv-park-vs-rv-resort'],
  },
  {
    slug: 'rv-park-listing-scams', cat: 'Buying', kw: 'RV park for sale scams',
    title: 'How to Spot a Fake RV Park Listing (and Buy Safely)',
    h1: 'How to spot a fake RV park listing',
    desc: 'Warning signs of fake or misleading RV park and campground listings, and simple checks that protect your deposit when you buy.',
    short: 'Red flags include a price far below similar parks, a seller who will not share tax returns or let you visit before closing, pressure to wire a deposit to a personal account, photos that appear on other sites, and income claims with no documents. Always verify ownership through county records, use a licensed title company or attorney for any deposit, and never pay before a signed contract.',
    sections: [
      ['Warning signs', '<ul><li>Price far below every similar park</li><li>No tax returns, no bank statements, only a one page summary</li><li>Pressure to wire money to a person, not a title company</li><li>Seller name does not match the county owner of record</li><li>Photos you can find on other listings or travel sites</li><li>“Another buyer is ready” urgency</li></ul>'],
      ['Simple checks', '<ul><li>Look up the owner of record on the county property site</li><li>Put deposits only with a title company or attorney you choose</li><li>Visit the park before you remove contingencies</li><li>Match income to bank deposits and tax returns</li></ul>'],
      ['If something feels wrong', '<p>Stop, do not send money, and report it at reportfraud.ftc.gov. You can also <a href="/contact/">contact us</a> about any listing on RVParkSales.com.</p>'],
    ],
    faq: [
      ['How do I know an RV park listing is real?', 'Confirm the owner of record with the county, talk to the seller or listing broker by phone, visit, and put any deposit with a title company.'],
      ['Should I ever wire a deposit to a seller directly?', 'No. Use an escrow or title company that you verify yourself.'],
    ],
    src: [S.ftc],
    rel: ['rv-park-due-diligence-checklist', 'how-much-does-an-rv-park-cost', 'rv-park-financing'],
  },
];

export const guideBySlug = (slug) => GUIDES.find((g) => g.slug === slug);
export const guideText = (html) => html.replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();
export const readMinutes = (g) => Math.max(3, Math.round((g.short + g.sections.map(([, h]) => guideText(h)).join(' ')).split(/\s+/).length / 220));
export const sectionId = (h) => h.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
