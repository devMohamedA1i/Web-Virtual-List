# web-virtual-list

Framework-agnostic variable-height virtual scroll range calculator with sticky-header support.
Written in TypeScript for browser-first web applications and edge runtimes, it runs locally and its test suite is fully testable offline.

## Problem

Variable row heights break naive `scrollTop / rowHeight` math. This list maintains prefix sums so ranges stay correct after measuring real rows, even for 100k items.

## Quickstart

1. Install:

```bash
npm install
```

2. Compute a range:

```ts
import { VariableHeightList } from 'web-virtual-list';

const list = new VariableHeightList(100000, 40);
const range = list.range(scrollTop, viewportHeight);
list.measure(index, measuredHeight);
```

3. Run checks:

```bash
npm run lint && npm test && npm run build
```

## Architecture

Measured heights rebuild prefix sums; `indexAtOffset` binary-searches them. Ranges include overscan and report `offsetTop`/`totalHeight` for spacer rendering.

## Usage

```ts
const slice = items.slice(range.startIndex, range.endIndex);
```

Exports are `VariableHeightList` and `computeRange`.

## License

Apache-2.0. See [LICENSE](LICENSE).
