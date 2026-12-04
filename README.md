# PadCanyon

Tiny string padding utilities. Zero dependencies.

- `padRight(str, width, fill)` - pad/truncate on the right
- `padLeft(str, width, fill)` - pad/truncate on the left
- `padCenter(str, width, fill)` - center in width
- `canyon(text, width)` - center every line of a block
- `canyonWrap(text, width)` - word-wrap then canyon

## Usage

```js
const { canyonWrap } = require('./index.js');
console.log(canyonWrap('hello wide world', 9));
```

## Test

```
node test.js
```

MIT
