# Angular Micro Frontend - Commands

## Setup New Project

```bash
# 1. Install Angular CLI
npm install -g @angular/cli

# 2. Create workspace
ng new ng-mfe-project --create-application=false
cd ng-mfe-project

# 3. Create Shell (Host)
ng generate application shell --routing --style=scss
ng add @angular-architects/module-federation --project shell --port 4200 --type host

# 4. Create Auth MFE
ng generate application mfe-auth --routing --style=scss
ng add @angular-architects/module-federation --project mfe-auth --port 4201 --type remote

# 5. Create Dashboard MFE
ng generate application mfe-dashboard --routing --style=scss
ng add @angular-architects/module-federation --project mfe-dashboard --port 4202 --type remote

# 6. Create Shared Library
ng generate library shared-lib

# 7. Install concurrently for single command run
npm install -D concurrently
```

## Run Development

```bash
# Run all apps (single command)
npm start

# Or run individually (3 terminals)
ng serve mfe-auth --port 4201
ng serve mfe-dashboard --port 4202
ng serve shell --port 4200
```

## Build Production

```bash
# Build all
npm run build:all

# Or individually
ng build mfe-auth --configuration=production
ng build mfe-dashboard --configuration=production
ng build shell --configuration=production
```

## Generate Components

```bash
# Component in shell
ng generate component features/home --project shell

# Component in mfe-auth
ng generate component login --project mfe-auth

# Component in mfe-dashboard
ng generate component analytics --project mfe-dashboard

# Service
ng generate service services/auth --project mfe-auth
```

## Testing

```bash
# Test all
ng test shell
ng test mfe-auth
ng test mfe-dashboard

# With coverage
ng test shell --code-coverage

# Headless (CI)
ng test shell --browsers=ChromeHeadless --watch=false
```

## Linting

```bash
# Lint all
ng lint

# Lint specific
ng lint shell --fix
```

## Update

```bash
ng update @angular/cli @angular/core
ng update @angular-architects/module-federation
```

## Clean

```bash
# Clear cache
ng cache clean

# Full clean
rm -rf node_modules dist package-lock.json && npm install
```

## Docker

```bash
# Build images
docker build -t mfe-shell ./dist/shell
docker build -t mfe-auth ./dist/mfe-auth
docker build -t mfe-dashboard ./dist/mfe-dashboard

# Run
docker-compose up -d

# Stop
docker-compose down
```

## Ports

| App       | Port |
| --------- | ---- |
| Shell     | 4200 |
| Auth      | 4201 |
| Dashboard | 4202 |
