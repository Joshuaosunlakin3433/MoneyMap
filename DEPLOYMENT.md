# Deployment Guide - MoneyMap Finance Tracker

## Quick Deployment Options

### 1. Vercel (Recommended - Easiest)

**Steps:**

1. Push your code to GitHub (make sure `.gitignore` is configured)
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click "New Project" and import your MoneyMap repository
4. Vercel will auto-detect Vite configuration
5. Click "Deploy"
6. Your app will be live in ~2 minutes at `your-project.vercel.app`

**Command Line (Alternative):**

```bash
npm install -g vercel
vercel login
vercel
```

### 2. Netlify

**Steps:**

1. Build your project: `npm run build`
2. Go to [netlify.com](https://netlify.com) and sign in
3. Drag and drop the `dist` folder to deploy
4. Your app will be live at `your-project.netlify.app`

**Command Line (Alternative):**

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

### 3. GitHub Pages

**Steps:**

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Update `vite.config.ts`:

```typescript
export default defineConfig({
  plugins: [react()],
  base: "/MoneyMap/", // Replace with your repo name
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

3. Add to `package.json` scripts:

```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

4. Run: `npm run deploy`
5. Enable GitHub Pages in repo settings (gh-pages branch)
6. Access at `https://yourusername.github.io/MoneyMap/`

### 4. Build for Self-Hosting

**Steps:**

```bash
npm run build
```

- Upload the `dist` folder to any static hosting service
- Configure your web server to serve `index.html` for all routes

## Pre-Deployment Checklist

✅ **Before deploying, ensure:**

- [ ] All features work correctly locally
- [ ] No console errors in browser dev tools
- [ ] Test on mobile responsive view
- [ ] Dark/light theme works
- [ ] Currency switching works
- [ ] LocalStorage persistence works
- [ ] All CRUD operations function properly

## Environment Variables

This app uses **LocalStorage only** - no environment variables needed!

## Security Notes

- No sensitive data is exposed (client-side only app)
- All data stored in browser's LocalStorage
- No backend or API keys required
- .gitignore configured to exclude documentation files

## Custom Domain (Optional)

### Vercel:

1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

### Netlify:

1. Go to Site Settings → Domain Management
2. Add custom domain
3. Follow DNS configuration steps

## Troubleshooting

**Blank page after deployment:**

- Check browser console for errors
- Verify `base` path in `vite.config.ts` matches deployment URL
- Clear browser cache and reload

**Build errors:**

- Run `npm install` to ensure all dependencies are installed
- Check Node.js version (16+ recommended)
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`

**Assets not loading:**

- Verify base URL configuration
- Check network tab in browser dev tools
- Ensure all imports use relative paths

## Performance Tips

- App is already optimized with Vite
- Lazy loading implemented for components
- Tree-shaking enabled by default
- Minification and compression automatic in production build

## Post-Deployment

After deployment, test these features:

1. ✅ Add a transaction
2. ✅ Set a budget
3. ✅ View analytics
4. ✅ Switch currency
5. ✅ Toggle theme
6. ✅ Refresh page (data persists)

## Support

For issues, check:

- Browser console for errors
- Network tab for failed requests
- LocalStorage (Application tab in DevTools)

---

**Built with ❤️ by drcj.btc**
