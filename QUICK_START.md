# 🚀 Quick Start Commands

## Essential Commands

```bash
# Install dependencies (one-time)
npm install

# Start development server (local testing)
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## Deployment Commands

```bash
# Deploy to GitHub Pages
npm run deploy

# Or just build, then upload dist/ folder to your hosting
npm run build
```

## File Locations to Customize

| What to Change | File Location |
|---|---|
| Projects, skills, awards, certifications | `src/data/projectsData.js` |
| Colors, fonts, spacing | `src/styles/main.css` |
| Contact form behavior | `src/components/Footer.jsx` |
| Navigation links | `src/components/Navigation.jsx` |
| About section text | `src/components/FeaturedPost.jsx` |
| Site logo | `src/components/Header.jsx` |

## URLs to Share

- **Local Dev**: http://localhost:3000/
- **Deployed URL**: Will depend on your hosting choice (GitHub Pages, Vercel, Netlify, etc.)

## Troubleshooting Quick Tips

- **Port 3000 busy?** → `npm run dev -- --port 3001`
- **Need to reinstall?** → `rm -rf node_modules && npm install`
- **Build errors?** → Check image paths exist in `public/`
- **Styles not updating?** → Hard refresh browser (Ctrl+Shift+R)

## File Structure Reference

```
project-root/
├── src/                    ← React code
│   ├── components/         ← UI Components
│   ├── data/               ← Content (projects, skills, etc.)
│   ├── styles/             ← CSS
│   └── App.jsx & main.jsx
├── public/                 ← Static files (images, etc.)
│   └── images/             ← Project images go here
├── dist/                   ← Built output (after npm run build)
├── node_modules/           ← Dependencies (auto-generated)
├── index.html              ← HTML template (root level)
├── vite.config.js          ← Build config
├── package.json            ← Project config
└── .gitignore              ← Files to ignore in git
```

## Current Site Features

✅ Responsive design (mobile, tablet, desktop)
✅ 10 React components
✅ 8 projects showcase
✅ Skills organized by category
✅ Certifications & awards sections
✅ Contact form
✅ Social media links
✅ Dark footer with modern design
✅ Production-optimized build

---

**You're all set!** 🎉 Run `npm run dev` to see it in action.
