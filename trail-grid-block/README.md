# Trail Grid Block

A modern WordPress Gutenberg block that renders an interactive CSS trail grid with hover animations. Built with Block API v3 and the WordPress Interactivity API.

## Features

- Interactive grid of characters that animate on hover (rotate, brighten, colorize)
- Touch device support via pointer tracking
- All settings exposed as Block Inspector Controls:
  - **Grid Settings**: Columns (5–30), Rows (5–30), Grid Character, Font Size
  - **Appearance**: Color Theme (system/light/dark), Color Saturation, Color Lightness, Background Grid toggle
  - **Animation**: Transition Duration
  - **Heading**: Show/hide heading, editable via RichText
- Uses `@wordpress/interactivity` store for zero-JS-framework frontend
- Supports WordPress color, spacing, and dimension block supports
- View Transition API for theme switching (native browser)

## Requirements

- WordPress 6.6+
- PHP 8.1+
- Node.js 20+ (for development)

## Development

```bash
npm install
npm run build    # production build
npm run start    # development watch mode
```

## Installation

1. Run `npm run build`
2. Copy the `trail-grid-block` folder to `wp-content/plugins/`
3. Activate the plugin in WordPress admin
4. Add the "Trail Grid" block from the block inserter

## Block Settings

| Setting             | Type    | Default | Range             |
| ------------------- | ------- | ------- | ----------------- |
| Columns             | integer | 20      | 5–30              |
| Rows                | integer | 10      | 5–30              |
| Grid Character      | string  | `+`     | 1–2 chars         |
| Font Size           | integer | 32px    | 12–64px           |
| Color Theme         | select  | system  | system/light/dark |
| Color Saturation    | integer | 80%     | 0–100%            |
| Color Lightness     | integer | 50%     | 20–80%            |
| Transition Duration | float   | 0.8s    | 0.1–2s            |
| Show Background     | boolean | true    | —                 |
| Show Heading        | boolean | true    | —                 |
| Heading Text        | string  | "hey."  | —                 |
