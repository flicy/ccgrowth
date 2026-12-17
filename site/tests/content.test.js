import test from 'node:test';
import assert from 'node:assert/strict';
import {chapters, projects, biography, ui} from '../src/content.js';
import {home, featured} from '../src/home-content.js';

const FORBIDDEN_RE = /自由职业|离职|freelanc|获客流水线|AI native builder/i;

test('home content is bilingual, structured around one mainline, and featured ids resolve', () => {
  assert.deepEqual(Object.keys(home).sort(), ['en', 'zh']);
  for (const lang of ['zh', 'en']) {
    for (const k of ['hero', 'facts', 'services', 'products', 'skills', 'speaking', 'life', 'contact']) {
      assert.ok(home[lang][k], `${lang}.${k}`);
    }
    assert.equal(home[lang].services.stages.length, 3, `${lang}.services.stages`);
    assert.ok(!FORBIDDEN_RE.test(JSON.stringify(home[lang])), `forbidden term in home.${lang}`);
  }
  const allFeatured = [...featured.buildGallery, ...featured.buildMore, ...featured.tools];
  for (const id of allFeatured) {
    assert.ok(projects.some(p => p.id === id), `missing featured project: ${id}`);
  }
});

test('each chapter has valid portfolio references in both languages', () => {
  assert.equal(new Set(chapters.map(c => c.id)).size, chapters.length);
  for (const c of chapters) {
    for (const lang of ['zh', 'en']) {
      for (const key of ['label', 'title', 'body']) assert.ok(c[key][lang]?.trim());
    }
    for (const id of c.projects) assert.ok(projects.some(p => p.id === id), id);
  }
});

test('projects retain explicit stages, avoid forbidden terms, and use only HTTPS outbound links', () => {
  for (const p of projects) {
    for (const lang of ['zh', 'en']) {
      assert.ok(p.status[lang]);
      assert.ok(p.role[lang]);
    }
    if (p.url) assert.equal(new URL(p.url).protocol, 'https:');
    for (const link of p.links || []) {
      assert.equal(new URL(link.url).protocol, 'https:');
    }
    assert.ok(!FORBIDDEN_RE.test(JSON.stringify(p)), `forbidden term in project ${p.id}`);
  }
  assert.ok(biography.zh && biography.en);
  assert.ok(!FORBIDDEN_RE.test(JSON.stringify(biography)));
  assert.deepEqual(Object.keys(ui.zh).sort(), Object.keys(ui.en).sort());
});
