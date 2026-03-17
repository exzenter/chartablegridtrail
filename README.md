# Trail Grid Block

An interactive CSS trail grid built as a WordPress Gutenberg block. Cells light up with colorful hover animations as your pointer moves across the grid, creating a satisfying trail effect.

Originally a [CodePen demo](https://codepen.io/jh3y/pen/wBMXOVz) by [Jhey](https://twitter.com/jh3yy), now packaged as a drop-in WordPress block plugin using the Interactivity API.

## Features

- Configurable grid dimensions (columns and rows)
- Single character or cycling text mode
- Adjustable font size, transition speed, saturation, and lightness
- Light, dark, or system color theme
- Optional overlay heading with inline editing
- Touch device support with pointer tracking
- IntersectionObserver for offscreen performance savings

## Getting Started

```bash
cd trail-grid-block
npm install
npm run build
```

Activate the plugin in WordPress and add the "Trail Grid" block from the block inserter.

## Development

```bash
npm run start
```

This starts the wp-scripts dev watcher with hot reload for block development.

## Project Structure

```
trail-grid-block/
├── src/trail-grid/
│   ├── block.json      # Block metadata and attributes
│   ├── edit.jsx         # Editor component with InspectorControls
│   ├── save.jsx         # Save markup with Interactivity API directives
│   ├── view.js          # Frontend interactivity (hover trail + observer)
│   ├── index.js         # Block registration
│   ├── editor.scss      # Editor-only styles
│   └── style.scss       # Front + editor shared styles
├── trail-grid-block.php # Plugin entry point
├── package.json
└── webpack.config.js
```

## License

GPL-2.0-or-later
