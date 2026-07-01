import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'AdarshRust Notes',
  tagline: 'Technical reference — Rust · Backend · Async · Concurrency · Systems',
  favicon: 'img/favicon.ico',

  url: 'https://notes.adarshrust.com',
  baseUrl: '/',

  organizationName: 'adarsh',
  projectName: 'adarshrust-notes',

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  themes: [
    // Local full-text search — no server, no API key, works on Cloudflare Pages
    // Builds search index at compile time; hashed filenames for CDN cache busting
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['en'],
        indexDocs: true,
        indexBlog: false,
        docsRouteBasePath: '/docs',
        searchResultLimits: 12,
        searchBarShortcutHint: false,
        highlightSearchTermsOnTargetPage: true,
        // Exclude section index pages from search results — they're navigation, not content
        // Individual note pages are indexed with full text
        explicitSearchResultPath: true,
      },
    ],
    '@docusaurus/theme-mermaid',
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/webrowse/adarshrust-notes/edit/main/',
          // Requires git history — enable after first commit
          showLastUpdateTime: false,
          showLastUpdateAuthor: false,
          breadcrumbs: true,
          exclude: ['_templates/**'],
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
          filename: 'sitemap.xml',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },

    metadata: [
      {name: 'keywords', content: 'rust, backend, async, concurrency, systems, engineering'},
      {name: 'robots', content: 'index, follow'},
    ],

    navbar: {
      title: 'adarshrust.notes',
      hideOnScroll: true,
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'notesSidebar',
          position: 'left',
          label: 'Notes',
        },
        {
          to: '/docs/tags',
          label: 'Tags',
          position: 'left',
        },
        {
          href: 'https://github.com/webrowse/adarshrust-notes',
          'aria-label': 'GitHub',
          position: 'right',
          className: 'header-github-link',
        },
      ],
    },

    footer: {
      style: 'dark',
      copyright: `notes.adarshrust.com`,
    },

    prism: {
      // oneDark for both modes — consistent engineering aesthetic
      theme: prismThemes.oneDark,
      darkTheme: prismThemes.oneDark,
      additionalLanguages: [
        'rust',
        'toml',
        'bash',
        'json',
        'yaml',
        'sql',
        'docker',
      ],
      defaultLanguage: 'rust',
    },

    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },

    mermaid: {
      theme: {light: 'dark', dark: 'dark'},
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
