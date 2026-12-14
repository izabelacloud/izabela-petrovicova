import { createServer } from 'vite';
import { createElement as el } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import assert from 'node:assert/strict';
const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true },
});
try {
  const load = async (name) =>
    (await server.ssrLoadModule('/src/' + name)).default;
  const App = await load('App.jsx'),
    i18n = await load('i18n/index.js'),
    languages = await load('i18n/languages.js');
  const paths = [
    '/',
    '/profile',

    '/contact',
    '/destinations',
    '/destinations?activity=Climbing',
    '/destinations?activity=Climbing&peak=mt-shasta-helen-lake-2023',
    '/destinations?entry=58',
    '/adventures',
    '/adventures/mountains',
    '/adventures/diving',
    '/adventures/skiing',
    '/adventures/running',
    '/missing',
    ...(await load('data/locations.js')).map((l) => '/destinations/' + l.slug),
    ...(await load('data/expeditions.js'))
      .filter((e) => e.terrain)
      .map((e) => '/adventures/mountains/' + e.slug),
  ];
  for (const { code } of languages) {
    await i18n.changeLanguage(code);
    const used = new Set();
    const original = i18n.t.bind(i18n);
    i18n.t = (key, ...args) => {
      used.add(key);
      return original(key, ...args);
    };
    for (const path of paths) {
      const html = renderToStaticMarkup(
        el(MemoryRouter, { initialEntries: [path] }, el(App)),
      );
      assert(
        !/\[VERIFY|Invalid Date|NaN|undefined/.test(html),
        code +
          path +
          ' ' +
          html.match(
            /.{0,20}(?:\[VERIFY|Invalid Date|NaN|undefined).{0,50}/,
          )?.[0],
      );
      assert(html.includes('<h1'), path);
      assert.equal(html.split('class="language"').length, 2, path);
      assert(!html.includes('href="/work"'), path);
      assert(html.includes('YouTube'), path);
      assert(
        !html.includes('>GitHub</a>') && !html.includes('>Trailblazer</a>'),
        path,
      );
      assert(html.includes('dateTime="2026-12-15"'), path);
      if (path.includes('peak=mt-shasta') || path.endsWith('entry=58'))
        assert(html.includes('openEntry') && html.includes('viewSwitch'), path);
      if (path === '/adventures/mountains')
        assert(
          html.includes('trailRail') && html.includes('Root Glacier'),
          path,
        );
      assert(html.includes('lang="' + code + '"'), code);
    }
    i18n.t = original;
    const missing = [...used].filter(
      (k) => i18n.getResource(code, 'translation', k) === undefined,
    );
    assert.deepEqual(missing, []);
    console.log(code, paths.length, 'pages passed');
  }
} finally {
  await server.close();
}
