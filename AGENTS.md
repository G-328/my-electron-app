# AGENTS.md

This file contains guidelines for agentic coding agents working on this Electron application.

## 交互指南

使用中文回答内容

## Project Overview

This is a cross-platform Electron desktop application with:
- Main process (Node.js environment)
- Renderer process (web frontend with HTML/CSS/JavaScript)
- IPC communication between processes
- Build system using Electron Forge

## Development Commands

### Environment Setup
```bash
npm install          # Install dependencies
```

### Running the Application
```bash
npm start            # Default start (development mode with DevTools)
npm run dev          # Development mode with DevTools enabled
npm run prod         # Production mode with DevTools disabled
```

### Building and Packaging
```bash
npm run package      # Package the application
npm run make         # Create distributables for current platform
npm run publish      # Publish to GitHub releases
```

### Testing
```bash
npm test             # Run tests (currently no tests configured)
```

## Code Architecture

### File Structure
- `main.js` - Main Electron process (window creation, IPC handlers)
- `preload.js` - Preload script for secure IPC communication
- `renderer.js` - Frontend JavaScript (DOM manipulation, user interactions)
- `index.html` - Main UI HTML
- `forge.config.js` - Electron Forge build configuration

### Process Communication
- Use `contextBridge.exposeInMainWorld()` in preload.js for secure APIs
- Main process uses `ipcMain.handle()` for async operations and `ipcMain.on()` for events
- Renderer process uses `window.electronAPI` for all main process communication

## Code Style Guidelines

### Import Statements
- Use CommonJS `require()` syntax (consistent with existing codebase)
- Group imports: Node.js built-ins first, then Electron modules, then local modules
```javascript
const { app, BrowserWindow } = require("electron/main");
const path = require("node:path");
```

### Variable Naming
- Use camelCase for variables and functions
- Use PascalCase for classes and constructors
- Use UPPER_SNAKE_CASE for constants
- Be descriptive: `handleFileOpen` instead of `handleFO`

### Function Structure
- Keep functions focused on single responsibility
- Use async/await for asynchronous operations
- Handle errors appropriately with try/catch or promise rejection handling

### Error Handling
- Always handle potential errors in file operations and IPC calls
- Return meaningful error messages
- Use console.error for debugging in development
- Graceful degradation for non-critical features

### IPC Communication Patterns
- Use `ipcMain.handle()` for operations that return data (file dialogs, system calls)
- Use `ipcMain.on()` for events that don't need responses (menu actions, notifications)
- Prefix IPC channel names with descriptive categories: `dialog:openFile`, `set-title`

### Security Considerations
- Never expose Node.js APIs directly to renderer
- Use `contextBridge` instead of `nodeIntegration: true`
- Validate all user inputs in main process before execution
- Enable CSP headers in HTML

## Development Environment

### DevTools
- DevTools automatically enabled in development mode (`npm run dev`)
- Disabled in production mode (`npm run prod`)
- Controlled by `process.env.NODE_ENV` in main.js

### File Organization
- Keep main process code in `main.js` or modularize into separate files under `src/main/`
- Renderer code should be in `renderer.js` or modularize under `src/renderer/`
- Shared utilities can go in `src/utils/`

### Build Configuration
- Application uses Electron Forge with multiple platform targets
- Security fuses configured for production builds
- Asar packaging enabled for distribution

## Common Patterns

### Window Creation
```javascript
const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });
  win.loadFile("index.html");
};
```

### IPC Handler Setup
```javascript
const handleOperation = async () => {
  // Implementation
  return result;
};
ipcMain.handle("channel-name", handleOperation);
```

### Menu Setup
- Use `Menu.buildFromTemplate()` for application menu
- Include app name in first menu item
- Use descriptive labels for menu items

## Best Practices

- Always clean up event listeners and resources in `beforeunload` or window close events
- Use relative paths with `path.join(__dirname, ...)` for file operations
- Test on multiple platforms when making platform-specific changes
- Keep the preload script minimal and focused on secure API exposure
- Use Electron's built-in security features (CSP, context isolation)