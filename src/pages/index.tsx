import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import styles from './index.module.css';

const SECTIONS = [
  {
    label: 'rust/',
    path: '/docs/rust',
    description: 'Ownership, async, concurrency, patterns, unsafe, smart pointers',
  },
  {
    label: 'backend/',
    path: '/docs/backend',
    description: 'Axum, SQLx, tracing, auth, caching, databases',
  },
  {
    label: 'systems/',
    path: '/docs/systems',
    description: 'Tokio, networking, distributed systems, event-driven, observability',
  },
  {
    label: 'system-design/',
    path: '/docs/system-design',
    description: 'CAP, consistency, scalability, distributed patterns',
  },
  {
    label: 'architecture/',
    path: '/docs/architecture',
    description: 'Patterns, ADRs, trade-off analysis, design decisions',
  },
  {
    label: 'interviews/',
    path: '/docs/interviews',
    description: 'Rust, system design, and behavioral interview preparation',
  },
  {
    label: 'projects/',
    path: '/docs/projects',
    description: 'Technical decisions and learnings from real work',
  },
] as const;

export default function Home(): React.ReactElement {
  return (
    <Layout
      title="Engineering Notes"
      description="Personal technical reference — Rust, backend, systems, concurrency"
    >
      <main className={styles.main}>
        <div className={styles.header}>
          <h1 className={styles.title}>adarshrust.notes</h1>
          <p className={styles.subtitle}>
            Technical reference — not a blog. Search or navigate by section.
          </p>
          <div className={styles.tip}>
            <kbd>⌘K</kbd> or <kbd>Ctrl+K</kbd> to search
          </div>
        </div>

        <div className={styles.grid}>
          {SECTIONS.map((s) => (
            <Link key={s.path} to={s.path} className={styles.card}>
              <span className={styles.cardLabel}>{s.label}</span>
              <span className={styles.cardDesc}>{s.description}</span>
            </Link>
          ))}
        </div>

        <div className={styles.footer}>
          <Link to="/docs" className={styles.footerLink}>
            Browse all notes →
          </Link>
          <Link to="/docs/tags" className={styles.footerLink}>
            Browse by tag →
          </Link>
        </div>
      </main>
    </Layout>
  );
}
