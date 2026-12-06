import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const SITE_URL = "https://www.cryptosbeginner.com";
const UPDATED = "2026-12-07";

export const metadata: Metadata = {
  title:
    "Best Country for a Crypto License in Europe 2026: MiCA CASP Comparison",
  description:
    "There is no single best country for a crypto license in Europe. A MiCA authorisation passports across the EU, so the real choice is regulator, fees, timeline and track record. This guide compares Spain, Germany, the Netherlands, Malta, Austria, France, Lithuania, Luxembourg, Italy, Cyprus, Ireland and Belgium on official sources, with Canada and Norway as non-EU comparators.",
  alternates: {
    canonical: `${SITE_URL}/regions/europe/crypto-license`,
    languages: {
      en: `${SITE_URL}/regions/europe/crypto-license`,
      "x-default": `${SITE_URL}/regions/europe/crypto-license`,
    },
  },
  openGraph: {
    title: "Best Country for a Crypto License in Europe 2026",
    description:
      "A MiCA CASP authorisation passports across the EU, so choosing a country means choosing a regulator. Twelve jurisdictions compared on official sources: fees, timelines, capital tiers and register track record.",
    url: `${SITE_URL}/regions/europe/crypto-license`,
    type: "article",
  },
};

const regimes = [
  {
    name: "CASP authorisation (Article 63)",
    who: "Home-state authority",
    applies:
      "Crypto firms that are not already regulated financial institutions: exchanges, brokers, custodians and transfer or advice providers. This is the route most people mean by a European crypto license.",
    key: "A full application assessed against MiCA's requirements. Own funds must meet the class tier for the services offered, and the authorisation then passports to every other member state.",
  },
  {
    name: "Article 60 notification",
    who: "Home-state authority",
    applies:
      "Credit institutions, investment firms, e-money institutions and other already-authorised financial entities that want to add crypto-asset services.",
    key: "No new authorisation: the firm notifies its authority at least 40 working days before it starts providing the services. In Germany this route accounts for most of the register, which is why the largest register total is not the most crypto-native one.",
  },
  {
    name: "EU passport",
    who: "Any member state",
    applies:
      "A CASP authorised in one member state that wants to serve clients in the others.",
    key: "One authorisation covers the whole EU. Choosing a home state is choosing a regulator, a fee schedule and a queue, not choosing a market.",
  },
  {
    name: "Capital tiers (MiCA Annex IV)",
    who: "MiCA Regulation, Article 67",
    applies:
      "Every authorised CASP, whichever route it took.",
    key: "Class 1, EUR 50,000: execution of orders, placing, transfer services, reception and transmission of orders, advice and portfolio management. Class 2, EUR 125,000: any Class 1 service plus custody and administration, exchange of crypto-assets for funds and exchange for other crypto-assets. Class 3, EUR 150,000: any Class 2 service plus operating a trading platform. The firm must hold the higher of its class figure or a quarter of the previous year's fixed overheads, as own funds or an equivalent insurance policy.",
  },
  {
    name: "The statutory clock (Article 63)",
    who: "MiCA Regulation",
    applies:
      "Every Article 63 application, in every member state.",
    key: "The authority acknowledges receipt within 5 working days, has 25 working days to assess whether the application is complete, and 40 working days from a complete file to grant or refuse. Where information is missing, the clock effectively waits for the firm. Published practice figures from individual regulators are in the timeline section below.",
  },
];

