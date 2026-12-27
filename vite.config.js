import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { notices } from './scripts/licencas.mjs';

/* O programa compilado abre com duplo clique (file://), sem servidor. Módulos
   ES não carregam assim: o pacote sai num script único, comum e adiado. */
function openFromDisk() {
  return {
    name: 'abrir-do-disco',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler: html => html
        .replace(/<script type="module" crossorigin/g, '<script defer')
        .replace(/<link rel="stylesheet" crossorigin/g, '<link rel="stylesheet"'),
    },
  };
}

/* Licença do programa e de tudo que vai no pacote. */
function licenseFile() {
  return {
    name: 'licencas',
    apply: 'build',
    generateBundle() { this.emitFile({ type: 'asset', fileName: 'LICENCAS.txt', source: notices() }); },
  };
}

export default defineConfig({
  base: './',
  plugins: [vue(), openFromDisk(), licenseFile()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: {
    outDir: 'docs', // pasta publicada
    emptyOutDir: true,
    target: ['chrome119', 'firefox128', 'safari18'],
    modulePreload: false,
    assetsInlineLimit: 0,
    cssCodeSplit: false, // uma folha de estilo só, carregada antes do script
    rollupOptions: { output: { format: 'iife' } },
  },
});
