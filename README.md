# Cafe System Desktop Application

A premium Cafe Management System built with a NestJS backend, Vite + React frontend, and wrapped in an Electron desktop shell.

This repository is structured as a monorepo containing the Electron wrapper, backend API service, and frontend client application. It is configured to track pre-compiled build outputs (`dist` directories) to allow immediate startup upon cloning.

---

## Project Structure

```text
├── electron/
│   └── main.js                  # Electron main process entry point
├── frontend/
│   ├── src/                     # React/TypeScript frontend source code
│   └── dist/                    # Pre-compiled frontend build (Tracked in Git)
├── backend/
│   ├── src/                     # NestJS backend source code
│   └── dist/                    # Pre-compiled backend build (Tracked in Git)
├── package.json                 # Project configuration and Electron scripts
└── electron-builder.json        # Electron packager configuration
```

---

## Getting Started (Immediate Run)

Since the production-ready build files (`dist`) are tracked in this repository, you can launch the desktop application immediately:

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd cafe-system
   ```

2. **Install root dependencies:**
   ```bash
   npm install
   ```

3. **Install backend production dependencies:**
   ```bash
   cd backend
   ```
   Install only the production packages (to keep the package lightweight and functional):
   ```bash
   npm install --omit=dev
   cd ..
   ```

4. **Run the Electron Application:**
   ```bash
   npm run electron
   ```

---

## Development Mode

If you wish to modify the source code of the frontend or backend, follow these steps to run the hot-reloading development environment:

1. **Install dependencies in all directories:**
   - Root wrapper: `npm install`
   - Frontend: `cd frontend && npm install && cd ..`
   - Backend: `cd backend && npm install && cd ..`

2. **Launch the development workspace:**
   ```bash
   npm start
   ```
   This will concurrently run:
   - Vite frontend development server
   - NestJS backend in development/watch mode
   - Electron main shell pointing to the development environment

---

## Packaging the Application

To compile the application into a standalone Windows installer:

1. **Build the sub-projects:**
   ```bash
   npm run build
   ```
   *(This builds both the frontend React app and backend NestJS app into their respective `dist/` folders).*

2. **Generate executable package:**
   - **For packed folder distribution:**
     ```bash
     npm run package
     ```
   - **For a standalone Windows Installer (`.exe`):**
     ```bash
     npm run dis
     ```
   The generated installers and application files will be saved in the root `dist/` directory (which is ignored by Git).
