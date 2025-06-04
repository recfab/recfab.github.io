import type { ReactNode } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import HomepageFeatures from "@site/src/components/HomepageFeatures";
import Heading from "@theme/Heading";

import styles from "./index.module.css";

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx("hero hero--primary", styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <p>
          I use this site to write about what I learn. It's mainly a blog at the
          moment. I plan to add tools and personal documentation in the future.
        </p>
        <p>
          For most posts/pages, the audience is myself in the future. I don't
          plan to share this widely, but if someone happens upon it and finds it
          useful, then sweet.
        </p>
        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" to="/blog/">
            Blog
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={`Hello from ${siteConfig.title}`}
      description="Description will go into a meta tag in <head />"
    >
      <HomepageHeader />
      {/* <main><HomepageFeatures /></main> */}
    </Layout>
  );
}
