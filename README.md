# Fresh Portfolio Template

A modern, fully customizable portfolio website built with [Fresh 2.1](https://fresh.deno.dev/) and [Deno](https://deno.com/). Built for product managers, engineers, and other creative professionals who want a professional looking portfolio with simple configuration options -or- ability to clone and code. 

## ✨ Features

### 🎨 **5 Professional Themes**
Choose from beautifully designed themes, each with its own personality:
- **Elegant** - Monochromatic slate/gray. Professional, minimalist, timeless.
- **Creative** - Vibrant purple/pink. Artistic, energetic, bold.
- **Tech** - Cyan/blue tech palette. Futuristic, technical, modern.
- **Ocean** - Deep teal/turquoise. Calm, professional, trustworthy.
- **Dark** - Black background with light accents. Modern, sleek, high contrast.

### ⚙️ **100% Configuration-Driven**
No code editing required! Everything is managed through simple JSON files:
- Personal information (name, bio, location, email)
- Project showcase with detailed case studies
- Social media links (16+ platforms supported)
- Theme selection
- Feature toggles
- All sample content is easily customizable to fit your profession and style

### 🎯 **Flexible Logo System**
- Display text, image, or both
- Choose logo order (image-first or text-first)
- Automatic theme adaptation
- Detailed configuration guide included

### 🔒 **Password-Protected Projects**
Optional password protection for your project details - perfect for NDA work or private case studies.

### 📱 **Responsive Design**
Looks great on desktop, tablet, and mobile devices.

### 🚀 **Performance First**
- Server-side rendering with Fresh 2.1
- Islands architecture for optimal interactivity
- Fast page loads
- SEO-friendly

### 🎭 **Theme Isolation**
Each theme is completely isolated - updates to one theme never affect others.

## 🚀 Quick Start

### Prerequisites

Install Deno:
```bash
# macOS/Linux
curl -fsSL https://deno.land/install.sh | sh

# Windows
irm https://deno.land/install.ps1 | iex
```

Or visit: https://docs.deno.com/runtime/getting_started/installation

### Installation

1. Clone this repository:
```bash
git clone https://github.com/yourusername/fresh-portfolio.git
cd fresh-portfolio
```

2. Start the development server:
```bash
deno task dev
```

3. Open your browser to `http://localhost:5173`

That's it! 🎉

## 📝 Configuration

All customization is done through JSON files in the `config/` directory.

### Personal Information (`config/site.json`)

Edit `config/site.json` to customize:
- Name, tagline, bio, location
- Email and social media links
- Logo settings (text, image, or both)
- Theme selection
- Meta tags for SEO
- Feature toggles (dark mode, project passwords)

Example:
```json
{
  "name": "Your Name",
  "tagline": "Product Manager & Technical Leader",
  "bio": "Your professional bio...",
  "theme": "elegant"
}
```

### Projects (`config/projects.json`)

Showcase your work in `config/projects.json`:
- Project title, description, and thumbnail
- Tags for categorization
- Links (GitHub, live demo, documentation)
- Detailed case study with challenges and solutions
- Images/screenshots

### Supported Social Platforms

Connect all your profiles (16 platforms supported):
- GitHub, LinkedIn, Twitter/X, Facebook
- Instagram, YouTube, Bluesky, Mastodon
- Discord, Twitch, TikTok, Medium
- Dev.to, Dribbble, Behance

## 🎨 Themes

Switch themes instantly by changing one line in `config/site.json`:

```json
{
  "theme": "dark"
}
```

Available themes:
- `elegant` - Professional slate/gray
- `creative` - Vibrant purple/pink
- `tech` - Modern cyan/blue
- `ocean` - Calming teal/turquoise
- `dark` - High-contrast black

## 🛠️ Tech Stack

- **[Fresh 2.1](https://fresh.deno.dev/)** - Modern web framework
- **[Deno](https://deno.com/)** - Secure TypeScript runtime
- **[Tailwind CSS v4](https://tailwindcss.com/)** - Utility-first styling
- **TypeScript** - Type-safe development
- **Islands Architecture** - Minimal client-side JavaScript

## 📦 Deployment

### Deno Deploy (Recommended)

Deploy to [Deno Deploy](https://deno.com/deploy) - the easiest and fastest way:

1. Push your repository to GitHub
2. Visit [deno.com/deploy](https://deno.com/deploy)
3. Click "New Project"
4. Link your GitHub repository
5. Select the main branch
6. Click "Deploy"

Your portfolio will be live in seconds with:
- ✅ Global CDN
- ✅ Automatic HTTPS
- ✅ Instant deployments
- ✅ Free tier available

### Other Platforms

This is a standard Fresh app and can be deployed to:
- Netlify
- Vercel
- Cloudflare Pages
- Any platform supporting Deno

## 🎯 Perfect For

- **Product Managers** - Showcase product launches and impact
- **Developers** - Highlight your technical projects
- **Consultants** - Present case studies and results
- **Anyone** - Build a professional online presence

## 🔧 Development

### Theme Development Guidelines

**IMPORTANT**: When making CSS changes, always test across ALL themes to ensure no unintended cross-theme impact.

#### Theme Architecture
- Each theme is scoped using `html.theme-{name}` class selector
- Themes define CSS variables: `--bg`, `--fg`, `--accent`, `--muted`, `--border`, `--font-family`
- Base styles reference these variables, ensuring automatic theme switching
- Theme-specific overrides use `html.theme-{name} selector` for targeted styling

#### Testing Checklist
Before committing CSS changes:
1. Test with all 5 themes: `elegant`, `creative`, `tech`, `ocean`, `dark`
2. Verify both light and dark modes (if dark mode is enabled)
3. Check readability and contrast on all pages
4. Ensure theme-specific styling (e.g., About section) works correctly
5. Confirm buttons, links, and interactive elements maintain proper styling

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this template for your own portfolio!

## 🙏 Acknowledgments

Built with ❤️ using Fresh and Deno.

---

**Ready to create your portfolio?** Star this repo and get started in minutes!
