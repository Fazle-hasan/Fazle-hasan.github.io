# 📁 Project File Structure & Guide

## Key Files to Know

### 🔧 Configuration Files
```
vite.config.js         - Vite build configuration
package.json          - Project dependencies and scripts  
.gitignore            - Files to ignore in git
index.html            - HTML entry point (in root)
```

### 📝 Source Code (src/)
```
src/
├── App.jsx                          - Main React component
├── main.jsx                         - React DOM entry
├── components/
│   ├── Header.jsx                   - Logo and header
│   ├── Navigation.jsx               - Menu and social links
│   ├── Intro.jsx                    - Hero section
│   ├── FeaturedPost.jsx             - About section
│   ├── ProjectCard.jsx              - Single project card
│   ├── Projects.jsx                 - Projects grid (uses ProjectCard)
│   ├── Skills.jsx                   - Technical skills
│   ├── Awards.jsx                   - Awards section
│   ├── Certifications.jsx           - Certifications
│   └── Footer.jsx                   - Contact form & footer
├── data/
│   └── projectsData.js              - ALL content (projects, skills, contact)
└── styles/
    └── main.css                     - ALL styling (responsive design)
```

### 📦 Public Assets (public/)
```
public/
├── index.html                       - HTML template
└── (images go in parent 'images/' folder)
```

### 📚 Documentation Files
```
README_CONVERSION.md  - What was converted & overview
SETUP_GUIDE.md       - Comprehensive setup & deployment
QUICK_START.md       - Quick command reference
README_REACT.md      - Project documentation
```

### 📊 Build Output (dist/)
```
dist/                 - Generated after 'npm run build'
├── index.html        - Optimized HTML
├── assets/
│   ├── index-*.js    - Bundled JavaScript
│   └── index-*.css   - Bundled CSS
```

### 🗂️ Build & Dependencies
```
node_modules/         - npm packages (auto-generated)
package-lock.json     - Dependency lock (auto-generated)
```

## File Purposes

### Most Important for You

| File | Purpose | Edit When |
|------|---------|-----------|
| `src/data/projectsData.js` | ALL content | Adding/updating projects, skills, awards, contact info |
| `src/styles/main.css` | ALL styling | Changing colors, fonts, layout |
| `src/components/Footer.jsx` | Contact form | Updating contact details or form behavior |
| `src/components/FeaturedPost.jsx` | About section | Changing about/bio text |

### Important but Less Often Edited

| File | Purpose |
|------|---------|
| `src/App.jsx` | Main component layout |
| `src/components/Header.jsx` | Logo/branding |
| `src/components/Navigation.jsx` | Menu items |
| `vite.config.js` | Build settings |
| `package.json` | Dependencies & scripts |

### Don't Need to Edit

| File | Why |
|------|-----|
| `src/main.jsx` | React entry point (rarely changed) |
| `public/index.html` | HTML template (Vite handles it) |
| `node_modules/` | Auto-generated dependencies |
| `dist/` | Auto-generated build output |

## How the App Works

```
Entry Point
    ↓
main.jsx (renders React)
    ↓
App.jsx (main component)
    ↓
Imports components:
├── Header
├── Navigation
├── Intro
├── FeaturedPost
├── Projects (uses ProjectCard component)
├── Skills
├── Awards
├── Certifications
└── Footer
    ↓
All styled by main.css
    ↓
Rendered HTML sent to browser
```

## Content Flow

```
projectsData.js (single source of truth)
    ↓
Imports by components:
├── Projects.jsx ← uses projects array
├── Skills.jsx ← uses skills object
├── Awards.jsx ← uses awards array
├── Certifications.jsx ← uses certifications array
├── Footer.jsx ← uses contact, socialLinks
├── Navigation.jsx ← uses socialLinks
└── Header.jsx ← references socialLinks
```

## Component Relationships

```
App.jsx
├── Header.jsx (logo)
├── Navigation.jsx (menu + social icons)
├── Intro.jsx (hero)
├── Main (container)
│   ├── FeaturedPost.jsx (about)
│   ├── Projects.jsx (grid of cards)
│   │   └── ProjectCard.jsx × 8 (individual projects)
│   ├── Skills.jsx (skills grid)
│   ├── Awards.jsx (awards list)
│   └── Certifications.jsx (certs list)
└── Footer.jsx (contact form + info + social)
```

## Styling Architecture

```
main.css
├── Global styles (:root variables for colors)
├── Typography (headings, links)
├── Layout (wrapper, grid, flexbox)
├── Components (header, nav, cards, forms)
├── Responsive design (@media queries)
└── Animations & transitions
```

## Common Tasks & Files to Edit

### Task: Add a new project
**File**: `src/data/projectsData.js`
```javascript
// Add to projects array
{
  id: 9,
  title: "New Project",
  description: "...",
  image: "images/new-project.png",
  sourceCode: "https://github.com/..."
}
```

### Task: Change site colors
**File**: `src/styles/main.css`
```css
:root {
  --primary-color: #2a2a2a;        /* Change this */
  --secondary-color: #f56a6a;      /* Or this */
  /* ... other colors ... */
}
```

### Task: Update contact info
**File**: `src/data/projectsData.js`
```javascript
export const contact = {
  address: "Your City",
  phone: "1234567890",
  email: "your-email@example.com"
};
```

### Task: Change About section text
**File**: `src/components/FeaturedPost.jsx`
```javascript
<p>Your new about text here...</p>
```

### Task: Add a new social link
**File**: `src/data/projectsData.js`
```javascript
export const socialLinks = {
  linkedin: "https://...",
  github: "https://...",
  twitter: "https://...",  // Add new one
};
```

## File Size Guide

| File | Size | Notes |
|------|------|-------|
| `main.css` | ~15KB | Complete styling |
| `projectsData.js` | ~5KB | All content |
| `App.jsx` | ~1KB | Main component |
| Each component | 0.5-1KB | Individual feature |
| **Total bundle** | ~205KB | Gzipped: 64.7KB |

## Git Tracking

Files tracked by git (uploaded to GitHub):
```
src/          ✅ Track (code)
public/       ✅ Track (assets)
*.md          ✅ Track (docs)
*.json        ✅ Track (config)
.gitignore    ✅ Track
```

Files NOT tracked (listed in .gitignore):
```
node_modules/ ❌ Don't track (too large)
dist/         ❌ Don't track (auto-generated)
.env          ❌ Don't track (secrets)
```

## Development vs Production

### Development
- `npm run dev`
- Uses: `src/` files directly
- Fast reload on changes
- Unminified code
- Larger bundle
- For testing locally

### Production
- `npm run build`
- Creates: `dist/` folder
- Minified & optimized
- Smaller bundle
- Ready for hosting
- Deploy this!

## Quick Navigation

👉 **To change content**: Edit `src/data/projectsData.js`
👉 **To change style**: Edit `src/styles/main.css`
👉 **To change layout**: Edit `src/components/*`
👉 **To deploy**: See `SETUP_GUIDE.md`
👉 **Quick commands**: See `QUICK_START.md`

---

**You now know where everything is!** 🎉

Need to make changes? Find the file in this guide and you're ready to go!
