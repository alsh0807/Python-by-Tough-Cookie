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
          title: 'Python by Tough Cookie Dev',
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
                  label: '시작하기',
                  autogenerate: { directory: 'getting-started' },
              },
              {
                label: '코드로 생각하기',
                autogenerate: { directory: 'thinking-in-code' }
              }
          ],
      }),
	],

  adapter: vercel(),
});
