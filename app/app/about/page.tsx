// About page (Plan Day 26); name and LinkedIn added Day 27 (Decisions, 5 Dec).

import Link from "next/link";
import { SiteHeader } from "../ui/header";

export const metadata = { title: "About · WhoLLsoMe" };

export default function AboutPage() {
  return (
    <div className="page">
      <SiteHeader />
      <main className="prose">
        <h1>About</h1>
        <p className="lede">
          WhoLLsoMe answers what you&apos;re carrying with passages from the world&apos;s wisdom literature, word for
          word, instead of a chatbot&apos;s opinion.
        </p>

        <h2>Why</h2>
        <p>
          Many people now turn to AI to think things through. General chatbots tend to agree with you and keep
          you talking. This app does something narrower: it finds what thoughtful people have already written
          about situations like yours, and shows it exactly as they wrote it.
        </p>

        <h2>How it works</h2>
        <ol>
          <li>You describe a mood or situation, or press <em>Surprise me</em>.</li>
          <li>
            The site searches a library of about 5,400 passages from 36 public-domain and openly licensed works, from the
            Dhammapada and the Tao Te Ching to Seneca and Marcus Aurelius, for ones whose meaning is close to
            yours.
          </li>
          <li>
            Each passage appears with a short plain-language version, written with AI in advance and checked by a
            second AI review, next to the original text and its translator.
          </li>
          <li>
            If you ask, <em>Explain</em> writes a few sentences on how the passage might apply to what you said.
            That text is AI-generated and labelled as such.
          </li>
        </ol>
        <p>The passages themselves are never rewritten, shortened or modernised.</p>

        <h2>What it isn&apos;t</h2>
        <p>
          It isn&apos;t therapy, advice or a crisis service. If you&apos;re struggling, please use{" "}
          <Link href="/help">Need help now?</Link> to reach people trained to help.
        </p>

        <h2>Who made it</h2>
        <p>
          Built by Shailesh Tainwala as a personal project, to show how a careful, honest AI product can be
          designed, tested and measured. The code is on{" "}
          <a href="https://github.com/stainwal/WhoLLsoMe">GitHub</a>.
        </p>
        {/* Single contact link; repoint to the personal website once it exists (Decisions, 5 Dec). */}
        <p>
          <a href="https://www.linkedin.com/in/shaileshtainwala/" rel="me">Shailesh Tainwala on LinkedIn</a>
        </p>
        <p>
          See <Link href="/privacy">Privacy</Link> for what happens to what you type.
        </p>
      </main>
    </div>
  );
}
