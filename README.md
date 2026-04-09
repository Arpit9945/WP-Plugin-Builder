# WP Plugin Builder 🔌

**HTML/CSS/JS se WordPress + Elementor Plugin banao — ek click mein!**

## Features

- 🖥️ **Monaco Code Editor** — VS Code jaisa editor (HTML, CSS, JavaScript tabs)
- 👁️ **Live Preview** — Code likhte hi real-time preview
- 📦 **WordPress Plugin Generator** — Ek click se complete WP plugin ZIP
- 🧩 **Elementor Widget** — Download karke WordPress mein install karo, Elementor mein widget ke roop mein milega

---

## Installation & Setup

### Prerequisites
- Node.js 18+
- npm ya yarn

### Steps

```bash
# 1. Project folder mein jao
cd wp-plugin-builder

# 2. Dependencies install karo
npm install

# 3. Dev server start karo
npm run dev
```

Browser mein kholo: **http://localhost:3000**

---

## Usage

1. **HTML tab** mein apna HTML structure likho
2. **CSS tab** mein styling karo
3. **JavaScript tab** mein functionality add karo
4. Right side mein **Live Preview** dekhte raho
5. Top mein **Plugin Name** aur **Widget Title** daalo
6. **"Download as Plugin"** button dabao
7. ZIP file download hogi — WordPress mein install karo!

---

## WordPress mein Install Kaise Karein?

1. `wp-admin` → **Plugins** → **Add New** → **Upload Plugin**
2. Download ki hui `.zip` file upload karo
3. **Activate** karo
4. **Elementor** editor mein page edit karo
5. Left sidebar mein widget search karo (apna widget title se)
6. **Drag & Drop** karo page par — ho gaya! ✅

---

## Generated Plugin Structure

```
your-plugin-name/
├── your-plugin-name.php      ← Main plugin file
├── readme.txt                ← WordPress readme
├── includes/
│   └── widget-your-plugin.php ← Elementor Widget class
└── assets/
    ├── css/
    │   └── widget.css        ← Aapki CSS
    └── js/
        └── widget.js         ← Aapka JavaScript
```

---

## Requirements (WordPress Side)

- WordPress 5.6+
- Elementor (free version works!)
- PHP 7.4+

---

## Tech Stack

- **Next.js 14** (App Router)
- **Monaco Editor** (@monaco-editor/react)
- **JSZip** — ZIP generation
- **FileSaver.js** — Browser download
- **Tailwind CSS** — Styling
- **TypeScript** — Type safety

---

Made with ❤️ using WP Plugin Builder
