// Builds the templates the way a user would: a fresh Angular app on the given
// version, with the packed library from dist/ngx-motion, every file from the
// template code bundles (public/template-code, from template-code.mjs) and the
// routes each SETUP.md says to add. CI runs it on every supported Angular major.
//
//   node scripts/template-code.mjs
//   node scripts/template-app.mjs --angular 21 --lib ./hilux-ngx-motion-2.10.0.tgz --out ../template-app
//   cd ../template-app && npm install --no-audit --no-fund && npx ng build
import { readFileSync, readdirSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { parseArgs } from 'node:util';

const { values } = parseArgs({ options: {
  angular: { type: 'string' }, lib: { type: 'string' }, out: { type: 'string' },
} });
if (!values.angular || !values.lib || !values.out) {
  console.error('usage: template-app.mjs --angular <major> --lib <package.tgz> --out <dir>');
  process.exit(1);
}

const root = new URL('..', import.meta.url).pathname;
const bundles = join(root, 'public/template-code');
if (!existsSync(bundles)) throw new Error('template-app: run scripts/template-code.mjs first');

const out = resolve(values.out);
const lib = resolve(values.lib);
const major = values.angular;
rmSync(out, { recursive: true, force: true });

const write = (path, text) => {
  const file = join(out, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
};
const json = (path, data) => write(path, JSON.stringify(data, null, 2) + '\n');

// Every template's files (shared ones are identical, so writing twice is fine),
// and the routes and imports its SETUP.md tells the reader to add
const routes = [];
const imports = new Set();
for (const name of readdirSync(bundles).filter(f => f.endsWith('.json')).sort()) {
  const bundle = JSON.parse(readFileSync(join(bundles, name), 'utf8'));
  for (const f of bundle.files) {
    if (f.path === 'SETUP.md') {
      const route = f.code.match(/```ts\n([\s\S]*?)\n```/);
      if (!route) throw new Error(`template-app: no route in ${bundle.id}'s SETUP.md`);
      routes.push(route[1]);
      for (const m of f.code.matchAll(/with `(import [^`]+;)`/g)) imports.add(m[1]);
    } else {
      write(f.path, f.code);
    }
  }
}

const angular = `^${major}.0.0`;
const motion = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).devDependencies.motion;
json('package.json', {
  name: 'template-app', private: true,
  scripts: { build: 'ng build' },
  dependencies: {
    '@angular/common': angular, '@angular/compiler': angular, '@angular/core': angular,
    '@angular/platform-browser': angular, '@angular/router': angular,
    '@hilux/ngx-motion': `file:${lib}`, motion, rxjs: '~7.8.0', tslib: '^2.3.0',
  },
  devDependencies: {
    '@angular/build': angular, '@angular/cli': angular, '@angular/compiler-cli': angular,
    // Angular 21's compiler supports TypeScript up to 5.9
    typescript: major === '21' ? '~5.9.0' : '~6.0.0',
  },
});

json('angular.json', {
  $schema: './node_modules/@angular/cli/lib/config/schema.json',
  version: 1, newProjectRoot: 'projects',
  projects: { app: {
    projectType: 'application', root: '', sourceRoot: 'src',
    architect: { build: {
      builder: '@angular/build:application',
      options: {
        browser: 'src/main.ts', index: 'src/index.html', tsConfig: 'tsconfig.json',
        inlineStyleLanguage: 'scss',
        // The design tokens, as SETUP.md says
        styles: ['src/app/kit/shared/kit-theme.scss'],
      },
    } },
  } },
});

json('tsconfig.json', {
  compilerOptions: {
    strict: true, noImplicitOverride: true, noPropertyAccessFromIndexSignature: true,
    noImplicitReturns: true, noFallthroughCasesInSwitch: true, skipLibCheck: true,
    isolatedModules: true, experimentalDecorators: true, importHelpers: true,
    target: 'ES2022', module: 'preserve', moduleResolution: 'bundler',
  },
  angularCompilerOptions: { strictInjectionParameters: true, strictInputAccessModifiers: true, strictTemplates: true },
  files: ['src/main.ts'],
});

write('src/index.html', '<!doctype html>\n<html lang="en">\n<head><meta charset="utf-8"><base href="/"><title>Templates</title></head>\n<body><app-root></app-root></body>\n</html>\n');

// Zoneless, as a new Angular app is
write('src/main.ts', `import { Component, provideZonelessChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { RouterOutlet, provideRouter } from '@angular/router';
import { routes } from './app/app.routes';

@Component({ selector: 'app-root', imports: [RouterOutlet], template: '<router-outlet />' })
class App {}

bootstrapApplication(App, { providers: [provideZonelessChangeDetection(), provideRouter(routes)] })
  .catch(err => console.error(err));
`);

write('src/app/app.routes.ts', `import { Routes } from '@angular/router';
${[...imports].join('\n')}

export const routes: Routes = [
${routes.map(r => r.replace(/^/gm, '  ')).join(',\n')},
];
`);

console.log(`template-app: Angular ${major}, ${routes.length} templates → ${out}`);
