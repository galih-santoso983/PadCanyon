// PadCanyon - tiny text padding utilities

'use strict';

/**
 * Pad a string on the right with spaces (or a custom fill) to reach width.
 * Truncates strings longer than width. Non-positive widths return ''.
 */
function padRight(str, width, fill) {
  if (width <= 0) return '';
  fill = fill || ' ';
  str = String(str);
  if (str.length >= width) return str.slice(0, width);
  var needed = width - str.length;
  return str + fill.repeat(needed).slice(0, needed);
}

/**
 * Pad a string on the left to reach width. Truncates from the left.
 * Non-positive widths return ''.
 */
function padLeft(str, width, fill) {
  if (width <= 0) return '';
  fill = fill || ' ';
  str = String(str);
  if (str.length >= width) return str.slice(str.length - width);
  var needed = width - str.length;
  return fill.repeat(needed).slice(0, needed) + str;
}

/**
 * Center a string in a width. Extra space goes to the right.
 * Non-positive widths return ''.
 */
function padCenter(str, width, fill) {
  if (width <= 0) return '';
  fill = fill || ' ';
  str = String(str);
  if (str.length >= width) return str.slice(0, width);
  var left = Math.floor((width - str.length) / 2);
  var right = width - str.length - left;
  return fill.repeat(left).slice(0, left) + str +
    fill.repeat(right).slice(0, right);
}

/**
 * Carve a 'canyon': center every line of a multiline block in the
 * given width, so the text walls stand on both sides.
 * Accepts LF, CRLF, or CR line endings and returns LF-separated rows.
 * Empty lines become full-width blank rows.
 */
function canyon(text, width) {
  var lines = String(text).split(/\r\n|[\r\n]/);
  return lines.map(function (line) {
    return padCenter(line, width);
  }).join('\n');
}

/**
 * Wrap text to width, then canyon it. Splits on words, never mid-word.
 * Words longer than width occupy their own row and are truncated by canyon.
 */
function canyonWrap(text, width) {
  var words = String(text).split(/\s+/).filter(Boolean);
  var lines = [];
  var current = '';
  words.forEach(function (word) {
    if (word.length > width) {
      if (current) lines.push(current);
      lines.push(word);
      current = '';
    } else if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= width) {
      current += ' ' + word;
    } else {
      lines.push(current);
      current = word;
    }
  });
  if (current) lines.push(current);
  return canyon(lines.join('\n'), width);
}

module.exports = {
  padRight: padRight,
  padLeft: padLeft,
  padCenter: padCenter,
  canyon: canyon,
  canyonWrap: canyonWrap
};
