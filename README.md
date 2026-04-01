# Markdown Viewer

A client-side web tool for viewing and previewing Markdown documents with live rendering.

**100% Client-side - No data sent to server!**

## Features

- ✅ Live Preview - Real-time Markdown rendering
- ✅ Syntax Highlighting - Beautiful code blocks
- ✅ Dark Mode UI - Easy on the eyes
- ✅ Export to HTML - Download rendered HTML
- ✅ Copy to Clipboard - Quick copy functionality
- ✅ Drag & Drop Support - Load .md files easily
- ✅ Sample Markdown - Get started quickly
- ✅ Responsive Design - Works on all devices

## Views

| View | Description |
|------|-------------|
| Preview | Rendered Markdown with full formatting |
| HTML | Generated HTML code |
| Raw | Original Markdown source |

## Usage

### Option 1: Open directly in browser

Simply open `public/index.html` in your web browser.

### Option 2: Use a local server

```bash
# Using Python
cd public && python -m http.server 8000

# Using Node.js
npx serve public

# Using PHP
php -S localhost:8000 -t public
```

Then open `http://localhost:8000` in your browser.

## How to Use

1. **Input Markdown**: Paste Markdown text or drag & drop a `.md` file
2. **Live Preview**: See your Markdown rendered in real-time
3. **Switch tabs** to view different formats:
   - **Preview**: See formatted output with headings, lists, code blocks, etc.
   - **HTML**: View the generated HTML code
   - **Raw**: See the original Markdown source

## Supported Markdown Features

- Headings (H1-H6)
- Bold and Italic text
- Links and Images
- Code blocks and inline code
- Blockquotes
- Ordered and Unordered lists
- Tables
- Horizontal rules
- And more!

## Project Structure

```
markdown-viewer/
├── public/
│   ├── index.html      # Main HTML file
│   ├── favicon.svg     # Favicon
│   ├── 404.html        # 404 page
│   ├── css/
│   │   └── style.css   # Styles
│   └── js/
│       └── app.js      # Main JavaScript logic
└── README.md           # Documentation
```

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

MIT License

## Contributing

Contributions are welcome! Feel free to submit a Pull Request.

## Demo

[https://herusdianto.github.io/markdown-viewer/](https://herusdianto.github.io/markdown-viewer/)
