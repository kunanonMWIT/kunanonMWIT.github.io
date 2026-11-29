// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import solidJs from '@astrojs/solid-js';

import icon from 'astro-icon';

import Icons from 'unplugin-icons/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://kunanonmwit.github.io',
  vite: {
    plugins: [tailwindcss(), Icons({ compiler: 'solid' })]
  },

  integrations: [solidJs(), icon()]
});