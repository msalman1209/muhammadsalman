# My Portfolio

A modern, responsive portfolio website built with Next.js, TypeScript, and CSS Modules.

## Features

- 🎨 Modern and clean design
- 📱 Fully responsive (mobile, tablet, desktop)
- ⚡ Fast performance with Next.js
- 🎯 Smooth scroll navigation
- 📧 Contact form
- 🎨 Beautiful gradient animations
- 🔗 Social media links

## Sections

- **Hero** - Introduction and call-to-action
- **About** - Information about you and your experience
- **Skills** - Technologies and tools you work with
- **Projects** - Showcase of your best work
- **Contact** - Contact form and information
- **Footer** - Social links and site navigation

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Customization

### Personal Information

Update the following files with your information:

1. **Hero Section** - [components/Hero.tsx](components/Hero.tsx)
   - Change name, title, and description
   - Update social media links

2. **About Section** - [components/About.tsx](components/About.tsx)
   - Update your story and experience
   - Modify stats (years, projects, clients)

3. **Projects** - [components/Projects.tsx](components/Projects.tsx)
   - Add your actual projects
   - Include project descriptions, technologies, and links

4. **Contact** - [components/Contact.tsx](components/Contact.tsx)
   - Update email, phone, and location
   - Modify form submission logic

5. **Footer** - [components/Footer.tsx](components/Footer.tsx)
   - Update social media links
   - Change copyright name

### Colors

Customize the color scheme in [app/globals.css](app/globals.css):
```css
:root {
  --primary-color: #6366f1;
  --secondary-color: #8b5cf6;
  --text-color: #1f2937;
  --light-text: #6b7280;
}
```

## Building for Production

```bash
npm run build
npm start
```

## Deployment

You can deploy this portfolio on:
- **Vercel** (Recommended) - [vercel.com](https://vercel.com)
- **Netlify** - [netlify.com](https://netlify.com)
- **GitHub Pages**
- Any hosting service that supports Next.js

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **CSS Modules** - Scoped styling
- **React Icons** - Icon library

## License

Feel free to use this template for your own portfolio!

---

Made with ❤️ using Next.js
