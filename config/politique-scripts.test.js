import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { it, expect } from 'vitest';

it("autorise uniquement le script de démarrage embarqué et les scripts du site", () => {
  const lire = nom => readFileSync(new URL('../' + nom, import.meta.url), 'utf8');
  // Le navigateur normalise les retours à la ligne avant de vérifier l'empreinte.
  const html = lire('index.html').replaceAll('\r\n', '\n');
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  expect(scripts).toHaveLength(1);
  const empreinte = createHash('sha256').update(scripts[0][1]).digest('base64');
  const politiques = JSON.parse(lire('vercel.json')).headers.flatMap(regle =>
    regle.headers.filter(h => h.key === 'Content-Security-Policy')
  );
  expect(politiques.length).toBeGreaterThan(0);
  for (const { value } of politiques) {
    const directives = value.split(';').map(s => s.trim());
    expect(directives).toContain(`script-src 'self' 'sha256-${empreinte}'`);
    for (const restriction of ['script-src-attr', 'object-src', 'base-uri']) {
      expect(directives).toContain(restriction + " 'none'");
    }
  }
});
