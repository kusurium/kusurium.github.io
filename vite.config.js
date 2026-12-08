import {defineConfig} from 'vite';
import {glyphGeometryModule} from './scripts/glyph-geometry.js';

const geometryId = 'virtual:glyph-geometry';
const glyphGeometry = {
  name: 'glyph-geometry',
  resolveId: id => id === geometryId ? `\0${geometryId}` : null,
  load: id => id === `\0${geometryId}` ? glyphGeometryModule() : null,
};

export default defineConfig({
  base: './',
  esbuild: {jsx: 'automatic'},
  plugins: [glyphGeometry],
});
