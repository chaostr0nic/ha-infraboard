import { readFileSync } from 'node:fs';
import { nodeResolve } from '@rollup/plugin-node-resolve';

const notices = new Set(['LICENSE', ...['lit', 'lit-element', 'lit-html', '@lit/reactive-element']
  .map(name => `node_modules/${name}/LICENSE`)].map(path => readFileSync(path, 'utf8').trim()));

export default {
  input: '.build/infraboard-card.js',
  plugins: [nodeResolve({ browser: true })],
  output: {
    file: 'dist/infraboard-card.js',
    format: 'es',
    banner: `/*\n${[...notices].join('\n\n')}\n*/`
  }
};
