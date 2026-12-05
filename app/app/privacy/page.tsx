// Privacy page (Plan Day 26). Plain statements of what the site does with data; each one matches the code:
// no user text stored (api routes log labels and counts only), rate-limit keys (lib/guards.ts visitorKey,
// backend/app.sql rate_limits, pruned after 2 days), api_spend and reports tables, browser storage keys.

import { SiteHeader } from "../ui/header";

export const metadata = { title: "Privacy · WhoLLsoMe" };

export default function PrivacyPage() {
  return (
    <div className="page">
      <SiteHeader />
      <main className="prose">
        <h1>Privacy</h1>
        <p className="lede">The short version: what you type is used to answer you, then dropped. This site doesn&apos;t store it.</p>

        <h2>What you type</h2>
        <p>
          When you search or ask for an explanation, your words are sent to two AI services to do the work:
          Anthropic (Claude), which checks for signs of crisis, prepares your words for the search and writes explanations, and Voyage AI, which turns
          your words into numbers so passages with similar meaning can be found. Neither this site&apos;s database
          nor its logs keep your words. Each service handles data under its own policy:{" "}
          <a href="https://www.anthropic.com/legal/privacy">Anthropic</a>,{" "}
          <a href="https://www.voyageai.com/privacy">Voyage AI</a>.
        </p>

        <h2>What the site keeps</h2>
        <ul>
          <li>
            <strong>Usage limits.</strong> To stop any one visitor using up the site&apos;s budget, it counts requests
            per visitor per hour. The visitor is identified by a scrambled (salted and hashed) form of your IP
            address, not the address itself, and these counts are deleted after about 2 days.
          </li>
          <li>
            <strong>Cost log.</strong> For each AI call: the time, which feature, which model, the number of tokens
            and the cost. No text, and nothing that identifies you.
          </li>
          <li>
            <strong>Reports.</strong> If you report a passage: the passage, the reason you picked and the time.
            Not what you wrote, and nothing that identifies you.
          </li>
          <li>
            <strong>Error counts.</strong> Server logs record which feature ran and whether it failed, never what
            you typed.
          </li>
        </ul>

        <h2>What stays in your browser</h2>
        <ul>
          <li>Passages you save, kept on this device only. Clearing your browser&apos;s site data removes them.</li>
          <li>A note that you&apos;ve dismissed the welcome message.</li>
          <li>Before public launch, a cookie that remembers you entered the access code (30 days).</li>
        </ul>
        <p>No advertising, no analytics, no tracking cookies.</p>

        <h2>Other services</h2>
        <ul>
          <li>
            <strong>Cloudflare Turnstile</strong> checks that requests come from a person, not a bot. It runs in your
            browser and may collect signals about your browser and connection under{" "}
            <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare&apos;s privacy policy</a>.
          </li>
          <li>
            <strong>Vercel</strong> hosts the site. Like any web host, it sees standard request information such
            as IP addresses and the pages requested, under{" "}
            <a href="https://vercel.com/legal/privacy-policy">Vercel&apos;s privacy policy</a>.
          </li>
          <li>
            <strong>Supabase</strong> hosts the database of passages and the records listed above.
          </li>
        </ul>

        <p className="hint">Last updated 5 December 2026.</p>
      </main>
    </div>
  );
}
