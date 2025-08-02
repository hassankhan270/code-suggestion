# Node.js TypeScript Project

A Node.js project template with TypeScript setup.

## Prerequisites

- Node.js (v16 or higher)
- npm (v7 or higher)

## Setup

1. Install dependencies:
```bash
npm install
```

2. Development:
```bash
npm run dev
```

3. Build:
```bash
npm run build
```

4. Start production build:
```bash
npm start
```

## Available Scripts

- `npm run dev` - Start development server with hot-reload
- `npm run build` - Build the project for production
- `npm start` - Run the production build
- `npm run lint` - Run ESLint
- `npm test` - Run tests
- `npm run clean` - Clean the build directory

## Project Structure

```
.
├── src/            # Source files
├── dist/           # Compiled files (generated)
├── package.json    # Project configuration
├── tsconfig.json   # TypeScript configuration
└── .eslintrc.json # ESLint configuration
```

## Features

- TypeScript support
- ESLint for code linting
- Jest for testing
- Source map support
- Hot reload in development
- Production build optimization 