const comparison = [
  {
    country: "Spain",
    regulator: "CNMV",
    entries:
      "19 home-state entries: 12 authorisations and 7 notifications",
    first: "Bit2Me (Bitcoinforme S.L.), 31 October 2025",
    fee: "No published CNMV application fee could be established",
    ongoing: "Capital tier only: EUR 50,000 to EUR 150,000 of own funds",
  },
  {
    country: "Germany",
    regulator: "BaFin",
    entries:
      "135 home-state entries: 8 authorisations and 127 notifications",
    first: "Boerse Stuttgart Digital Custody GmbH, 17 January 2025",
    fee: "Time-based fee; BaFin publishes no fixed CASP tariff",
    ongoing: "Time-based charges; no CASP-specific annual amount published",
  },
  {
    country: "Netherlands",
    regulator: "AFM",
    entries:
      "30 home-state entries: 23 authorisations and 7 notifications",
    first: "MoonPay Europe B.V., 30 December 2024",
    fee: "EUR 200 per hour, capped at EUR 100,000, plus per-person assessments (EUR 700 integrity, EUR 2,900 suitability)",
    ongoing: "Annual supervision levy set under the Dutch funding act; no CASP-specific fixed amount on the AFM page",
  },
  {
    country: "Malta",
    regulator: "MFSA",
    entries:
      "24 home-state entries: 20 authorisations and 4 notifications",
    first: "OKX Europe Limited, 27 January 2025",
    fee: "EUR 10,000, EUR 20,000 or EUR 25,000 by class, under the Markets in Crypto-Assets Act (Fees) Regulations, 2024",
    ongoing:
      "Annual base of EUR 10,000, EUR 25,000 or EUR 50,000 by class, plus EUR 2,000 per service and 0.05% of transaction volume capped at EUR 250,000",
  },
  {
    country: "Austria",
    regulator: "FMA",
    entries: "13 home-state entries, all authorisations",
    first: "Bitpanda GmbH, 9 April 2025",
    fee: "No official application fee figure could be established",
    ongoing: "Not established from official sources for this guide",
  },
  {
    country: "France",
    regulator: "AMF",
    entries:
      "37 home-state entries: 28 authorisations, 6 notifications and 3 recorded under both routes",
    first: "DEBLOCK SAS, 23 May 2025",
    fee: "EUR 10,000, payable on grant of authorisation",
    ongoing:
      "EUR 10,000 per year; custody providers pay an additional 0.0094 per mille of assets under custody, minimum EUR 1,500",
  },
  {
    country: "Lithuania",
    regulator: "Bank of Lithuania",
    entries:
      "7 home-state entries: 4 authorisations and 3 notifications",
    first: "Robinhood Europe, UAB, 29 May 2025",
    fee: "No official application fee figure could be established",
    ongoing:
      "Annual supervision contribution of 0.7% of annual revenue, minimum EUR 3,000",
  },
  {
    country: "Luxembourg",
    regulator: "CSSF",
    entries:
      "13 home-state entries; the register does not split the routes for Luxembourg",
    first:
      "Not split in the register; the earliest non-bank CASP entry is Bitstamp Europe S.A., 15 May 2025",
    fee: "EUR 30,000 for a new CASP (EUR 15,000 if already CSSF-authorised); EUR 8,000 for an Article 60 notification",
    ongoing:
      "EUR 40,000 per year (EUR 25,000 if already CSSF-authorised), plus EUR 25,000 per trading platform and EUR 20,000 for a significant CASP",
  },
  {
    country: "Italy",
    regulator: "CONSOB",
    entries:
      "10 home-state entries; the register does not split the routes for Italy",
    first: "Not established from the register",
    fee: "EUR 20,000 supervisory contribution, payable when the application is submitted (CONSOB Resolution 23700/2025)",
    ongoing: "No separate annual CASP amount established for this guide",
  },
  {
    country: "Cyprus",
    regulator: "CySEC",
    entries:
      "26 home-state entries: 15 authorisations, 6 notifications and 5 recorded under both routes",
    first:
      "eToro (Europe) Ltd, 16 January 2025, recorded under both Article 60 and Article 63",
    fee: "Charged per service and cumulative: EUR 5,000 to EUR 30,000 per service, EUR 95,000 for all ten services",
    ongoing:
      "Fixed per-service annual fees plus a turnover surcharge above EUR 500,000, with the total annual fee capped at EUR 500,000",
  },
  {
    country: "Ireland",
    regulator: "Central Bank of Ireland",
    entries:
      "12 home-state entries; the register does not split the routes for Ireland",
    first:
      "Not split in the register; the earliest entries are Kraken's Payward entities, 25 June 2025",
    fee: "No application fee figure could be established from official sources",
    ongoing: "Industry Funding Levy of EUR 30,000 per year for CASPs",
  },
  {
    country: "Belgium",
    regulator: "FSMA",
    entries:
      "2 home-state entries; the register does not split the routes for Belgium",
    first: "Not established from the register",
    fee: "EUR 20,000 base plus per-service supplements (custody EUR 15,000, trading platform EUR 25,000, each other service EUR 2,500), under the Royal Decree of 23 January 2026",
    ongoing: "Annual supervision contribution on the same base-plus-per-service structure",
  },
];

