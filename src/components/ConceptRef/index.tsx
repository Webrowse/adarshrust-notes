import React from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

interface Props {
  title: string;
  href: string;
  description?: string;
}

export default function ConceptRef({title, href, description}: Props): React.ReactElement {
  return (
    <Link to={href} className={styles.ref}>
      <span className={styles.arrow}>→</span>
      <span className={styles.content}>
        <span className={styles.title}>{title}</span>
        {description && <span className={styles.description}>{description}</span>}
      </span>
    </Link>
  );
}
