# Date picker SCA demo

A one-page web app with a single date picker. It exists to show how a small app ends up with
far more dependencies than its developers chose: **direct** dependencies you add yourself, and
**transitive** dependencies that come along with them.

## The app

- `index.html` loads `src/main.js`.
- `src/main.js` renders one `react-datepicker` calendar and shows the date you pick.
- That's all of the code the team "wrote".

## What we chose (direct dependencies)

From `package.json`:

| Package | Why we added it | Kind |
| --- | --- | --- |
| `react` | UI library | Runtime, direct |
| `react-dom` | Renders React in the browser | Runtime, direct |
| `react-datepicker` | The date picker | Runtime, direct |
| `vite` | Dev server and build tool | Development only, direct |

## What we got (transitive dependencies)

Expected runtime tree (`npm run tree` prints the real one for your install):

```
datepicker-sca-demo            <- your app
├── react                      <- direct
├── react-dom                  <- direct
│   └── scheduler              <- transitive (level 2)
└── react-datepicker           <- direct
    ├── clsx                   <- transitive (level 2)
    ├── date-fns               <- transitive (level 2)
    └── @floating-ui/react     <- transitive (level 2)
        ├── tabbable           <- transitive (level 3)
        ├── @floating-ui/utils <- transitive (level 3)
        └── @floating-ui/react-dom      <- transitive (level 3)
            └── @floating-ui/dom        <- transitive (level 4)
                └── @floating-ui/core   <- transitive (level 5)
```

Three runtime packages were chosen. About ten more arrive automatically, up to five levels deep.
`vite` alone brings in many more, but only for development: they never ship to users.

## What to look for in FOSSA

After a scan, open the project and check:

1. **Dependencies tab**: filter by depth. The direct packages show as **Direct**; everything else
   shows as **Transitive**.
2. **Relationships / View Path** on a deep package such as `@floating-ui/core`: it shows the chain
   `react-datepicker > @floating-ui/react > @floating-ui/react-dom > @floating-ui/dom > @floating-ui/core`.
   Nobody on the team ever typed `@floating-ui/core`, but it is part of the app.
3. **Licenses tab**: these packages are expected to be permissive (mostly MIT), so a standard
   policy should raise few or no licensing issues. That makes this repo a clean baseline to compare
   against a messier app like OWASP Juice Shop.
4. **Dev vs. runtime**: notice how `vite`'s large tree shows up, and decide whether your policy should
   treat development-only dependencies differently.

## Run it locally

```bash
npm install
npm run dev     # opens the date picker at http://localhost:5173
npm run tree    # prints the runtime dependency tree
```

After the first `npm install`, commit the generated `package-lock.json`. The lockfile pins every
transitive version, so each FOSSA scan sees exactly what you ship.

## Scan it with FOSSA

**Locally:**

```bash
export FOSSA_API_KEY=<your key>
fossa list-targets   # shows the npm project FOSSA will analyze
fossa analyze
fossa test           # optional: check results against your policy
```

**In CI:** `.github/workflows/fossa.yml` runs the same scan on every pull request and on merges to
`main`. Add a repository secret named `FOSSA_API_KEY` first.

## Try this next

- Add a package with a different license and watch it appear in FOSSA's issues.
- Upgrade `react-datepicker` and compare the transitive tree before and after.
- Remove `react-datepicker` and see how many packages disappear with it.
