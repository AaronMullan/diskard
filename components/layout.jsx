import React from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import styles from './layout.module.css';
import Header from './Header';
import Footer from './Footer';

const siteTitle = 'Diskard';
const siteUrl = 'https://diskard.vercel.app';
const defaultDescription = 'Diskârd is a boutique garbage arbitrage and collection service.';

// Link previews (Bluesky, Mastodon, Slack, iMessage…) read the og: tags, and
// they need absolute URLs.
export default function Layout({ children, title, description = defaultDescription }) {
  const { pathname } = useRouter();
  const fullTitle = title ? `${title} | ${siteTitle}` : siteTitle;

  return (
    <div className={styles.container}>
      <div className={styles.inner}>
        <Head>
          <title>{fullTitle}</title>
          <link rel="icon" href="/favicon.ico" />
          <meta name="description" content={description} />
          <meta property="og:type" content="website" />
          <meta property="og:site_name" content={siteTitle} />
          <meta property="og:title" content={fullTitle} />
          <meta property="og:description" content={description} />
          <meta property="og:url" content={`${siteUrl}${pathname}`} />
          <meta property="og:image" content={`${siteUrl}/images/preview.png`} />
          <meta property="og:image:width" content="1117" />
          <meta property="og:image:height" content="700" />
          <meta name="twitter:card" content="summary_large_image" />
        </Head>
        <Header />
        <main>{children}</main>
        <Footer />
      </div>
    </div>
  );
}
