# Aye Thiri Mon — Portfolio

A futuristic, light-themed personal portfolio built with React + Vite.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open browser → http://localhost:5173
```

## 📁 Folder Structure

```
portfolio/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx              ← React entry point
    ├── App.jsx               ← Root component + layout
    ├── data/
    │   └── portfolioData.js  ← ✏️  EDIT THIS to update your info
    ├── styles/
    │   └── globals.css       ← Design tokens + shared styles
    └── components/
        ├── Navbar.jsx / .css
        ├── Hero.jsx / .css
        ├── About.jsx / .css
        ├── Skills.jsx / .css
        ├── Projects.jsx / .css
        ├── Achievements.jsx / .css
        ├── Education.jsx / .css
        ├── Certifications.jsx / .css
        └── Contact.jsx / .css
```

## ✏️ Customization

**All your content lives in one file: `src/data/portfolioData.js`**

Update the following:
- `personalInfo.email` → your real email
- `personalInfo.linkedin` → your LinkedIn URL
- `personalInfo.github` → your GitHub URL
- Add/edit projects, skills, achievements as needed

## 🎨 Design

- **Theme**: Light & minimal with futuristic tech accents
- **Colors**: Cream base, `#c8f03c` (acid green) accent, `#00c9b1` (teal)
- **Fonts**: Syne (display) + Space Mono (code/labels)
- **Effects**: Animated orbital rings, skill progress bars, grid background

## 🏗️ Build for Production

```bash
npm run build
# Output → dist/ folder → deploy to Vercel, Netlify, or GitHub Pages
```

## 🌐 Deploy to Vercel (Free)

1. Push to GitHub
2. Go to vercel.com → New Project → Import your repo
3. Framework: Vite → Deploy ✅
