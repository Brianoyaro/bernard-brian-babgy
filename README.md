# bbb Africa - Company Website

A modern, responsive company website for bbb Africa, a leading technology solutions company in Kenya.

## 🚀 Features

- **Modern Design**: Clean, minimalistic, and futuristic design with premium feel
- **Fully Responsive**: Mobile-first design that looks great on all devices
- **Dark/Light Mode**: Built-in theme switcher
- **Smooth Animations**: Framer Motion animations and scroll reveal effects
- **SEO Optimized**: Meta tags and semantic HTML structure
- **Fast Performance**: Built with Vite for optimal loading speeds

## 🛠 Tech Stack

- **Frontend**: React 18 with modern hooks
- **Styling**: TailwindCSS with custom design system
- **Animations**: Framer Motion for smooth transitions
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Deployment Ready**: Optimized for production

## 🎨 Design System

### Colors
- **Electric Blue**: #00D4FF (Primary brand color)
- **Dark Navy**: #0A0F1C (Dark theme background)
- **Gold Accents**: #f59e0b (Luxury touches)
- **Gradients**: Electric blue to navy for premium feel

### Typography
- **Display Font**: Poppins (Headings)
- **Body Font**: Inter (Body text)
- **Responsive scaling**: Clamp functions for fluid typography

## 📱 Pages

1. **Home**: Hero, services overview, why choose us, featured projects, testimonials
2. **About**: Company story, mission, values, team profiles
3. **Services**: Detailed service offerings with pricing and timelines
4. **Portfolio**: Project showcase with filtering and detailed case studies
5. **Blog**: Article listing and individual blog post pages
6. **Contact**: Contact form, office information, and map integration

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd bernard-sylvester-brian
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Hero.jsx        # Homepage hero section
│   ├── Navbar.jsx      # Navigation component
│   ├── Footer.jsx      # Footer component
│   ├── Layout.jsx      # Layout wrapper
│   └── ...             # Other components
├── pages/              # Page components
│   ├── Home.jsx        # Homepage
│   ├── About.jsx       # About page
│   ├── Services.jsx    # Services page
│   ├── Portfolio.jsx   # Portfolio page
│   ├── Blog.jsx        # Blog listing
│   ├── BlogPost.jsx    # Individual blog post
│   └── Contact.jsx     # Contact page
├── hooks/              # Custom React hooks
│   └── useDarkMode.js  # Dark mode functionality
├── utils/              # Utility functions
├── App.jsx             # Main app component
├── main.jsx           # App entry point
└── index.css          # Global styles
```

## 🎯 Key Features Implemented

### Design & UX
- ✅ Premium, clean, minimalistic design
- ✅ Electric blue, dark navy, white, gold color palette
- ✅ Mobile-first responsive design
- ✅ Dark/light mode toggle
- ✅ Smooth animations and micro-interactions
- ✅ Modern typography with Inter and Poppins fonts

### Technical Features
- ✅ React 18 with functional components and hooks
- ✅ TailwindCSS with custom design system
- ✅ Framer Motion for animations
- ✅ React Router for navigation
- ✅ Intersection Observer for scroll animations
- ✅ SEO optimized meta tags
- ✅ Performance optimized with Vite

### Content & Sections
- ✅ Complete homepage with all required sections
- ✅ About page with company story and team
- ✅ Services page with detailed offerings
- ✅ Portfolio with project filtering
- ✅ Blog with article listing and individual posts
- ✅ Contact form with validation
- ✅ WhatsApp integration
- ✅ Professional sample content

## 🔧 Customization

### Adding New Services
Edit `src/pages/Services.jsx` and add new service objects to the `services` array.

### Adding Team Members
Edit `src/pages/About.jsx` and add new member objects to the `teamMembers` array.

### Adding Blog Posts
Edit `src/pages/Blog.jsx` and add new post objects to the `blogPosts` array.

### Updating Contact Information
Edit `src/pages/Contact.jsx` to update contact details and form configuration.

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px  
- **Desktop**: 1024px+

## 🌟 Performance Optimizations

- Code splitting with React.lazy (ready for implementation)
- Image optimization with proper sizing
- Efficient re-renders with React hooks
- Minimal bundle size with Vite
- CSS purging in production builds

## 🚀 Deployment

This website is ready to be deployed to:
- **Vercel**: `npm run build` then deploy dist folder
- **Netlify**: Connect repository for automatic deployments
- **GitHub Pages**: Use `gh-pages` package
- **Traditional hosting**: Upload dist folder contents

## 📞 Support

For any questions or support regarding this website, please contact:
- **Email**: info@bbbafrica.com
- **Phone**: +254 700 000 000
- **WhatsApp**: Available via contact page

## 📄 License

This project is proprietary software of bbb Africa. All rights reserved.

---

**Built with ❤️ by the bbb Africa development team**