# Routine commands for this repo. Every tool they need is in the dev shell
# (nix develop, or direnv). Vercel builds the site with `npm run build`.

default:
    @just --list

# Install node_modules exactly as pinned in package-lock.json
setup:
    npm ci --no-audit --no-fund

# Development server with hot reload on http://localhost:3000
dev: setup
    npm run dev

# ESLint with the Next.js rules, warnings fail
lint:
    npm run lint

# Apply the formatters
fmt:
    npm run format
    alejandra -q flake.nix

# Formatting check for the sources and the flake
fmt-check:
    npm run format:check
    alejandra -q --check flake.nix

# Production build with type checking, written as static files to out/
build:
    npm run build

# Remove build output
clean:
    rm -rf .next out

# Known vulnerabilities in the locked dependencies
audit:
    npm audit

# Every gate a change has to pass before it is pushed
ci: setup lint fmt-check audit build
