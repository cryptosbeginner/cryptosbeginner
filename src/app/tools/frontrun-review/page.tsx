import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AuthorByline from "@/components/AuthorByline";

const SITE_URL = "https://www.cryptosbeginner.com";
const PAGE_URL = `${SITE_URL}/tools/frontrun-review`;

const UPDATED = "29 November 2026";
const UPDATED_ISO = "2026-11-29";
const ORIGINALLY_PUBLISHED = "November 2026";

const AFFILIATE = "https://go.cryptosbeginner.com/frontrun";
const YOUTUBE_VIDEO_ID = "vrXbD-fHkJ0";

export const metadata: Metadata = {
  title: "Frontrun Review 2026: 90% Fee Cashback, Wallet Labels and X Insights",
  description:
    "November 2026 Frontrun review: the browser extension that overlays Axiom, GMGN and Terminal with wallet labels, X insights and trading at a 1% fee with 90% cashback. Pricing, pros and cons, competitor fees, and the risks in its own terms.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Frontrun Review 2026: 90% Fee Cashback, Wallet Labels and X Insights",
    description:
      "Frontrun puts wallet labels and a trade panel inside the terminals you already use, and gives 90% of its 1% trading fee back. Full review: features, pricing, safety, and how it compares with Axiom, GMGN, Photon and Padre.",
    url: PAGE_URL,
    type: "article",
    images: [
      {
        url: `${SITE_URL}/images/frontrun-social.png`,
        width: 1200,
        height: 630,
        alt: "Frontrun branding for the browser extension that adds wallet labels, X insights and fee cashback to Solana trading terminals",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Frontrun Review 2026: 90% Fee Cashback, Wallet Labels and X Insights",
    description:
      "Frontrun reviewed: features, fees and cashback, pricing plans, pros and cons, safety, and competitor comparison.",
    images: [`${SITE_URL}/images/frontrun-social.png`],
  },
};

const faqItems = [
  {
    question: "What is Frontrun?",
    answer:
      "Frontrun is a browser extension for on-chain traders. It sits on top of the platforms you already use, mainly Axiom, GMGN, Terminal (Padre), DexScreener and X, and adds two things: intelligence, in the form of wallet labels, smart follower data and contract address history on X profiles, and an Instant Trade panel that lets you buy and sell without leaving the token page. It trades on Solana and BNB Chain, with TON support in beta.",
  },
  {
    question: "How much does Frontrun cost?",
    answer:
      "Trading costs a 1% fee per swap, and Frontrun returns 90% of that fee as cashback, which brings the effective fee to roughly 0.1% before network fees, priority fees and tips, which are charged separately. The extension itself is free. Optional paid plans add intelligence features and higher usage limits: Silver is $75 a month and Gold is $180 a month. You do not need a paid plan to trade or to earn cashback.",
  },
  {
    question: "Is the 0.1% fee real?",
    answer:
      "Mostly, with fine print. The sticker fee is 1%, the same as Axiom, GMGN and Photon. The difference is the 90% cashback, paid in SOL from the rewards dashboard, or worth 30% more if you take it as subscription credits. Frontrun's own documentation does not spell out exactly which trades count as eligible, and its terms give you one year to claim cashback before it can expire. Priority fees, tips and network costs are on top, so your true all-in cost is higher than 0.1% on fast trades.",
  },
  {
    question: "Is Frontrun safe? Does it hold my keys?",
    answer:
      "Frontrun is built to be non-custodial. New wallets are created through Turnkey, the embedded wallet provider Axiom also uses, and Frontrun states it never has access to your private keys. The extension build it ships is open source on GitHub, so the code can be inspected. That said, no third-party security audit is published, the terms cap the company's liability at $100, and with delegated signing enabled a permitted transaction can be signed without a fresh confirmation, including while you are offline. Keep trading balances modest, as with any hot wallet tool.",
  },
  {
    question: "Does Frontrun replace Axiom or GMGN?",
    answer:
      "No, and that is the point of it. Frontrun is an overlay, not a terminal. Your charts, trenches and token pages stay in Axiom, GMGN or Terminal. Frontrun adds the labels, the X profile intelligence and its own trade panel on top, and your labels follow you from one platform to another instead of being rebuilt in each tool.",
  },
  {
    question: "Which chains and browsers does Frontrun support?",
    answer:
      "Trading runs on Solana and BNB Chain, and TON trading is in beta, funded by bridging SOL inside the extension or importing a TON wallet. Frontrun lists the extension for Chrome, Firefox and Edge. In practice most of the community, and most reviewers, run it on Chrome on desktop. There is no mobile app.",
  },
] as const;

function PrimaryAffiliateButton({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={AFFILIATE}
      target="_blank"
      rel="sponsored noopener noreferrer"
      style={{
        color: "#ffffff",
        textDecoration: "none",
      }}
      className={`inline-flex min-h-11 items-center justify-center rounded-lg bg-emerald-600 px-5 py-3 text-center text-sm font-bold transition hover:bg-emerald-700 ${className}`}
    >
      {children}
    </a>
  );
}

function Section({
  id,
  children,
}: {
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="mx-auto max-w-4xl scroll-mt-24 px-4 pb-12"
    >
      {children}
    </section>
  );
}

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">{children}</h2>;
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 text-base leading-8 text-slate-600">{children}</p>;
}

