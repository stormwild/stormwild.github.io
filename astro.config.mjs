import { defineConfig } from 'astro/config'
import { unified } from '@astrojs/markdown-remark'
import sitemap from '@astrojs/sitemap'
import rehypeMermaid from 'rehype-mermaid'

// import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  site: 'https://stormwild.github.io',
  compressHTML: true,

  image: {
    domains: [],
  },

  markdown: {
    processor: unified({
      rehypePlugins: [
        [
          rehypeMermaid,
          {
            strategy: 'img-svg',
            dark: true,
          },
        ],
      ],
    }),
    syntaxHighlight: {
      type: 'shiki',
      excludeLangs: ['mermaid', 'math'],
    },
  },

  vite: {
    ssr: {
      noExternal: ['bootstrap'],
    },
  },
  integrations: [sitemap()],
})
