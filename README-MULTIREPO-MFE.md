# Angular Micro Frontend - Multi Repo Setup

## Repository Structure

```
github.com/your-org/
├── mfe-shell/           # Host application (separate repo)
├── mfe-auth/            # Auth remote (separate repo)
├── mfe-dashboard/       # Dashboard remote (separate repo)
└── mfe-shared-lib/      # Shared library (npm package)
```

---

## 1. Create Shell (Host) Repository

```bash
# Create shell repo
mkdir mfe-shell && cd mfe-shell
ng new shell --routing --style=scss --skip-git=false
cd shell

# Add Module Federation
ng add @angular-architects/module-federation --project shell --port 4200 --type host

# Initialize git
git init
git remote add origin https://github.com/your-org/mfe-shell.git
git add . && git commit -m "Initial commit"
git push -u origin main
```

---

## 2. Create Auth MFE Repository

```bash
# Create auth repo
mkdir mfe-auth && cd mfe-auth
ng new auth --routing --style=scss --skip-git=false
cd auth

# Add Module Federation
ng add @angular-architects/module-federation --project auth --port 4201 --type remote

# Initialize git
git init
git remote add origin https://github.com/your-org/mfe-auth.git
git add . && git commit -m "Initial commit"
git push -u origin main
```

---

## 3. Create Dashboard MFE Repository

```bash
# Create dashboard repo
mkdir mfe-dashboard && cd mfe-dashboard
ng new dashboard --routing --style=scss --skip-git=false
cd dashboard

# Add Module Federation
ng add @angular-architects/module-federation --project dashboard --port 4202 --type remote

# Initialize git
git init
git remote add origin https://github.com/your-org/mfe-dashboard.git
git add . && git commit -m "Initial commit"
git push -u origin main
```

---

## 4. Create Shared Library (NPM Package)

```bash
# Create shared lib repo
mkdir mfe-shared-lib && cd mfe-shared-lib
ng new shared-lib --create-application=false
cd shared-lib

# Generate library
ng generate library @your-org/shared

# Build library
ng build @your-org/shared

# Publish to npm (or private registry)
cd dist/your-org/shared
npm publish --access public
```

---

## Configuration

### Shell webpack.config.js
```javascript
const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  remotes: {
    "mfeAuth": "http://localhost:4201/remoteEntry.js",
    "mfeDashboard": "http://localhost:4202/remoteEntry.js",
  },
  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
  },
});
```

### Auth webpack.config.js
```javascript
const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  name: 'mfeAuth',
  exposes: {
    './Routes': './src/app/app.routes.ts',
  },
  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
  },
});
```

### Dashboard webpack.config.js
```javascript
const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  name: 'mfeDashboard',
  exposes: {
    './Routes': './src/app/app.routes.ts',
  },
  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
  },
});
```

---

## Run Development (Each Repo)

```bash
# Terminal 1 - Auth (run first)
cd mfe-auth/auth
ng serve --port 4201

# Terminal 2 - Dashboard (run second)
cd mfe-dashboard/dashboard
ng serve --port 4202

# Terminal 3 - Shell (run last)
cd mfe-shell/shell
ng serve --port 4200
```

---

## Install Shared Library

```bash
# In each repo, install shared lib
npm install @your-org/shared
```

---

## Build Production (Each Repo)

```bash
# Shell
cd mfe-shell/shell
ng build --configuration=production

# Auth
cd mfe-auth/auth
ng build --configuration=production

# Dashboard
cd mfe-dashboard/dashboard
ng build --configuration=production
```

---

## Environment Configs

### Shell - environment.ts
```typescript
export const environment = {
  production: false,
  authRemoteUrl: 'http://localhost:4201',
  dashboardRemoteUrl: 'http://localhost:4202',
};
```

### Shell - environment.prod.ts
```typescript
export const environment = {
  production: true,
  authRemoteUrl: 'https://auth.your-domain.com',
  dashboardRemoteUrl: 'https://dashboard.your-domain.com',
};
```

---

## Dynamic Remote Loading

### Shell app.routes.ts
```typescript
import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/module-federation';
import { environment } from '../environments/environment';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'auth',
    loadChildren: () => loadRemoteModule({
      type: 'module',
      remoteEntry: `${environment.authRemoteUrl}/remoteEntry.js`,
      exposedModule: './Routes'
    }).then(m => m.AUTH_ROUTES)
  },
  {
    path: 'dashboard',
    loadChildren: () => loadRemoteModule({
      type: 'module',
      remoteEntry: `${environment.dashboardRemoteUrl}/remoteEntry.js`,
      exposedModule: './Routes'
    }).then(m => m.DASHBOARD_ROUTES)
  },
];
```

---

## CI/CD Per Repo

### .github/workflows/ci.yml (each repo)
```yaml
name: CI/CD

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm

      - run: npm ci
      - run: ng lint
      - run: ng test --browsers=ChromeHeadless --watch=false
      - run: ng build --configuration=production

      - name: Deploy to CDN
        if: github.ref == 'refs/heads/main'
        run: |
          # Deploy dist folder to your CDN/hosting
          echo "Deploying..."
```

---

## Docker Per Repo

### Dockerfile (each repo)
```dockerfile
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build -- --configuration=production

FROM nginx:alpine
COPY --from=build /app/dist/<app-name> /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Build & Run
```bash
# Build each image
docker build -t mfe-shell ./mfe-shell/shell
docker build -t mfe-auth ./mfe-auth/auth
docker build -t mfe-dashboard ./mfe-dashboard/dashboard

# Run
docker run -d -p 4200:80 mfe-shell
docker run -d -p 4201:80 mfe-auth
docker run -d -p 4202:80 mfe-dashboard
```

---

## Version Management

```bash
# Use same Angular version across all repos
ng update @angular/cli@17 @angular/core@17

# Use same Module Federation version
npm install @angular-architects/module-federation@17
```

---

## Ports

| Repo          | Dev Port | Prod URL                        |
|---------------|----------|---------------------------------|
| Shell         | 4200     | https://app.your-domain.com     |
| Auth          | 4201     | https://auth.your-domain.com    |
| Dashboard     | 4202     | https://dashboard.your-domain.com|

---

## Git Clone All Repos

```bash
# Clone all repos
git clone https://github.com/your-org/mfe-shell.git
git clone https://github.com/your-org/mfe-auth.git
git clone https://github.com/your-org/mfe-dashboard.git
git clone https://github.com/your-org/mfe-shared-lib.git

# Install dependencies in each
cd mfe-shell/shell && npm install
cd mfe-auth/auth && npm install
cd mfe-dashboard/dashboard && npm install
```
