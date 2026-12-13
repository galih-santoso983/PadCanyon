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

test('canyon centers CR-separated lines', function () {
  assert.strictEqual(pc.canyon('a\rbb', 4), ' a  \n bb ');
});

test('canyon normalizes mixed line endings without splitting CRLF twice', function () {
  assert.strictEqual(pc.canyon('a\r\nbb\rc\nd', 4), ' a  \n bb \n c  \n d  ');
});

test('canyon preserves empty and trailing CR-separated rows', function () {
  assert.strictEqual(pc.canyon('\ra\r\r', 3), '   \n a \n   \n   ');
});

test('canyon still handles LF and CRLF identically', function () {
  assert.strictEqual(pc.canyon('a\nbb', 4), ' a  \n bb ');
  assert.strictEqual(pc.canyon('a\r\nbb', 4), ' a  \n bb ');
});

test('canyonWrap wraps words before centering', function () {
  assert.strictEqual(pc.canyonWrap('hello wide world', 9), '  hello  \n  wide   \n  world  ');
});

process.exitCode = failures ? 1 : 0;
