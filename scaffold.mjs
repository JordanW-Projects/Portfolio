import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname } from 'node:path';

const components = ['Header', 'ContactLinks', 'Tabs', 'SkillTree',
  'SkillNode', 'ProjectList', 'ProjectCard'];

const files = [
  '.github/workflows/deploy.yml',
  'src/App.module.css',
  'src/data/profile.js', 'src/data/skills.js', 'src/data/projects.js',
  'src/lib/buildTreeLayout.js', 'src/lib/getHighlight.js',
  'src/styles/tokens.css', 'src/styles/global.css',
  'src/test/setup.js',
  ...components.flatMap((c) => [
    `src/components/${c}.jsx`, `src/components/${c}.module.css`,
  ]),
];

const tests = ['src/App.test.jsx', 'src/data/data.test.js',
  'src/lib/getHighlight.test.js'];
const placeholder = "import { test } from 'vitest';\ntest.todo('write this test');\n";

function create(path, content = '') {
  if (existsSync(path)) return;
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
  console.log('created', path);
}

files.forEach((f) => create(f));
tests.forEach((f) => create(f, placeholder));
mkdirSync('public/images', { recursive: true });