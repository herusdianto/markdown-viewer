/**
 * Markdown Viewer
 * View and Preview Markdown with Live Rendering
 */

class MarkdownViewer {
    constructor() {
        this.markdownData = '';
        this.init();
    }

    init() {
        this.restoreLastInput(); // Restore from localStorage if available
        this.bindThemeToggle();
        this.bindTabEvents();
        this.bindInputEvents();
        this.bindActionButtons();
        this.bindCopyButtons();
        this.bindDownloadButtons();
        this.setCurrentYear();
    }

    // Set current year in footer
    setCurrentYear() {
        document.getElementById('currentYear').textContent = new Date().getFullYear();
    }

    // Restore last input from localStorage
    restoreLastInput() {
        const lastInput = localStorage.getItem('markdownInput');
        if (lastInput) {
            document.getElementById('markdown-input').value = lastInput;
            this.renderMarkdown();
        }
    }

    // ==================== Theme Toggle ====================
    bindThemeToggle() {
        const themeSwitch = document.getElementById('theme-switch');

        // Check for saved theme preference
        const savedTheme = localStorage.getItem('theme') === null ? 'dark' : localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-mode');
        }

        this.updateThemeIcon();

        themeSwitch.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
            this.updateThemeIcon();
        });
    }

    updateThemeIcon() {
        const themeIcon = document.getElementById('theme-icon');
        const isDark = document.body.classList.contains('dark-mode');

        if (isDark) {
            themeIcon.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 3V4M12 20V21M4 12H3M6.31412 6.31412L5.5 5.5M17.6859 6.31412L18.5 5.5M6.31412 17.69L5.5 18.5M17.6859 17.69L18.5 18.5M21 12H20M16 12C16 14.2091 14.2091 16 12 16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8C14.2091 8 16 9.79086 16 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>`;
        } else {
            themeIcon.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`;
        }
    }

    // ==================== Tab Navigation ====================
    bindTabEvents() {
        const tabBtns = document.querySelectorAll('.tab-btn');
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const tabId = btn.dataset.tab;

                // Update buttons
                tabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Update content
                document.querySelectorAll('.tab-content').forEach(content => {
                    content.classList.remove('active');
                });
                document.getElementById(tabId).classList.add('active');
            });
        });
    }

    // ==================== Input Events ====================
    bindInputEvents() {
        // File drop zone
        const dropZone = document.getElementById('markdown-drop-zone');
        const fileInput = document.getElementById('markdown-file');

        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.classList.add('dragover');
        });

        dropZone.addEventListener('dragleave', () => {
            dropZone.classList.remove('dragover');
        });

        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.classList.remove('dragover');
            if (e.dataTransfer.files.length) {
                this.handleFile(e.dataTransfer.files[0]);
            }
        });

        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length) {
                this.handleFile(e.target.files[0]);
            }
        });
    }

    handleFile(file) {
        const validExtensions = ['.md', '.markdown'];
        const isValidExtension = validExtensions.some(ext => file.name.toLowerCase().endsWith(ext));
        const isValidType = file.type === 'text/markdown' || file.type === 'text/plain' || file.type === '';
        
        if (!isValidExtension && !isValidType) {
            this.showStatus('Please select a Markdown file (.md or .markdown)', 'error');
            return;
        }
        const reader = new FileReader();
        reader.onload = (e) => {
            document.getElementById('markdown-input').value = e.target.result;
            this.showStatus(`File "${file.name}" loaded`, 'success');
            this.renderMarkdown(); // Auto trigger after file loaded
        };
        reader.onerror = () => {
            this.showStatus('Error reading file', 'error');
        };
        reader.readAsText(file);
    }

    // ==================== Action Buttons ====================
    bindActionButtons() {
        // Sample button
        document.getElementById('sample-btn').addEventListener('click', () => this.loadSampleMarkdown());
        // Clear button
        document.getElementById('clear-btn').addEventListener('click', () => this.clearAll());
        // Trigger renderMarkdown on input change
        document.getElementById('markdown-input').addEventListener('input', () => {
            this.renderMarkdown();
        });
    }

    // Save last input to localStorage
    saveLastInput() {
        const input = document.getElementById('markdown-input').value;
        localStorage.setItem('markdownInput', input);
    }

    renderMarkdown() {
        const input = document.getElementById('markdown-input').value.trim();

        if (!input) {
            this.showError('Please enter Markdown content');
            return;
        }

        try {
            this.markdownData = input;
            this.hideError();

            // Show output section
            document.getElementById('output-section').classList.remove('hidden');

            // Render all views
            this.renderPreviewView();
            this.renderHTMLView();
            this.renderRawView();

            this.showStatus('Markdown rendered successfully!', 'success');

            this.saveLastInput();
        } catch (e) {
            this.showError(`Error rendering Markdown: ${e.message}`);
            document.getElementById('output-section').classList.add('hidden');
        }
    }

    loadSampleMarkdown() {
        const sampleData = `# Markdown Viewer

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

Simply open \`public/index.html\` in your web browser.

### Option 2: Use a local server

\`\`\`bash
# Using Python
cd public && python -m http.server 8000

# Using Node.js
npx serve public

# Using PHP
php -S localhost:8000 -t public
\`\`\`

Then open \`http://localhost:8000\` in your browser.

## How to Use

1. **Input Markdown**: Paste Markdown text or drag & drop a \`.md\` file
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

\`\`\`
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
\`\`\`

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

`;
        document.getElementById('markdown-input').value = sampleData;
        this.showStatus('Sample Markdown loaded', 'success');
        this.renderMarkdown(); // Trigger output
    }

    clearAll() {
        document.getElementById('markdown-input').value = '';
        document.getElementById('output-section').classList.add('hidden');
        this.hideError();
        this.markdownData = '';
        localStorage.removeItem('markdownInput'); // Clear localStorage as well
        this.showStatus('Cleared', 'success');
    }

    // ==================== Preview View ====================
    renderPreviewView() {
        const output = document.getElementById('preview-output');
        // Use marked.js to parse Markdown to HTML
        if (typeof marked !== 'undefined') {
            marked.setOptions({
                breaks: true,
                gfm: true
            });
            output.innerHTML = marked.parse(this.markdownData);
        } else {
            // Fallback: simple parsing if marked.js is not loaded
            output.innerHTML = this.simpleMarkdownParse(this.markdownData);
        }
    }

    // Simple fallback Markdown parser
    simpleMarkdownParse(text) {
        let html = text;
        
        // Headers
        html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
        html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
        html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');
        
        // Bold
        html = html.replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>');
        html = html.replace(/__(.*?)__/gim, '<strong>$1</strong>');
        
        // Italic
        html = html.replace(/\*(.*?)\*/gim, '<em>$1</em>');
        html = html.replace(/_(.*?)_/gim, '<em>$1</em>');
        
        // Code blocks
        html = html.replace(/```([\s\S]*?)```/gim, '<pre><code>$1</code></pre>');
        
        // Inline code
        html = html.replace(/`(.*?)`/gim, '<code>$1</code>');
        
        // Links
        html = html.replace(/\[(.*?)\]\((.*?)\)/gim, '<a href="$2">$1</a>');
        
        // Line breaks
        html = html.replace(/\n/gim, '<br>');
        
        return html;
    }

    // ==================== HTML View ====================
    renderHTMLView() {
        const output = document.getElementById('html-output');
        let htmlContent;
        
        if (typeof marked !== 'undefined') {
            marked.setOptions({
                breaks: true,
                gfm: true
            });
            htmlContent = marked.parse(this.markdownData);
        } else {
            htmlContent = this.simpleMarkdownParse(this.markdownData);
        }
        
        output.textContent = htmlContent;
    }

    // ==================== Raw View ====================
    renderRawView() {
        const output = document.getElementById('raw-output');
        output.textContent = this.markdownData;
    }

    // ==================== Copy & Download ====================
    bindCopyButtons() {
        document.querySelectorAll('.copy-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const targetId = btn.dataset.target;
                const target = document.getElementById(targetId);
                const text = target.textContent;

                navigator.clipboard.writeText(text).then(() => {
                    this.showStatus('Copied to clipboard!', 'success');
                }).catch(() => {
                    this.showStatus('Failed to copy', 'error');
                });
            });
        });
    }

    bindDownloadButtons() {
        document.querySelectorAll('.download-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const contentId = btn.dataset.content;
                const filename = btn.dataset.filename;
                const content = document.getElementById(contentId).textContent;

                const blob = new Blob([content], { type: 'text/plain' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = filename;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);

                this.showStatus(`Downloaded ${filename}`, 'success');
            });
        });
    }

    // ==================== Helpers ====================
    escapeHTML(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    showError(message) {
        const errorDiv = document.getElementById('error-message');
        errorDiv.textContent = message;
        errorDiv.classList.remove('hidden');
    }

    hideError() {
        document.getElementById('error-message').classList.add('hidden');
    }

    showStatus(message, type = 'success') {
        const statusDiv = document.getElementById('status-message');
        statusDiv.textContent = message;
        statusDiv.className = `status-message ${type}`;
        statusDiv.classList.remove('hidden');

        setTimeout(() => {
            statusDiv.classList.add('hidden');
        }, 3000);
    }
}

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    new MarkdownViewer();
});
