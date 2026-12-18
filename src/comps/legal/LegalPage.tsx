import Head from "next/head";
import Link from "next/link";
import type { LegalDoc } from "@/lib/legal";
import SiteFooter from "@/comps/landing/SiteFooter";

interface LegalPageProps extends LegalDoc {
  title: string;
  description: string;
}

/** Shared layout for /privacy and /terms: logo bar, the rendered document, footer. */
export default function LegalPage({ title, description, html, hasPlaceholders }: LegalPageProps) {
  return (
    <>
      <Head>
        <title>{`${title} — Driip`}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {hasPlaceholders && <meta name="robots" content="noindex" />}
        <link rel="icon" href="/favicon.png" type="image/png" />
      </Head>
      <nav>
        <Link href="/" className="nav-logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/driip-logo.png" alt="Driip Inc." style={{ mixBlendMode: "screen" }} />
        </Link>
      </nav>
      <main className="legal">
        <article className="legal-doc" dangerouslySetInnerHTML={{ __html: html }} />
      </main>
      <SiteFooter />
    </>
  );
}
