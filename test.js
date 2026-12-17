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

['padRight', 'padLeft', 'padCenter'].forEach(function (name) {
  test(name + ' returns empty output for non-positive widths', function () {
    [0, -1, -10].forEach(function (width) {
      ['', 'banana'].forEach(function (text) {
        assert.strictEqual(pc[name](text, width), '');
        assert.strictEqual(pc[name](text, width, 'xy'), '');
      });
    });
  });
});

test('canyon preserves rows at non-positive widths', function () {
  [0, -1, -10].forEach(function (width) {
    assert.strictEqual(pc.canyon('hello\r\n\rworld', width), '\n\n');
    assert.strictEqual(pc.canyon('', width), '');
  });
});

test('canyon normalizes line endings and pads empty rows', function () {
  assert.strictEqual(pc.canyon('a\r\n\rb\n', 3), ' a \n   \n b \n   ');
});

test('canyonWrap wraps words before centering', function () {
  assert.strictEqual(pc.canyonWrap('hello wide world', 9), '  hello  \n  wide   \n  world  ');
  assert.strictEqual(pc.canyonWrap('a b c', 3), 'a b\n c ');
});

test('canyonWrap handles whitespace and overlong words', function () {
  assert.strictEqual(pc.canyonWrap(' \t\n', 3), '   ');
  assert.strictEqual(pc.canyonWrap('a banana b', 3), ' a \nban\n b ');
});

process.exitCode = failures ? 1 : 0;
