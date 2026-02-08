# EI-9000 PLUS CE CAS

![EI-9000 PLUS CE CAS](screenshot.png)

A browser-based graphing calculator with CAS (Computer Algebra System), inspired by classic graphing calculators. Built with React, TypeScript, mathjs, and Algebrite.

## Quick start

```
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Keyboard shortcuts

| Key | Action |
|-----|--------|
| 0-9, +, -, *, /, ^, (, ) | Input |
| Enter | Evaluate / confirm Y= entry |
| Backspace | Delete character |
| Escape | Clear input (press twice to clear history) |
| Arrow Left/Right | Move cursor in input |
| Arrow Up/Down | Recall previous expressions (home screen) or navigate Y= slots |
| x | Insert variable x |
| a-z | Insert variable |

## Screens

- **Home** -- standard calculator with expression history
- **Y=** -- enter up to 10 functions (Y1 through Y0), supports function, parametric, and polar modes
- **Graph** -- plots all enabled Y= functions
- **Table** -- tabular view of function values
- **CAS** -- symbolic algebra (factor, expand, solve, differentiate, integrate)
- **Matrix** -- matrix editor and operations (det, inv, rref, multiply, transpose, eigenvalues)
- **Window** -- configure graph viewport (xMin, xMax, yMin, yMax, scale)

## Make targets

```
make install      # npm install
make dev          # start dev server
make build        # typecheck + production build
make test         # run unit tests
make test-watch   # run tests in watch mode
make lint         # eslint
make typecheck    # tsc --noEmit
make clean        # remove dist and build cache
make all          # typecheck + lint + test + build
```

## License

GPLv3. See [LICENSE](LICENSE).
