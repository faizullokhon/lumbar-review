import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

/** Lists the finished build for the service worker, so offline mode always matches the release. */
function offline(): Plugin {
  return {
    name: 'offline', apply: 'build',
    closeBundle() {
      const dist = join(import.meta.dirname, 'dist');
      const walk = (d: string): string[] => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
      const files = walk(dist).map((f) => relative(dist, f)).filter((f) => !/\.map$|^sw\.js$|^robots\.txt$/.test(f)).sort();
      const hash = createHash('sha256'); for (const f of files) hash.update(f).update(readFileSync(join(dist, f)));
      const list = ['./', ...files.filter((f) => f !== 'index.html').map((f) => `./${f}`)];
      writeFileSync(join(dist, 'sw.js'), readFileSync(join(import.meta.dirname, 'src/sw.js'), 'utf8').replace('__VERSION__', `lumbar-${hash.digest('hex').slice(0, 12)}`).replace('__FILES__', JSON.stringify(list)));
    },
  };
}
export default defineConfig({
  base: './',
  plugins: [react(), offline()],
  build: { target: 'es2022', sourcemap: false, assetsInlineLimit: 0, chunkSizeWarningLimit: 700 },
});
