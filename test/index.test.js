const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const { hello } = require('../index');

test('hello returns project greeting', () => {
  assert.equal(hello(), 'Hello from lu_test');
});

test('default html page exists', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

  assert.match(html, /<!DOCTYPE html>/i);
  assert.match(html, /<title>lu_test<\/title>/);
  assert.match(html, /这是一个默认页面。/);
});
