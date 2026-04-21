# Nuxt Content SQL chunking repro

## Reproduction

Run `npm run build` and see

```
[unhandledRejection] near "index": syntax error
```

## Problem

Inside `generateCollectionInsert` we have

```js
if (typeof biggestColumn === "string") {
let sliceIndex = getSliceIndex(biggestColumn, SLICE_SIZE) // 70000
values[bigColumnIndex] = `${biggestColumn.slice(0, sliceIndex)}'`
```

If data is long enough (> 100,000) the splitter kicks in, but if no individual column is long enough (> 70,000 chars), the splitter still appends a stray `'` to the biggest column, which corrupts the SQL.

The conditions for this bug are pretty fine so it's quite well masked, and it only happens at compile time so probably not being caught by any tests.

## Proposed fix

Bail out early when there's nothing to actually chunk:

```js
let sliceIndex = getSliceIndex(biggestColumn, SLICE_SIZE)
if (sliceIndex >= biggestColumn.length) {
return { queries: [sql], hash: valuesHash }
}
values[bigColumnIndex] = `${biggestColumn.slice(0, sliceIndex)}'`
```

## This branch

`fix/chunking-bailout` applies the fix as `patches/@nuxt+content+3.11.2.patch`,
via `patch-package` in the `postinstall` script. `npm install` applies it
automatically.

```bash
git checkout main                  # bug present
git checkout fix/chunking-bailout  # patched, same content renders fine
```
