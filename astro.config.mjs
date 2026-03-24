// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';

import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  integrations: [
      sitemap({
          i18n: {
              defaultLocale: 'ko',
              locales: { ko: 'ko-KR', en: 'en-US' },
          },
      }),
      starlight({
          title: 'Python by Tough Cookie',
          description: 'A Python guide for First-time Coder',
          logo: {
              light: './src/assets/logo-light.svg',
              dark: './src/assets/logo-dark.svg',
              alt: 'Python by Tough Cookie logo',
              replacesTitle: false,
          },
          defaultLocale: 'root',
          locales: {
              root: { label: '한국어', lang: 'ko' },
          },
          components: {
              SiteTitle: './src/components/site-title.astro',
          },
          customCss: ['./src/styles/custom.scss'],
          social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/alsh0807/Python-by-Tough-Cookie' }],
          sidebar: [
              {
                  label: 'Guides',
                  items: [
                      // Each item here is one entry in the navigation menu.
                      { label: 'Example Guide', slug: 'guides/example' },
                  ],
              },
              {
                  label: 'Reference',
                  autogenerate: { directory: 'reference' },
              },
          ],
      }),
	],

  adapter: vercel(),
});