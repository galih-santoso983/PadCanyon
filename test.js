'use strict';

var assert = require('assert');
var pc = require('./index.js');

var failures = 0;

function test(name, fn) {
  try {
    fn();
    console.log('ok - ' + name);
  } catch (e) {
    failures++;
    console.log('FAIL - ' + name + ': ' + e.message);
  }
}

test('padRight fills to width', function () {
  assert.strictEqual(pc.padRight('hi', 5), 'hi   ');
});

test('padRight truncates long strings', function () {
  assert.strictEqual(pc.padRight('banana', 4), 'bana');
});

test('padLeft fills to width', function () {
  assert.strictEqual(pc.padLeft('hi', 5), '   hi');
});

test('padLeft truncates from the left', function () {
  assert.strictEqual(pc.padLeft('banana', 4), 'anna');
});

test('padCenter puts extra space on the right', function () {
  assert.strictEqual(pc.padCenter('hi', 5), ' hi  ');
});

test('padCenter with even slack is symmetric', function () {
  assert.strictEqual(pc.padCenter('hi', 6), '  hi  ');
});

test('custom fill character works', function () {
  assert.strictEqual(pc.padCenter('ab', 6, '-'), '--ab--');
});

test('padRight trims a multi-character fill to width', function () {
  assert.strictEqual(pc.padRight('hi', 7, 'ab'), 'hiababa');
});

test('padLeft trims a multi-character fill to width', function () {
  assert.strictEqual(pc.padLeft('hi', 7, 'ab'), 'ababahi');
});

test('padCenter trims each side and keeps extra padding on the right', function () {
  assert.strictEqual(pc.padCenter('ab', 7, 'xy'), 'xyabxyx');
  assert.strictEqual(pc.padCenter('ab', 6, 'xyz'), 'xyabxy');
});

test('fill patterns longer than the available padding are clipped', function () {
  assert.strictEqual(pc.padRight('hi', 3, 'abcd'), 'hia');
  assert.strictEqual(pc.padLeft('hi', 3, 'abcd'), 'ahi');
  assert.strictEqual(pc.padCenter('hi', 3, 'abcd'), 'hia');
});

test('multi-character fills do not affect truncation or exact fits', function () {
  assert.strictEqual(pc.padRight('banana', 4, 'xy'), 'bana');
  assert.strictEqual(pc.padLeft('banana', 4, 'xy'), 'anna');
  assert.strictEqual(pc.padCenter('banana', 4, 'xy'), 'bana');
  ['padRight', 'padLeft', 'padCenter'].forEach(function (name) {
    assert.strictEqual(pc[name]('hi', 2, 'xy'), 'hi');
  });
});

test('canyon centers every line', function () {
  assert.strictEqual(pc.canyon('ab\ncd', 6), '  ab  \n  cd  ');
});

test('canyonWrap breaks on word boundaries', function () {
  var out = pc.canyonWrap('one two three', 7);
  var lines = out.split('\n');
  assert.strictEqual(lines.length, 3);
  assert.strictEqual(lines[0], '  one  ');
  assert.strictEqual(lines[1], '  two  ');
  assert.strictEqual(lines[2], ' three ');
});

test('canyonWrap hard-splits oversized words', function () {
  var out = pc.canyonWrap('abcdefgh', 3);
  assert.strictEqual(out.split('\n')[0], 'abc');
});

if (failures > 0) {
  process.exit(1);
}
console.log('all tests passed');