export default function FrontrunReviewPage() {
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Frontrun Review 2026: 90% Fee Cashback, Wallet Labels and X Insights",
    description:
      "A research-led Frontrun review covering the overlay model, wallet labels, X insights, the 1% fee with 90% cashback, subscription pricing, safety and terms, pros and cons, and a competitor fee comparison.",
    datePublished: "2026-11-29",
    dateModified: UPDATED_ISO,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": PAGE_URL,
    },
    author: {
      "@type": "Person",
      name: "Alex Rivera",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "CryptosBeginner",
      url: SITE_URL,
    },
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  const videoLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "Frontrun Review",
    description: "Video review of the Frontrun browser extension for Solana and BNB Chain traders.",
    thumbnailUrl: `https://i.ytimg.com/vi/${YOUTUBE_VIDEO_ID}/hqdefault.jpg`,
    embedUrl: `https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}`,
    contentUrl: `https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoLd) }} />
      <Header />
      <main className="min-h-screen bg-[#f7f7fb] text-slate-950">
        <section className="border-b border-slate-200 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white">
          <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-emerald-300">Tools · trading extensions</p>
            <h1 className="mt-4 text-4xl font-black tracking-[-0.05em] sm:text-5xl">
              Frontrun Review 2026: the overlay that pays 90% of its fee back
            </h1>
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
              Updated {UPDATED} · Originally published {ORIGINALLY_PUBLISHED} · Reviewed for CryptosBeginner
            </p>
            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
              Frontrun is a browser extension that lives inside Axiom, GMGN, Terminal and X. It labels
              the wallets behind the trades, shows you who is really behind an X account, and adds its
              own trade panel with a 1% fee that comes back to you as 90% cashback. This review covers
              how it works, what the paid plans actually add, where the cashback fine print bites, and
              how it stacks up against the terminals it sits on.
            </p>
            <div className="mt-6">
              <PrimaryAffiliateButton>Try Frontrun free</PrimaryAffiliateButton>
            </div>
            <p className="mt-4 max-w-3xl text-xs leading-6 text-slate-400">
              <strong className="text-slate-200">Affiliate disclosure:</strong> Some links on this page
              are affiliate links. CryptosBeginner may earn a commission if you register through one.
              This does not change our assessment criteria or conclusions. This page is educational
              content, not financial advice.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-4xl px-4 pt-10 sm:px-6">
          <AuthorByline updated="29 November 2026" />
        </div>

        <div className="py-10">
          <Section>
            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <p className="text-xs font-black uppercase tracking-[0.16em] text-indigo-700">TL;DR: our take</p>
              <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-slate-600">
                <li>
                  <strong className="text-slate-900">Best for:</strong> active Solana and BNB Chain
                  traders who already live in Axiom, GMGN or Terminal and follow traders on X. Frontrun
                  makes the tools you have smarter instead of asking you to move.
                </li>
                <li>
                  <strong className="text-slate-900">The headline:</strong> a 1% trading fee with 90%
                  cashback, so roughly 0.1% effective before priority fees and tips. No other major
                  terminal gives back anywhere near that share.
                </li>
                <li>
                  <strong className="text-slate-900">The intelligence is the product:</strong> wallet
                  labels that follow you across platforms, smart followers, deleted-post contract
                  history and linked wallets on X profiles. The trading panel is good; the labels are
                  why people install it.
                </li>
                <li>
                  <strong className="text-slate-900">Main caveats:</strong> cashback eligibility is not
                  fully documented, paid plans are pricey for casual traders, there is no published
                  third-party security audit, and the terms cap liability at $100.
                </li>
                <li>
                  <strong className="text-slate-900">Not ideal for:</strong> beginners, mobile-first
                  traders, and anyone who wants a standalone terminal rather than an overlay.
                </li>
              </ul>
            </div>
          </Section>

          <Section id="video">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-slate-500">Video review</p>
            <H2>Watch: Frontrun review</H2>
            <P>
              Our video review walks through Frontrun in a live browser: the labels appearing on a
              terminal, the X profile insights, placing a trade from the Instant Trade panel, and the
              rewards dashboard where the cashback lands.
            </P>
            <div className="relative mt-6 aspect-video w-full overflow-hidden rounded-[1.5rem] border border-slate-200 bg-slate-950">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}`}
                title="Frontrun Review"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
                className="absolute inset-0 h-full w-full"
              />
            </div>
          </Section>

          <Section>
            <p className="text-xs font-black uppercase tracking-[0.16em] text-slate-500">On this page</p>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm font-bold text-indigo-700">
              <li><a href="#video" className="hover:text-indigo-900">Video review</a></li>
              <li><a href="#what-is" className="hover:text-indigo-900">What Frontrun is</a></li>
              <li><a href="#how-to" className="hover:text-indigo-900">Getting started, step by step</a></li>
              <li><a href="#features" className="hover:text-indigo-900">Features that matter</a></li>
              <li><a href="#fees" className="hover:text-indigo-900">Fees and the 90% cashback, in detail</a></li>
              <li><a href="#pricing" className="hover:text-indigo-900">Pricing plans</a></li>
              <li><a href="#pros-cons" className="hover:text-indigo-900">Pros and cons</a></li>
              <li><a href="#safety" className="hover:text-indigo-900">Safety, custody and the terms</a></li>
              <li><a href="#comparison" className="hover:text-indigo-900">Frontrun vs Axiom, GMGN, Photon and Padre</a></li>
              <li><a href="#tips" className="hover:text-indigo-900">Tips for getting the most out of it</a></li>
              <li><a href="#who" className="hover:text-indigo-900">Who it suits, and who should skip it</a></li>
              <li><a href="#verdict" className="hover:text-indigo-900">Verdict</a></li>
              <li><a href="#faq" className="hover:text-indigo-900">FAQ</a></li>
            </ol>
          </Section>

          <Section id="what-is">
            <H2>What is Frontrun?</H2>
            <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-slate-200">
              <Image
                src="/images/frontrun-terminal-labels.png"
                alt="Frontrun wallet labels applied to a token holders list inside a trading terminal, showing wallet addresses with label icons and SOL balances"
                width={2004}
                height={1212}
                className="h-auto w-full"
              />
            </div>
            <P>
              Most trading tools ask you to move house. A new terminal, a new wallet, a new set of
              labels to build from zero. Frontrun takes the opposite approach: it is a browser
              extension that moves into the house you already live in. Install it, open Axiom, GMGN,
              Terminal (Padre) or DexScreener as usual, and the pages gain extra furniture. Wallets in
              the holders list carry labels. An Instant Trade panel appears on token pages. Open X and
              profiles gain a panel showing the wallets linked to that account, the contract addresses
              it has posted (including from posts it later deleted), and which smart accounts follow it.
            </P>
            <P>
              The company behind it is Wifhat, Inc., a Delaware corporation, and the backers are not
              lightweights: Alliance and YZi Labs both invested, and the founding team includes
              engineers from Robinhood Crypto and Mysten Labs, the Sui developer. Frontrun says the
              extension has passed 90,000 Chrome users. Treat that as a company figure; the Chrome Web
              Store listing was showing around 40,000 users in October 2026 coverage, so the truth is
              somewhere in that range and growing.
            </P>
            <P>
              It started life as an intelligence tool, and some older reviews still describe it as
              read-only. That is out of date. Frontrun trades now: market and limit orders on Solana
              and BNB Chain, automated take profit and stop loss, multi-wallet trading, and a bridge to
              TON, which is in beta. The intelligence is still the reason to install it. The trading is
              what makes the cashback possible.
            </P>
          </Section>

          <Section id="how-to">
            <H2>Getting started, step by step</H2>
            <P>
              <strong className="text-slate-900">1. Install the extension.</strong> Add Frontrun from
              the Chrome Web Store (it also lists Firefox and Edge builds) and pin it. Sign in with
              email or a social account; that login is what syncs your labels and settings between
              machines.
            </P>
            <P>
              <strong className="text-slate-900">2. Sort out a wallet.</strong> Frontrun creates a
              wallet for you through Turnkey, with no seed phrase to write down, or you can import an
              existing wallet by private key in the sidepanel. If you import, use a trading wallet,
              not the wallet that holds your long-term bags. That rule applies to every hot trading
              tool, not just this one.
            </P>
            <P>
              <strong className="text-slate-900">3. Fund it.</strong> Send SOL to the wallet address
              for Solana trading, or BNB for BNB Chain. TON is funded differently: bridge SOL inside
              the sidepanel (it routes through ChangeNow and Frontrun quotes 60 to 90 seconds) or
              import a TON wallet.
            </P>
            <P>
              <strong className="text-slate-900">4. Set your presets before you trade.</strong> Open
              the trading settings and set your P1, P2 and P3 quick-buy amounts, slippage, and fee
              mode. Use Auto Fee unless you have a reason not to; it adjusts the priority fee to
              conditions instead of you guessing a fixed number in a fast market. Settings persist per
              chain, so do this once on Solana and once on BNB Chain.
            </P>
            <P>
              <strong className="text-slate-900">5. Trade from the page you are on.</strong> Open any
              token on Axiom, GMGN, Terminal or DexScreener and the Instant Trade panel is there.
              Pressing the I key opens it fast. For a limit order, toggle Market to Limit in the panel
              and set a target price or market cap, or enable the right-click chart option in settings
              and place the order straight off the chart.
            </P>
            <P>
              <strong className="text-slate-900">6. Claim your cashback.</strong> Cashback accrues on
              trades made through Frontrun and is claimed from the rewards dashboard, as SOL, or as
              subscription credits worth 30% more. Claim it regularly. Frontrun's terms give you one
              year from earning it to submit a payout request, after which unclaimed amounts can
              expire.
            </P>
            <div className="mt-6">
              <PrimaryAffiliateButton>Install Frontrun free</PrimaryAffiliateButton>
            </div>
          </Section>

          <Section id="features">
            <H2>Features that matter</H2>
            <P>
              <strong className="text-slate-900">Wallet labels that follow you.</strong> This is the
              core of the product. Frontrun maintains a label database covering KOLs, VCs, insiders,
              smart money and known bad actors, and applies those labels everywhere: X, Axiom, GMGN,
              Terminal, Solscan. The exact size of the database depends on which page of Frontrun's
              site you read, the FAQ says over 100,000 pre-labeled wallets while the pricing page and
              store listing say 6M+ labels, so treat the big number as marketing and the smaller one as
              the floor. Either way, the practical value is real: a label you create or import once
              shows up on every platform, instead of dying inside whichever terminal you made it in.
              You can also import existing labels from GMGN, Axiom and Solscan so you do not start
              over.
            </P>
            <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-slate-200">
              <Image
                src="/images/frontrun-x-insights.png"
                alt="Frontrun X Insights panel on a trader profile showing associated wallets, contract address history including deleted posts, top trades by value, and a smart followers list with labels for top KOLs and project founders"
                width={1872}
                height={2166}
                className="h-auto w-full"
              />
            </div>
            <P>
              <strong className="text-slate-900">X Insights.</strong> Open a trader's X profile and
              Frontrun shows the wallets associated with the account, its full contract address
              history including addresses from deleted posts, rename and bio change history, top
              trades, win rate and PnL, and a Smart Followers list: the notable accounts that follow
              this one, labeled. If you have ever watched a KOL call a token, delete the post, and
              deny it later, you already understand why the deleted-post history matters. The newer
              Trader Location Labels feature flags accounts whose stated location and actual signals
              do not match, which is aimed squarely at VPN-farmed personas.
            </P>
            <P>
              <strong className="text-slate-900">Instant Trade and limit orders.</strong> The trade
              panel supports market and limit orders with per-preset slippage, priority fee, tip and
              MEV mode. Limit orders can be placed three ways: right-clicking the chart on Axiom, GMGN
              or Terminal (off by default, turn it on in settings), the panel's Market to Limit toggle,
              or through AutoTrade. One honest gap: there is no dedicated sniping tool in the
              documentation. The speed story is quick-buy presets, Auto Fee and the hotkey, not a
              purpose-built sniper.
            </P>
            <P>
              <strong className="text-slate-900">AutoTrade.</strong> Take profit, stop loss and
              trailing stop loss that you can arm at the moment you buy, or bolt onto a position you
              already hold. There is also a dev-sell reaction on Solana: if the developer wallet of a
              token you hold sells, Frontrun can auto-sell or auto-buy your position in response.
              Anyone who has held a token through a dev dump will see the appeal, and the limit: a
              reaction is only as good as the liquidity left when it fires.
            </P>
            <P>
              <strong className="text-slate-900">Multi-wallet trading.</strong> Create wallets and
              wallet groups from the selector and trade with several at once, including splitting a
              sell across wallets by percentage. There is also a tidy-up feature that consolidates
              token accounts so you can one-click sell tokens you originally bought through other bots
              such as Akbot or TradeWiz.
            </P>
            <P>
              <strong className="text-slate-900">The rest.</strong> Buy by percentage of wallet
              balance, trade quoted in USDC while amounts display in SOL, wallet share cards for
              posting a wallet's 7-day PnL and win rate, trending accounts and tokens, a FOMO tracker,
              and, on the Gold plan, API access to the Twitter and wallet intelligence data.
            </P>
          </Section>

          <Section id="fees">
            <H2>Fees and the 90% cashback, in detail</H2>
            <P>
              Every major Solana terminal charges the same sticker price: 1% per trade. Frontrun
              charges 1% too. The difference is what comes back. Padre returns 10% of its fee as
              cashback by default, up to 35% if you were referred at the top rate. Bloom and Trojan
              land in a similar 10 to 20% band. Frontrun returns 90%.
            </P>
            <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-slate-950 text-white">
                    <th className="px-4 py-3 font-black">Cost item</th>
                    <th className="px-4 py-3 font-black">What Frontrun charges</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white text-slate-600">
                  <tr>
                    <td className="px-4 py-3 font-bold text-slate-900">Trading fee</td>
                    <td className="px-4 py-3">1% per swap, the same sticker price as Axiom, GMGN and Photon</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-bold text-slate-900">Cashback</td>
                    <td className="px-4 py-3">90% of the fee back, claimed as SOL, or as subscription credits with a 30% bonus</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-bold text-slate-900">Effective fee</td>
                    <td className="px-4 py-3">About 0.1% after cashback, before network and speed costs</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-bold text-slate-900">Network, priority fees and tips</td>
                    <td className="px-4 py-3">Charged separately and set by you, or by Auto Fee. These are not cashbacked away</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-bold text-slate-900">Deposit and withdrawal fees</td>
                    <td className="px-4 py-3">None published. Wallets are self-custodial, so moving funds is an ordinary on-chain transfer</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-bold text-slate-900">Current promotion</td>
                    <td className="px-4 py-3">Frontrun markets 120% cashback: the 90% in SOL plus 30% more if you take credits. Trading volume also earns free plan months, $6,250 of volume for a free Silver month and $15,000 for Gold</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <P>
              Is the cashback actually paid, or is it points and promises? The strongest evidence we
              found is from Lucidity Academy, a trading course that teaches Frontrun and shows its
              author's own rewards dashboard: $29,019.15 of lifetime cashback received, at the 90%
              rate. That is one heavy user's account, not an average, but it is a real dashboard from
              a named third party rather than Frontrun's own marketing.
            </P>
            <P>
              Now the fine print, because there is some. Frontrun's documentation does not define
              precisely which trades are eligible for cashback, and the terms say cashback must be
              claimed within a year of earning it. Cashback also only accrues on trades executed
              through Frontrun itself; the labels work everywhere, but trades you place natively in
              Axiom earn nothing back. And the 0.1% figure is the platform fee only. In a fast market
              your priority fee and tip can cost more than the platform fee you saved, which is an
              argument for Auto Fee and against hero-sized tips on every buy.
            </P>
          </Section>

          <Section id="pricing">
            <H2>Pricing plans</H2>
            <P>
              Trading and cashback are free. What the paid plans sell is intelligence depth and usage
              limits, priced in the open on Frontrun's pricing page:
            </P>
            <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-slate-950 text-white">
                    <th className="px-4 py-3 font-black">Plan</th>
                    <th className="px-4 py-3 font-black">Price</th>
                    <th className="px-4 py-3 font-black">What you get</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white text-slate-600">
                  <tr>
                    <td className="px-4 py-3 font-bold text-slate-900">Free</td>
                    <td className="px-4 py-3">$0</td>
                    <td className="px-4 py-3">Baseline daily and weekly credits, core X features, access to the wallet label database, trending accounts, and trading with up to 90% cashback</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-bold text-slate-900">Silver</td>
                    <td className="px-4 py-3">$75 per month</td>
                    <td className="px-4 py-3">3x usage limits, full customisation of features, trending accounts two hours earlier, label export, earliest-followers view, more smart followers, and Smart Tags</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-bold text-slate-900">Gold</td>
                    <td className="px-4 py-3">$180 per month</td>
                    <td className="px-4 py-3">10x usage limits, a Frontrun badge on X, API access to the intelligence data, and exclusive alpha features</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <P>
              Two things worth knowing before you pay. First, the smart way in is free: trade on the
              free plan, and if you do want Silver, the cashback you take as credits comes with a 30%
              bonus, which is Frontrun effectively discounting its own plans for active traders. A
              30% first-payment sale ran from 23 to 27 November 2026, which is why Silver showed at
              $52.50 for a first month during that window. Second, the terms are blunt that
              subscription payments are non-refundable, and a renewal can be charged to your wallet in
              the 24 hours before the period ends if auto-renew is on. Set a reminder before your
              first renewal date.
            </P>
            <div className="mt-6">
              <PrimaryAffiliateButton>See Frontrun plans</PrimaryAffiliateButton>
            </div>
          </Section>

          <Section id="pros-cons">
            <H2>Pros and cons</H2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-[1.5rem] border border-emerald-200 bg-emerald-50/60 p-6">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-emerald-800">Strengths</p>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-700">
                  <li>90% fee cashback is in a league of its own; the effective fee of about 0.1% undercuts every major terminal</li>
                  <li>Labels and X intelligence work inside the tools you already use, no migration</li>
                  <li>Deleted-post contract history and linked wallets catch behaviour KOLs would rather hide</li>
                  <li>Full trading stack on top: limit orders, take profit, stop loss, trailing stops, multi-wallet</li>
                  <li>Non-custodial Turnkey wallets, no seed phrase, keys exportable, extension code open source</li>
                  <li>Free plan is genuinely usable, including cashback on trades</li>
                </ul>
              </div>
              <div className="rounded-[1.5rem] border border-red-200 bg-red-50/60 p-6">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-red-800">Weaknesses</p>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-700">
                  <li>Cashback eligibility rules are not fully documented, and unclaimed cashback can expire after a year</li>
                  <li>Silver at $75 and Gold at $180 a month are steep for anyone not trading daily</li>
                  <li>No published third-party security audit; the transparency case rests on the open-source build</li>
                  <li>Terms cap the company's liability at $100 and make subscriptions non-refundable</li>
                  <li>Desktop browser only in practice; no mobile app, and TON support is still beta</li>
                  <li>Marketing sometimes outruns the product, including a GTA VI giveaway post that drew an X Community Note</li>
                </ul>
              </div>
            </div>
          </Section>

          <Section id="safety">
            <H2>Safety, custody and the terms</H2>
            <P>
              Frontrun's custody model is the modern embedded-wallet one. New wallets are created
              through Turnkey, which generates and stores keys inside its own secure infrastructure
              and signs transactions there; Frontrun states it never has access to your private keys
              or the ability to move funds on your behalf, and markets this as a zero key access
              architecture. It is the same provider Axiom uses. Imported wallets are the other route,
              and there the responsibility is yours: a private key pasted into a browser extension
              should belong to a trading wallet with limited funds, full stop.
            </P>
            <P>
              On transparency, Frontrun does one thing most competitors do not: it publishes the exact
              Plasmo build it ships to the Chrome Web Store on GitHub and explains every permission
              the extension requests. What it does not have is a named third-party security audit. The
              open-source build is a real check, but it is not the same as an audit, and the review
              would be dishonest if it blurred that line.
            </P>
            <P>
              The terms deserve a skim before you fund anything, because a few clauses matter in real
              life. Frontrun itself warns that labels and analytics can be incomplete, delayed or
              wrongly attributed, and that a label does not verify anyone's identity. Stop losses are
              explicitly not a guarantee of a maximum loss. Signing out, closing the browser or
              uninstalling the extension does not cancel server-side orders; each order has to be
              cancelled individually. With delegated signing on, a permitted transaction can be signed
              without asking you again, including while you are offline. And the liability cap is
              $100, with the service provided as is. None of this is unusual for the category, all of
              it is worth knowing before your first deposit rather than after your first surprise.
            </P>
          </Section>

          <Section id="comparison">
            <H2>Frontrun vs Axiom, GMGN, Photon and Padre</H2>
            <P>
              The comparison is slightly unfair by design, because Frontrun is not really competing
              with these terminals; it runs on top of three of them. But traders choose where their
              fees go, so the fee table is the honest way to compare:
            </P>
            <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-slate-950 text-white">
                    <th className="px-4 py-3 font-black">Tool</th>
                    <th className="px-4 py-3 font-black">Type</th>
                    <th className="px-4 py-3 font-black">Trading fee</th>
                    <th className="px-4 py-3 font-black">Cashback</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white text-slate-600">
                  <tr>
                    <td className="px-4 py-3 font-bold text-slate-900">Frontrun</td>
                    <td className="px-4 py-3">Browser extension overlay</td>
                    <td className="px-4 py-3">1%, about 0.1% effective after cashback</td>
                    <td className="px-4 py-3">90% of fees back</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-bold text-slate-900">Axiom</td>
                    <td className="px-4 py-3">Web terminal</td>
                    <td className="px-4 py-3">1%, falling to 0.75 to 0.95% on volume tiers</td>
                    <td className="px-4 py-3">Tier based, well below Frontrun's rate</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-bold text-slate-900">GMGN</td>
                    <td className="px-4 py-3">Web terminal</td>
                    <td className="px-4 py-3">1%</td>
                    <td className="px-4 py-3">No comparable headline cashback</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-bold text-slate-900">Photon</td>
                    <td className="px-4 py-3">Web terminal</td>
                    <td className="px-4 py-3">1% on buys and sells</td>
                    <td className="px-4 py-3">No comparable headline cashback</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-bold text-slate-900">Padre (Terminal)</td>
                    <td className="px-4 py-3">Web terminal, now owned by Pump.fun</td>
                    <td className="px-4 py-3">1% flat, no tiers</td>
                    <td className="px-4 py-3">10% by default, up to 35% via referral, locked at sign-up</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <P>
              Read the table the right way. If you trade inside Axiom because you love its trenches,
              Frontrun does not ask you to leave; it asks you to route the same trades through its
              panel on the same page and keep 90% of the fee. GMGN remains Frontrun's closest rival on
              the intelligence side, with its own smart money tracking and copy trading, and plenty of
              traders run both. What none of the terminals give you is the X layer: labels, deleted
              post history and smart followers inside the social app where the calls actually happen.
              One name to leave out of your shortlist: BullX, which older comparison articles still
              list, halted trading in June 2026 and has not relaunched.
            </P>
            <P>
              Our full reviews of the terminals:{" "}
              <Link href="/tools/padre-review" className="font-bold text-indigo-700 underline hover:text-indigo-900">
                Padre (Terminal)
              </Link>
              {", "}
              <Link href="/tools/gmgn-review" className="font-bold text-indigo-700 underline hover:text-indigo-900">
                GMGN
              </Link>
              {", and the "}
              <Link href="/tools/axiom-pro" className="font-bold text-indigo-700 underline hover:text-indigo-900">
                Axiom guide
              </Link>
              .
            </P>
          </Section>

          <Section id="tips">
            <H2>Tips for getting the most out of Frontrun</H2>
            <P>
              <strong className="text-slate-900">Start free, upgrade with cashback.</strong> The free
              plan trades and earns cashback. Run it for a few weeks, watch your credit usage, and
              only upgrade if you are actually hitting limits. If you do upgrade, pay with cashback
              credits and the 30% bonus stretches them further.
            </P>
            <P>
              <strong className="text-slate-900">Claim cashback on a schedule.</strong> Put a monthly
              reminder on it. The terms give you a year to claim before amounts can expire, and money
              sitting unclaimed in a dashboard is money at platform risk.
            </P>
            <P>
              <strong className="text-slate-900">Let Auto Fee drive.</strong> Fixed priority fees are
              either too high in quiet markets or too low in hot ones. Auto Fee adjusts per trade, and
              on a tool whose whole pitch is fee efficiency, hand-setting a fat tip on every buy
              defeats the purpose.
            </P>
            <P>
              <strong className="text-slate-900">Arm your exits when you enter.</strong> Set take
              profit and stop loss in AutoTrade at buy time, not after the position moves. And
              remember the terms' warning in reverse: signing out does not cancel those orders, which
              is what you want while they are working for you, and something to check individually
              when you close a position manually.
            </P>
            <P>
              <strong className="text-slate-900">Treat labels as leads, not proof.</strong> Frontrun's
              own terms say labels can be misattributed. Before you size into a trade because a wallet
              is labeled smart money, open it on Solscan and look at the actual history. Thirty
              seconds of checking has saved more accounts than any label database.
            </P>
            <P>
              <strong className="text-slate-900">Import your old labels on day one.</strong> If you
              have months of labels built up in GMGN, Axiom or Solscan, import them instead of
              starting cold. The network effect of your own research is half the product's value.
            </P>
            <P>
              <strong className="text-slate-900">Keep a separate trading wallet.</strong> Fund the
              Frontrun wallet with what this week's trading needs and sweep profits out. That habit
              matters more than any single security feature, on every tool in this category.
            </P>
          </Section>

          <Section id="who">
            <H2>Who it suits, and who should skip it</H2>
            <P>
              Frontrun suits the trader who already has a workflow: a terminal they like, a set of
              accounts they follow on X, and a fee bill at the end of the month that makes them wince.
              For that trader the pitch is unusually clean, because nothing about the workflow has to
              change. The labels make the existing research faster, the X panel answers the "who is
              this account really" question in one click, and the cashback quietly refunds most of the
              cost of trading.
            </P>
            <P>
              Skip it if you are new to on-chain trading. An overlay that surfaces smart money labels
              can make a beginner feel informed while they are really just following other people's
              exits; learn manual spot trading first, ideally with our{" "}
              <Link href="/tools/paper-trading" className="font-bold text-indigo-700 underline hover:text-indigo-900">
                paper trading simulator
              </Link>
              . Skip it if you trade mainly from your phone, because there is no mobile app. And skip
              the paid plans if you trade a few times a week; the free tier plus cashback covers that
              usage comfortably, whatever the upgrade prompts imply.
            </P>
          </Section>

          <Section id="verdict">
            <H2>Verdict</H2>
            <P>
              Frontrun is the rare trading tool that does not demand you change how you trade. It
              makes the terminals you already use more honest, by showing you who is behind the
              wallets and the X accounts, and it makes them cheaper, by handing 90% of its fee back.
              The intelligence layer is the real product and it is genuinely differentiated; nobody
              else puts deleted-post contract history and smart follower labels inside X itself.
            </P>
            <P>
              The reservations are about polish and paper, not concept. Cashback eligibility should be
              documented properly, the paid plans are priced for professionals, an independent audit
              would strengthen a safety story that currently leans on open source and Turnkey's
              reputation, and the marketing team occasionally writes cheques the product team has to
              cash. None of that stops the free plan being an easy recommendation for active Solana
              and BNB Chain traders: install it, keep your terminal, and let the fee come back to you.
            </P>
            <div className="mt-6">
              <PrimaryAffiliateButton>Try Frontrun free</PrimaryAffiliateButton>
            </div>
          </Section>

          <Section id="faq">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-slate-500">FAQ</p>
            <H2>Frontrun questions</H2>
            <div className="mt-6 space-y-3">
              {faqItems.map((item) => (
                <details key={item.question} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <summary className="cursor-pointer font-black text-slate-950">{item.question}</summary>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.answer}</p>
                </details>
              ))}
            </div>
          </Section>

          <Section>
            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 text-sm leading-7 text-slate-600">
              <p>
                <strong className="text-slate-900">Disclaimer:</strong> Educational content only. This
                page is not financial, investment, legal, or tax advice. On-chain trading, especially
                in memecoins, involves a real risk of losing everything you put in. Cashback rates,
                plan prices and features change; verify the live terms on Frontrun's own site before
                depositing funds or paying for a plan. Availability of linked third-party sites depends
                on their own terms.
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-sm font-bold">
                <Link href="/tools/padre-review" className="text-indigo-700 hover:text-indigo-900">
                  Read the Padre (Terminal) review →
                </Link>
                <Link href="/tools/gmgn-review" className="text-indigo-700 hover:text-indigo-900">
                  Read the GMGN review →
                </Link>
                <Link href="/methodology" className="text-indigo-700 hover:text-indigo-900">
                  See our methodology →
                </Link>
              </div>
            </div>
          </Section>
        </div>
      </main>
      <Footer />
    </>
  );
}