const faqs = [
  {
    q: "Is there a best country for a crypto license in Europe?",
    a: "No single best country exists. A MiCA authorisation granted in any member state passports across the EU, so the choice is regulator, fees, timeline and track record, not market access. This guide compares the jurisdictions that have actually authorised firms, on official sources, and says plainly where no official figure exists.",
  },
  {
    q: "How much does a MiCA CASP authorisation cost?",
    a: "It depends on the home state and the services. Published application fees in this guide range from EUR 10,000 in France to EUR 30,000 in Luxembourg and up to EUR 95,000 in Cyprus for all ten services, and several regulators publish no fixed fee at all. The binding cost floor everywhere is capital: EUR 50,000, EUR 125,000 or EUR 150,000 of own funds by service class, or a quarter of fixed overheads if that is higher.",
  },
  {
    q: "How long does authorisation take?",
    a: "MiCA sets 25 working days for completeness, then 40 working days to decide on a complete file. In practice, information requests extend it: the Dutch AFM totals about 5 months statutory and says even a best case runs 5 to 6 months, Ireland reports an observed average of 171 calendar days including its pre-application stage, and the French AMF frames it as up to four months once the complete file is in.",
  },
  {
    q: "Can I operate while my application is pending?",
    a: "No. A pending application gives no right to provide services anywhere in the EU, and the MiCA transitional period ended on 1 July 2026.",
  },
  {
    q: "Does a crypto license from one EU country work in the others?",
    a: "Yes, through passporting. A CASP authorised in any member state can serve clients across the EU without a second authorisation. That is why the home-state choice is about the regulator and the process, not about which markets you can reach.",
  },
  {
    q: "Is Binance licensed in Europe?",
    a: "As of the register checks behind this guide in December 2026, no Binance entity appears in ESMA's interim MiCA register as a home-state authorisation. Registers change, so check the live ESMA register before relying on any platform's status.",
  },
  {
    q: "What about Canada and Norway?",
    a: "They are outside MiCA and do not passport into the EU. Canada has no single crypto licence at all: FINTRAC registration is not a licence, and dealer registration runs through provincial regulators and CIRO. Norway applies MiCA through its own Crypto Assets Act, with Finanstilsynet authorisations required since the transition expired on 30 June 2026. See the Canada and Norway licensing guides on this site for their own routes.",
  },
];

const sources = [
  {
    label: "ESMA interim MiCA register",
    href: "https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica",
  },
  {
    label: "MiCA Regulation (EU) 2023/1114, full text",
    href: "https://eur-lex.europa.eu/eli/reg/2023/1114/oj",
  },
  {
    label: "CNMV (Spain)",
    href: "https://www.cnmv.es",
  },
  {
    label: "AFM costs for crypto parties (Netherlands)",
    href: "https://www.afm.nl/nl-nl/sector/cryptopartijen/vereisten-en-vergunningen/kosten",
  },
  {
    label: "CSSF fee regulation (Luxembourg)",
    href: "https://www.cssf.lu/wp-content/uploads/GDR_231222_CSSF_fees.pdf",
  },
  {
    label: "CONSOB MiCA and CASP page (Italy)",
    href: "https://www.consob.it/it/web/area-pubblica/micar-casp",
  },
  {
    label: "CySEC Policy Statement PS-03-2024 (Cyprus)",
    href: "https://www.cysec.gov.cy/CMSPages/GetFile.aspx?guid=9f1a2ff5-0106-4316-af14-08803fbbaf53",
  },
  {
    label: "Central Bank of Ireland industry funding levy",
    href: "https://www.centralbank.ie/regulation/how-we-regulate/fees-levies/industry-funding-levy/levying-process",
  },
];

