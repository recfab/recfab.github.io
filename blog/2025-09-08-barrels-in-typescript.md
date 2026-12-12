---
created: 2025-09-08T17:00:18-07:00
extracted_from: "[[EREG-57]]"
day: "[[2025-09-08]]"
tags:
  - TIL
  - Typescript
title: Barrels and Barrel Imports in Typescript
---
Prompted by seeing the term "barrel imports" in the MUI docs where they suggest avoiding them because they slow down rebuilds during development. (Tree shaking means they have no impact on prod builds.)

Based on a google search for "barrel imports", they are considered an anti-pattern, so it's not solely a MUI problem.

<!-- truncate -->

A barrel is a Typescript package that just imports a bunch of other packages and re-exports them, usually in order to provide a nicer interface.

Based on MUI, and some cursory googling, the usual pattern is to have an `index.{js,ts}` file that re-exports from the subpackages, as this example from the docs illustrate.

```ts
// 🐌 Slower in dev
import { Delete } from '@mui/icons-material';

// 🚀 Faster in dev
import Delete from '@mui/icons-material/Delete';
```

Note that named imports in general are not the problem. It's when the file you are importing from is a barrel that causes the issue due to the indirection involved and how packages are loaded.

## References

- [Minimizing bundle size - Material UI](https://mui.com/material-ui/guides/minimizing-bundle-size/) - this page is linked from basically every component page in the docs
- [Please Stop Using Barrel Files \| TkDodo's blog](https://tkdodo.eu/blog/please-stop-using-barrel-files)
	- this was the first result on Google for "barrel imports"
	- despite the name, at the very end the article suggests that they can make sense when publishing a library, but to avoid them for app code.
