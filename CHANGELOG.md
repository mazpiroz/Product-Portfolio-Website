# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-01-06

### Initial Release

A modern, fully customizable portfolio website built with Fresh 2.1 and Deno.

#### Features

##### Themes
- 5 professional themes: Elegant, Creative, Tech, Ocean, Dark
- Theme isolation ensures updates don't affect other themes
- Easy theme switching via config file
- Custom fonts per theme

##### Configuration
- 100% JSON-based configuration (no code editing required)
- Personal information (name, tagline, bio, location, email)
- Project showcase with detailed case studies
- 16+ social media platforms supported
- SEO meta tags customization
- Feature toggles (dark mode, project passwords)

##### Logo System
- Flexible logo options: text, image, or both
- Configurable display order (image-first or text-first)
- Theme-agnostic design
- Detailed configuration guide included

##### Projects
- Password-protected project details (optional)
- Detailed case study format (overview, challenges, solutions)
- Tags and categorization
- Featured projects
- Links to GitHub, live demos, documentation

##### Performance
- Server-side rendering with Fresh 2.1
- Islands architecture for minimal JavaScript
- Responsive design for all devices
- Fast page loads
- SEO-friendly

##### Deployment
- One-click deployment to Deno Deploy
- Compatible with Netlify, Vercel, Cloudflare Pages
- Comprehensive deployment documentation

#### Technical Details
- Fresh 2.1
- Deno runtime
- Tailwind CSS v4
- TypeScript
- MIT License

---

## How to Update Your Personal Portfolio

If you've cloned this template for your personal portfolio, here's how to get new features:

### Option 1: Git Remote Tracking (Recommended)

```bash
# In your personal portfolio directory
git remote add upstream https://github.com/mazpiroz/Product-Portfolio-Website.git
git fetch upstream
git merge upstream/main
# Resolve conflicts (usually just config files)
git push origin main
```

### Option 2: Cherry-Pick Specific Features

```bash
git fetch upstream
git log upstream/main  # Find the commit hash you want
git cherry-pick <commit-hash>
git push origin main
```

### Option 3: Manual Update

For isolated features:
1. Check this CHANGELOG for what changed
2. Copy specific files from the template
3. Update your config if needed
4. Test locally with `deno task dev`
5. Commit and push

### Conflict Resolution Tips

Most conflicts will occur in:
- `config/site.json` - **Keep your personal info**, accept template structure changes
- `config/projects.json` - **Keep your projects**, accept template structure changes  
- `assets/styles.css` - Usually auto-merges, verify new themes work
- `README.md` - Keep yours or merge documentation updates

---

## Future Updates

Future releases will be documented here with:
- **Added** - New features
- **Changed** - Changes to existing functionality
- **Deprecated** - Features being removed in future versions
- **Removed** - Removed features
- **Fixed** - Bug fixes
- **Security** - Security updates

### Migration Instructions

Breaking changes will include step-by-step migration guides.

---

## Template vs Personal Portfolio

**This template repo** (`Product-Portfolio-Website`) should remain generic with sample content.

**Your personal portfolio** should be a separate repo with your customized content.

Keep the template as an `upstream` remote to pull future updates.