export default function EuropeCryptoLicensePage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline:
        "Best Country for a Crypto License in Europe 2026: MiCA CASP Comparison",
      dateModified: UPDATED,
      mainEntityOfPage: `${SITE_URL}/regions/europe/crypto-license`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Regions",
          item: `${SITE_URL}/regions`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Europe Crypto License Comparison",
          item: `${SITE_URL}/regions/europe/crypto-license`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ];

  return (
    <>
      <Header />

      {structuredData.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />
      ))}

      <main className="bg-white">
        <section className="border-b bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950 text-white">
          <div className="mx-auto max-w-5xl px-4 py-14">
            <p className="mb-3 text-sm font-medium text-amber-300">
              Europe licensing guide · Updated{" "}
              <time dateTime={UPDATED}>December 7, 2026</time>
            </p>

            <h1 className="max-w-4xl text-4xl font-black tracking-tight md:text-6xl">
              Best country for a crypto license in Europe
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200">
              Search for the best country for a crypto license and you
              will find consultancies selling a ranking. There is no
              ranking to sell. One MiCA authorisation, granted in any
              member state, passports across the whole EU, so the real
              choice is not which country is best in the abstract. It is
              which regulator, fee schedule, timeline and track record
              fits your firm. This guide compares the jurisdictions
              that have actually authorised firms, on official sources,
              and says plainly where no official figure exists.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#comparison"
                className="rounded-lg bg-white px-5 py-3 text-sm font-bold text-slate-900 hover:bg-slate-100"
              >
                See the comparison
              </a>

              <a
                href="#regimes"
                className="rounded-lg border border-white/30 px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
              >
                How the routes work
              </a>
            </div>

            <div className="mt-8 max-w-2xl rounded-xl border border-white/15 bg-white/10 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-amber-200">
                Guide note
              </p>

              <p className="mt-1 text-sm leading-6 text-slate-200">
                This page is educational and is not legal advice. The
                register figures here come from ESMA&apos;s interim MiCA
                register, file updated 3 December 2026, and the fee
                figures from each regulator&apos;s own publications.
                Registers and fee schedules change often; confirm your
                obligations with the regulators and qualified counsel
                before launching.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-8">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <p className="text-sm font-bold text-amber-800">
                One licence, valid across the EU
              </p>

              <p className="mt-2 text-sm leading-6 text-amber-950">
                A MiCA CASP authorisation granted in any member state
                passports to every other member state. Choosing a home
                state is choosing a regulator, not choosing a market.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5">
              <p className="text-sm font-bold text-blue-800">
                The register is live and growing
              </p>

              <p className="mt-2 text-sm leading-6 text-blue-950">
                ESMA&apos;s interim MiCA register, file updated 3
                December 2026, lists 423 entries covering 420 distinct
                entities across 28 EEA home states. Poland and Romania
                still have no home-state entries.
              </p>
            </div>

            <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
              <p className="text-sm font-bold text-red-800">
                No fee where none is published
              </p>

              <p className="mt-2 text-sm leading-6 text-red-950">
                Spain, Austria and Lithuania (application fee) and
                Ireland (application fee) have no official fee figure
                this guide could establish. Any fixed number quoted for
                those is not from an official source.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-10">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-amber-700">
                The short answer
              </p>

              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                There is no best country, only trade-offs
              </h2>

              <p className="mt-4 leading-7 text-slate-700">
                Malta and Cyprus publish the most detailed fee
                schedules, so their costs are the easiest to model
                before you apply. France publishes a flat fee payable on
                grant. The Netherlands charges by the hour with a cap,
                which rewards a complete file and punishes a sloppy one.
                Ireland charges no established application fee but a
                flat annual levy of EUR 30,000. Germany&apos;s register
                is the largest in Europe, but 127 of its 135 entries are
                Article 60 bank notifications, not crypto-native
                authorisations. Spain is the worked example on this site
                because its route is fully mapped in our Spain guide,
                not because it is the cheapest or the fastest.
              </p>

              <p className="mt-4 leading-7 text-slate-700">
                Two things hold in every member state. A pending
                application gives no right to operate, and the MiCA
                transitional period ended on 1 July 2026, so there is no
                grandfathering left to hide behind. And the capital
                floor is the same everywhere: the class tier for your
                services, or a quarter of fixed overheads if higher.
              </p>
            </div>

            <aside className="rounded-2xl bg-slate-950 p-6 text-white">
              <h3 className="text-lg font-bold">What actually decides it</h3>

              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
                <li>
                  <span className="font-semibold text-white">
                    Your services:
                  </span>{" "}
                  custody and operating a trading platform push you into
                  the higher capital classes everywhere.
                </li>

                <li>
                  <span className="font-semibold text-white">
                    Your status:
                  </span>{" "}
                  already-regulated financial firms notify under Article
                  60 instead of applying under Article 63.
                </li>

                <li>
                  <span className="font-semibold text-white">
                    Fee transparency:
                  </span>{" "}
                  Malta, Cyprus, France, Luxembourg and Italy publish
                  figures; Spain, Austria, Lithuania and Ireland do not
                  publish an application fee this guide could establish.
                </li>

                <li>
                  <span className="font-semibold text-white">
                    The queue:
                  </span>{" "}
                  published practice runs from about four months in
                  France to five or six months in the Netherlands.
                </li>

                <li>
                  <span className="font-semibold text-white">
                    Track record:
                  </span>{" "}
                  the register shows which regulators have actually
                  authorised firms like yours, and when.
                </li>
              </ul>
            </aside>
          </div>
        </section>

        <section id="regimes" className="mx-auto max-w-5xl px-4 py-10">
          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <div className="border-b bg-slate-50 px-6 py-5">
              <p className="text-sm font-bold uppercase tracking-wider text-amber-700">
                The regulatory map
              </p>

              <h2 className="mt-1 text-3xl font-bold text-slate-900">
                How the European routes work
              </h2>
            </div>

            <div className="divide-y divide-slate-200">
              {regimes.map((regime) => (
                <div
                  key={regime.name}
                  className="grid gap-3 px-6 py-5 md:grid-cols-[210px_1fr]"
                >
                  <div>
                    <p className="font-bold text-slate-900">{regime.name}</p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {regime.who}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm leading-6 text-slate-700">
                      {regime.applies}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      {regime.key}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <a
            href="https://eur-lex.europa.eu/eli/reg/2023/1114/oj"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex text-sm font-bold text-indigo-700 hover:underline"
          >
            Read the MiCA Regulation itself →
          </a>
        </section>

        <section id="comparison" className="mx-auto max-w-5xl px-4 py-10">
          <div className="mb-6">
            <p className="text-sm font-bold uppercase tracking-wider text-amber-700">
              Side by side
            </p>

            <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
              Twelve jurisdictions, compared on official sources
            </h2>

            <p className="mt-3 max-w-3xl leading-7 text-slate-700">
              Register entries are from ESMA&apos;s interim MiCA
              register, file updated 3 December 2026, counted as
              distinct entities by home state. For twelve states,
              including Ireland, Luxembourg, Italy and Belgium, the
              national authority leaves the legal-basis field blank in
              the register, so the authorisation and notification split
              is not established there and only the total can be
              reported. Fees are each regulator&apos;s published
              figures; where no figure could be established from an
              official source, the table says so instead of guessing.
            </p>
          </div>

          <div className="space-y-4">
            {comparison.map((row) => (
              <div
                key={row.country}
                className="rounded-2xl border border-slate-200 p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-slate-900">
                    {row.country}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Regulator: {row.regulator}
                  </p>
                </div>

                <dl className="mt-4 grid gap-4 text-sm leading-6 text-slate-700 md:grid-cols-2">
                  <div>
                    <dt className="font-bold text-slate-900">
                      On the register (3 December 2026)
                    </dt>
                    <dd className="mt-1">{row.entries}</dd>
                  </div>

                  <div>
                    <dt className="font-bold text-slate-900">
                      First Article 63 authorisation
                    </dt>
                    <dd className="mt-1">{row.first}</dd>
                  </div>

                  <div>
                    <dt className="font-bold text-slate-900">
                      Application fee
                    </dt>
                    <dd className="mt-1">{row.fee}</dd>
                  </div>

                  <div>
                    <dt className="font-bold text-slate-900">
                      Ongoing cost
                    </dt>
                    <dd className="mt-1">{row.ongoing}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-10">
          <div className="rounded-2xl bg-slate-950 p-7 text-white">
            <p className="text-sm font-bold uppercase tracking-wider text-amber-300">
              Timelines
            </p>

            <h2 className="mt-1 text-2xl font-bold">
              The statutory clock, and what regulators say in practice
            </h2>

            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">
              MiCA gives every authority the same clock: 25 working
              days to assess completeness, then 40 working days from a
              complete file to grant or refuse. What differs is what
              regulators publish about real elapsed time. The Dutch AFM
              totals the statutory period at a maximum of about 5 months
              (105 working days) and says that, from experience, even a
              best-case application takes at least 5 to 6 months end to
              end. The French AMF frames the examination as running up
              to four months once the complete file has been
              transmitted. Ireland&apos;s Central Bank publishes no
              fixed timeline; its 2025 gatekeeping report records an
              observed average of 171 calendar days for CASP
              applications, including a pre-application engagement stage
              that sits outside the Article 63 clock. Austria&apos;s
              FMA says only that such procedures usually take several
              months. Plan on the practice figures, not the statutory
              ones, and do not build a launch date on a pending
              application.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-10">
          <div className="mb-6">
            <p className="text-sm font-bold uppercase tracking-wider text-amber-700">
              Reading the register
            </p>

            <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
              What the register snapshot actually shows
            </h2>
          </div>

          <div className="space-y-4 leading-7 text-slate-700">
            <p>
              Germany&apos;s 135 entries are the largest total in
              Europe, but 127 of them are Article 60 notifications,
              overwhelmingly from banks and other institutions that
              already held a financial authorisation. The
              crypto-native authorisation league table looks different:
              France has 28 Article 63 authorisations, the Netherlands
              23, Malta 20, Cyprus 15 plus 5 recorded under both routes,
              Austria 13 and Spain 12.
            </p>

            <p>
              The first authorisations show who moved early. MoonPay
              Europe was authorised in the Netherlands on 30 December
              2024, the day MiCA&apos;s CASP regime began to apply.
              eToro (Europe) followed in Cyprus on 16 January 2025,
              Boerse Stuttgart Digital Custody in Germany on 17 January
              2025 and OKX Europe in Malta on 27 January 2025. Spain,
              which used the full transition, authorised its first
              crypto-native firm, Bit2Me, only on 31 October 2025.
            </p>

            <p>
              Two cautions before quoting any of these numbers. The
              register is interim and rebuilt from national data, and
              three listed entities already carry authorisation end
              dates, so totals move in both directions. And for twelve
              states the register does not record which route each
              entity took, so any ranking that claims a full
              authorisation count for Ireland, Luxembourg or Italy is
              presenting a guess as a fact.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-10">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-900">
                Spain, the worked example
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-700">
                Spain is the route this site has mapped in full: the
                CNMV as competent authority, the Banco de España VASP
                register closed on 1 July 2026, 19 Spanish home-state
                entities on the current register (12 authorisations and
                7 bank notifications), and no published CNMV application
                fee. If you want to see one country&apos;s process end
                to end before comparing, start there.
              </p>

              <Link
                href="/regions/spain/crypto-license"
                className="mt-4 inline-flex text-sm font-bold text-indigo-700 hover:underline"
              >
                Read the Spain licensing guide →
              </Link>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-900">
                Outside the EU: Canada and Norway
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-700">
                Canada and Norway are not shortcuts into the EU market,
                and neither passports into it. Canada has no single
                crypto licence: FINTRAC registration is not a licence,
                and dealer registration runs through provincial
                regulators and CIRO. Norway applies MiCA through its
                own Crypto Assets Act, and its transition expired on 30
                June 2026. A firm choosing between an EU authorisation
                and a Canadian or Norwegian route is choosing a
                different market, not a cheaper EU licence.
              </p>

              <div className="mt-4 flex flex-wrap gap-4">
                <Link
                  href="/regions/canada/crypto-license"
                  className="inline-flex text-sm font-bold text-indigo-700 hover:underline"
                >
                  Canada licensing guide →
                </Link>

                <Link
                  href="/regions/norway/crypto-license"
                  className="inline-flex text-sm font-bold text-indigo-700 hover:underline"
                >
                  Norway licensing guide →
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-5xl px-4 py-10">
          <div className="mb-6">
            <p className="text-sm font-bold uppercase tracking-wider text-amber-700">
              Direct answers
            </p>

            <h2 className="mt-1 text-3xl font-bold text-slate-900">
              Europe crypto licensing questions
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {faqs.map((item) => (
              <details
                key={item.q}
                className="rounded-2xl border border-slate-200 p-5"
              >
                <summary className="cursor-pointer font-bold text-slate-900">
                  {item.q}
                </summary>

                <p className="mt-3 text-sm leading-7 text-slate-700">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 pb-14">
          <div className="rounded-2xl bg-slate-50 p-7">
            <h2 className="text-2xl font-bold text-slate-900">
              Before you choose: the checklist
            </h2>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                "List your services first; they set your capital class in every member state.",
                "Check whether your existing licences put you on the Article 60 notification route.",
                "Model fees only from the regulator's own pages; treat any unlisted fixed fee as unproven.",
                "Read the register for your regulator's track record with firms like yours.",
                "Budget the practice timeline, not the statutory one, and never launch on a pending application.",
                "Take qualified legal advice in the home state you choose before filing.",
              ].map((item) => (
                <p
                  key={item}
                  className="rounded-xl bg-white p-4 text-sm leading-6 text-slate-700"
                >
                  ✓ {item}
                </p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/regions/spain/crypto-license"
                className="rounded-lg bg-slate-900 px-5 py-3 text-sm font-bold text-white hover:bg-slate-800"
              >
                Spain licensing guide
              </Link>

              <Link
                href="/regions/norway/crypto-license"
                className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700 hover:bg-white"
              >
                Norway licensing guide
              </Link>

              <Link
                href="/regions/canada/crypto-license"
                className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700 hover:bg-white"
              >
                Canada licensing guide
              </Link>

              <Link
                href="/methodology"
                className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700 hover:bg-white"
              >
                Read our methodology
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 pb-14">
          <div className="rounded-2xl border border-slate-200 p-6">
            <h2 className="text-xl font-bold text-slate-900">
              Primary sources
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              Every figure in this guide traces to one of these official
              pages or to the register itself. Registers and conditions
              change, so check them before acting.
            </p>

            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              {sources.map((source) => (
                <a
                  key={source.label}
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-indigo-700 hover:underline"
                >
                  {source.label} →
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t bg-slate-50">
          <div className="mx-auto max-w-5xl px-4 py-8 text-sm leading-6 text-slate-600">
            <p>
              <strong>Disclaimer:</strong> Educational content only. Not
              legal, financial or tax advice. MiCA is an EU-wide
              framework applied by national regulators whose fees,
              queues and practice differ, and whether an authorisation
              route applies depends on your exact business model and
              existing licences. Confirm your obligations with the
              home-state regulator and ESMA&apos;s register, and take
              qualified legal advice before launching or serving EU
              clients.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
