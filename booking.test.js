const test = require('node:test');
const assert = require('node:assert');
const { canBook } = require('./rules.js');
const { SETTINGS } = require('./settings.js');

test('six tickets are allowed', () => {
  assert.strictEqual(canBook(6, SETTINGS.maxTickets), true);
});

test('seven tickets are refused', () => {
  assert.strictEqual(canBook(7, SETTINGS.maxTickets), false);
});
