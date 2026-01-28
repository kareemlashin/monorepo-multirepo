# Angular Micro Frontend with Nx Monorepo

## Setup New Project

```bash
# 1. Create Nx workspace
npx create-nx-workspace@latest ng-mfe --preset=apps
cd ng-mfe

# 2. Install Angular plugin
npm install -D @nx/angular

# 3. Create Shell (Host) app
npx nx g @nx/angular:app shell --style=scss --routing=true

# 4. Create Auth MFE (Remote)
npx nx g @nx/angular:app mfe-auth --style=scss --routing=true

# 5. Create Dashboard MFE (Remote)
npx nx g @nx/angular:app mfe-dashboard --style=scss --routing=true

# 6. Add Module Federation to Shell (Host)
npx nx g @nx/angular:setup-mf shell --mfType=host --routing=true

# 7. Add Module Federation to Auth (Remote)
npx nx g @nx/angular:setup-mf mfe-auth --mfType=remote --host=shell --routing=true

# 8. Add Module Federation to Dashboard (Remote)
npx nx g @nx/angular:setup-mf mfe-dashboard --mfType=remote --host=shell --routing=true

# 9. Create Shared Library
npx nx g @nx/angular:lib shared --buildable
```

## Run Development

```bash
# Run all apps together
npx nx serve shell --devRemotes=mfe-auth,mfe-dashboard

# Run individually
npx nx serve shell
npx nx serve mfe-auth
npx nx serve mfe-dashboard

# Run in parallel
npx nx run-many -t serve -p shell mfe-auth mfe-dashboard
```

## Build Production

```bash
# Build all
npx nx run-many -t build --all

# Build specific
npx nx build shell --configuration=production
npx nx build mfe-auth --configuration=production
npx nx build mfe-dashboard --configuration=production

# Build affected only
npx nx affected -t build
```

## Generate Components

```bash
# Component in shell
npx nx g @nx/angular:component home --project=shell

# Component in mfe-auth
npx nx g @nx/angular:component login --project=mfe-auth

# Component in mfe-dashboard
npx nx g @nx/angular:component analytics --project=mfe-dashboard

# Service
npx nx g @nx/angular:service auth --project=shared
```

## Testing

```bash
# Test all
npx nx run-many -t test --all

# Test specific
npx nx test shell

# Test affected
npx nx affected -t test

# E2E
npx nx e2e shell-e2e
```

## Linting

```bash
# Lint all
npx nx run-many -t lint --all

# Lint specific
npx nx lint shell --fix

# Lint affected
npx nx affected -t lint
```

## Dependency Graph

```bash
npx nx graph
npx nx affected:graph
```

## Clean

```bash
npx nx reset
rm -rf node_modules && npm install
```

## Useful Commands

```bash
# List projects
npx nx show projects

# Update Nx
npx nx migrate latest
npx nx migrate --run-migrations
```

## Ports

| App           | Port |
|---------------|------|
| Shell         | 4200 |
| MFE Auth      | 4201 |
| MFE Dashboard | 4202 |
