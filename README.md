
# Personal Portfolio Site

A modern portfolio built with React, Vite, and Material UI, deployed to GitHub Pages.

## Getting Started

### Prerequisites
- Node.js 16+ and npm (or yarn/pnpm)

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will run at `http://localhost:5173`

### Build

```bash
npm run build
```

Creates an optimized production build in the `dist` folder.

### Deploy to GitHub Pages

```bash
npm run deploy
```

This builds the app and automatically deploys to the `gh-pages` branch.

## Project Structure

```
src/
├── main.jsx           # Entry point
├── App.jsx            # Main app component
├── index.css          # Global styles
├── contexts/          # React Context API
│   └── AppContext.jsx
└── pages/             # Page components
    └── Home.jsx
```

## Stack

- **React 18** - UI library
- **Vite** - Build tool
- **React Router** - Navigation
- **Material UI** - Component library
- **React Context API** - State management

## Deployment

The site is automatically deployed to GitHub Pages using the `gh-pages` branch. The base path is configured in `vite.config.js` for the repository name.  