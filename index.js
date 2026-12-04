// PadCanyon - tiny text padding utilities
// Works in both CommonJS and ESM by checking module context.

'use strict';

/**
 * Pad a string on the right with spaces (or a custom fill) to reach width.
 * Truncates strings longer than width.
 */
function padRight(str, width, fill) {
  fill = fill || ' ';
  str = String(str);
  if (str.length >= width) return str.slice(0, width);
  return str + fill.repeat(width - str.length);
}

/**
 * Pad a string on the left to reach width. Truncates from the left.
 */
function padLeft(str, width, fill) {
  fill = fill || ' ';
  str = String(str);
  if (str.length >= width) return str.slice(str.length - width);
  return fill.repeat(width - str.length) + str;
}

/**
 * Center a string in a width. Extra space goes to the right.
 */
function padCenter(str, width, fill) {
  fill = fill || ' ';
  str = String(str);
  if (str.length >= width) return str.slice(0, width);
  var left = Math.floor((width - str.length) / 2);
  var right = width - str.length - left;
  return fill.repeat(left) + str + fill.repeat(right);
}

/**
 * Carve a 'canyon': center every line of a multiline block in the
 * given width, so the text walls stand on both sides.
 * Empty lines become full-width blank rows.
 */
function canyon(text, width) {
  var lines = String(text).split('\n');
  return lines.map(function (line) {
    return padCenter(line, width);
  }).join('\n');
}

/**
 * Wrap text to width, then canyon it. Splits on words, never mid-word.
 */
function canyonWrap(text, width) {
  var words = String(text).split(/\s+/).filter(Boolean);
  var lines = [];
  var current = '';
  words.forEach(function (word) {
    if (word.length > width) {
      if (current) {
        lines.push(current);
        current = '';
      }
      lines.push(word.slice(0, width));
      return;
    }
    var candidate = current ? current + ' ' + word : word;
    if (candidate.length > width) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  });
  if (current) lines.push(current);
  return canyon(lines.join('\n'), width);
}

var api = {
  padRight: padRight,
  padLeft: padLeft,
  padCenter: padCenter,
  canyon: canyon,
  canyonWrap: canyonWrap
};

/* istanbul ignore next */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = api;
} else if (typeof globalThis !== 'undefined') {
  globalThis.PadCanyon = api;
}
