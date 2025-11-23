# Fazle Hasan - Portfolio

A modern React-based portfolio website showcasing projects, skills, and experience in AI, Computer Vision, and NLP.

## 🚀 Features

- **Modern React Architecture**: Built with React 18 and Vite for fast development and optimized builds
- **Responsive Design**: Fully responsive layout that works on all devices
- **Project Showcase**: Display of 8+ projects with descriptions and GitHub links
- **Skills Section**: Organized technical skills by category
- **Certifications & Awards**: Professional achievements and certifications
- **Contact Form**: Get in touch section with form submission
- **Social Integration**: Links to LinkedIn and GitHub profiles
- **Font Awesome Icons**: Beautiful icon support throughout the site

## 📦 Project Structure

```
src/
├── components/
│   ├── Header.jsx
│   ├── Navigation.jsx
│   ├── Intro.jsx
│   ├── FeaturedPost.jsx
│   ├── ProjectCard.jsx
│   ├── Projects.jsx
│   ├── Skills.jsx
│   ├── Awards.jsx
│   ├── Certifications.jsx
│   └── Footer.jsx
├── data/
│   └── projectsData.js
├── styles/
│   └── main.css
├── App.jsx
└── main.jsx
public/
├── index.html
└── [images and assets]
```

## 🛠️ Installation

1. Clone the repository:
```bash
git clone https://github.com/Fazle-hasan/Fazle-hasan.github.io.git
cd Fazle-hasan.github.io
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🏗️ Build for Production

```bash
npm run build
```

This generates optimized production files in the `dist` directory.

## 📝 Customization

### Update Project Data
Edit `src/data/projectsData.js` to:
- Add/remove projects
- Update skills and certifications
- Modify contact information
- Update social links

### Styling
Modify `src/styles/main.css` to customize:
- Color scheme
- Fonts
- Responsive breakpoints
- Component styling

### Components
Each component is self-contained and can be easily modified:
- `Header.jsx` - Site header and branding
- `Navigation.jsx` - Main navigation menu
- `Projects.jsx` - Projects grid display
- `Skills.jsx` - Technical skills section
- `Footer.jsx` - Contact form and footer

## 🌐 Deployment

### Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add deployment scripts to `package.json`:
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

3. Update `vite.config.js` to include the base URL:
```javascript
export default defineConfig({
  base: '/Fazle-hasan.github.io/',
  // ... rest of config
});
```

4. Run deployment:
```bash
npm run deploy
```

### Deploy to Vercel

1. Push code to GitHub
2. Connect repository to Vercel
3. Vercel auto-detects Vite and deploys automatically

## 📄 Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Styling with responsive design
- **Font Awesome 6** - Icon library
- **ESM** - ES Modules

## 📞 Contact

- Email: fazlehasan110@gmail.com
- LinkedIn: https://www.linkedin.com/in/fazle-hasan/
- GitHub: https://github.com/Fazle-hasan

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🎨 Credits

- Design inspired by [HTML5 UP - Massively](https://html5up.net)
- Icons by [Font Awesome](https://fontawesome.com)
