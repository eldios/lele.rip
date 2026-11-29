# lele.rip

Source of [lele.rip](https://lele.rip), the homepage of Emanuele "Lele" Calo.
It is a Next.js site exported as static files: a profile with the CV and
contact links, readable without typing, and a small terminal underneath for
those who want to type.

## Development

The dev shell in `flake.nix` provides Node.js, just and alejandra.
Enter it with `nix develop`, or let direnv load it through `.envrc`.

```sh
just setup   # install node_modules from package-lock.json
just dev     # dev server on http://localhost:3000
just ci      # lint, format check, dependency audit and the static build
```

`just` alone lists every recipe.

## Content

- `src/pages/index.tsx`: the profile, roles and links.
- `config.json`: contact handles, the CV path and the stack list.
- `src/utils/bin/commands.ts`: the terminal commands.
- `public/`: the CV files and static assets, served as they are.

## Deploy

The build writes plain static files to `out/`, so any static host can serve
them. Vercel runs `npm run build` on the Node.js major set in `engines.node`
in `package.json`.

## Credit

Started from [LiveTerm](https://github.com/Cveinnt/LiveTerm) by Vincent Wu,
released under the MIT license (see `LICENSE`).
