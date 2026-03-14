# SOFRA - Fine Dining Restaurant Website

A premium, portfolio-grade fine-dining restaurant website featuring elegant design, smooth animations, and sophisticated user experience.

![Sofra Restaurant](assets/image/hero-bg.png)

## 🌟 Features

- **Elegant Design**: Light luxury aesthetic with warm beige/ivory tones and muted gold accents
- **Smooth Animations**: Purpose-driven scroll-triggered animations using Intersection Observer API
- **Fully Responsive**: Optimized for mobile, tablet, and desktop viewing
- **Interactive Components**: 
  - Sticky navigation with smooth scroll
  - FAQ accordion
  - Testimonial slider with auto-play and swipe support
  - Animated cards and sections
- **Semantic HTML5**: Accessible and SEO-optimized markup
- **Vanilla JavaScript**: No frameworks, pure ES6 JavaScript
- **Performance Optimized**: Fast loading and smooth 60fps animations

## 🛠️ Technology Stack

- **HTML5**: Semantic markup for accessibility and SEO
- **CSS3**: Custom properties (CSS variables), Flexbox, Grid
- **Bootstrap 5**: Grid system and utilities only
- **JavaScript (ES6)**: Vanilla JavaScript for all interactions
- **Google Fonts**: Playfair Display (headings) and Inter (body text)

## 📁 Project Structure

```
/sofra
├── index.html              # Main HTML file
├── /pages                  # Additional pages (if needed)
├── /assets
│   ├── /images            # All image assets
│   ├── /icons             # Icon files
│   └── /fonts             # Custom fonts (if any)
├── /css
│   ├── variables.css      # Design tokens and CSS variables
│   ├── base.css           # Base styles and resets
│   ├── layout.css         # Layout systems and grids
│   ├── components.css     # Component-specific styles
│   └── animations.css     # Animation definitions
├── /js
│   ├── main.js            # Core application logic
│   ├── animations.js      # Scroll-triggered animations
│   └── ui-interactions.js # Interactive components
└── README.md              # Project documentation
```

## 🎨 Design System

### Color Palette

- **Primary Background**: `#FAF8F3` (Warm Ivory)
- **Secondary Background**: `#F5F1E8` (Light Beige)
- **Dark Background**: `#2C2C2C` (Charcoal)
- **Primary Text**: `#2C2C2C` (Charcoal)
- **Accent Gold**: `#C9A961` (Muted Gold)
- **Secondary Gold**: `#B8935E`

### Typography

- **Headings**: Playfair Display (Serif)
- **Body**: Inter (Sans-serif)
- **Font Sizes**: Fluid typography scale from 12px to 72px

### Spacing System

Consistent spacing scale: 8px, 12px, 16px, 24px, 32px, 48px, 64px, 96px, 128px, 192px

## 🚀 Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, for testing)

### Installation

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd sofra
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local server:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js (http-server)
     npx http-server
     
     # Using PHP
     php -S localhost:8000
     ```

3. **View the website**
   - Navigate to `http://localhost:8000` in your browser

## 📸 Image Assets

### Required Images

The website requires the following images to be placed in `assets/image/`:

1. **hero-bg.jpg** - Hero section background (1920x1080px recommended)
2. **about-chef.jpg** - Chef/kitchen image for about section (800x1000px)
3. **dish-1.jpg** - Signature dish 1 (600x600px)
4. **dish-2.jpg** - Signature dish 2 (600x600px)
5. **dish-3.jpg** - Signature dish 3 (600x600px)
6. **dish-4.jpg** - Signature dish 4 (600x600px)
7. **experience-bg.jpg** - Experience/reservation section background (1920x1080px)

### AI Image Generation Prompts

Use these prompts with AI image generators (Midjourney, DALL-E, Stable Diffusion):

**Hero Background:**
```
Ultra-realistic fine dining restaurant interior, elegant warm lighting, luxurious ambiance, soft golden hour glow, blurred background with shallow depth of field, premium restaurant atmosphere, beige and ivory tones, sophisticated decor, DSLR camera quality, cinematic composition, 4K photography, no people visible, professional architectural photography
```

**Signature Dish 1 (Scallops):**
```
Ultra-realistic fine dining food photography, gourmet appetizer beautifully plated, seared scallops with microgreens and sauce dots, professional restaurant lighting, warm tones, shallow depth of field, DSLR camera look, editorial food styling, elegant white plate presentation, cinematic atmosphere, 4K quality, no surreal elements, no AI artifacts
```

**Signature Dish 2 (Beef):**
```
Ultra-realistic fine dining food photography, premium main course dish, perfectly cooked beef tenderloin with roasted vegetables and jus, professional restaurant lighting, warm golden tones, shallow depth of field, DSLR camera look, editorial food styling, elegant presentation on dark plate, cinematic atmosphere, 4K quality, no surreal elements
```

**Signature Dish 3 (Salmon):**
```
Ultra-realistic fine dining food photography, gourmet seafood dish, grilled salmon fillet with asparagus and lemon butter sauce, professional restaurant lighting, warm tones, shallow depth of field, DSLR camera look, editorial food styling, elegant plating on ceramic dish, cinematic atmosphere, 4K quality, natural textures, no surreal elements
```

**Signature Dish 4 (Dessert):**
```
Ultra-realistic fine dining food photography, elegant dessert presentation, chocolate fondant with vanilla ice cream and berry coulis, professional restaurant lighting, warm tones, shallow depth of field, DSLR camera look, editorial food styling, artistic plating on white plate, cinematic atmosphere, 4K quality, no surreal elements
```

**About Section (Chef Hands):**
```
Ultra-realistic fine dining photography, chef's hands carefully plating gourmet food, partial presence only, no face visible, professional kitchen background softly blurred, warm natural lighting, DSLR camera quality, editorial food styling, cinematic composition, 4K photography, realistic skin textures, no surreal elements
```

**Experience Background:**
```
Ultra-realistic fine dining restaurant ambiance, elegant table setting with wine glasses and candles, warm romantic lighting, soft focus background, luxurious atmosphere, beige and gold tones, DSLR camera quality, cinematic composition, shallow depth of field, 4K photography, no people in focus, professional restaurant photography
```

## ✨ Key Features Explained

### Sticky Navigation
- Becomes opaque with shadow on scroll
- Smooth scroll to sections
- Active link highlighting
- Mobile-responsive hamburger menu

### Scroll Animations
- Intersection Observer API for performance
- Fade-in and slide-up effects
- Staggered animations for card groups
- Respects `prefers-reduced-motion`

### FAQ Accordion
- Smooth expand/collapse transitions
- Auto-closes other items when opening new one
- Keyboard accessible

### Testimonial Slider
- Auto-play with 5-second intervals
- Previous/Next navigation
- Touch/swipe support for mobile
- Pauses on hover
- Infinite loop

## 🎯 Design Decisions

### Why Vanilla JavaScript?
- **Performance**: No framework overhead
- **Learning**: Better understanding of core JavaScript
- **Simplicity**: Project doesn't require complex state management
- **Portfolio**: Demonstrates fundamental skills

### Why This CSS Architecture?
- **Maintainability**: Separated concerns (variables, base, layout, components, animations)
- **Scalability**: Easy to add new components
- **Reusability**: Design tokens enable consistent styling
- **Performance**: Minimal CSS with no preprocessor compilation

### Animation Philosophy
- **Purpose-driven**: Every animation serves a purpose
- **Smooth**: 60fps performance with GPU-accelerated properties
- **Subtle**: Elegant, not distracting
- **Accessible**: Respects user motion preferences

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Customization

### Changing Colors
Edit `css/variables.css` and modify the color variables:
```css
--color-bg-primary: #FAF8F3;
--color-accent-primary: #C9A961;
```

### Adjusting Animations
Edit `css/animations.css` to modify animation timing and effects:
```css
--transition-base: 300ms ease-in-out;
```

### Adding New Sections
Follow the existing pattern in `index.html` and add corresponding styles in `css/components.css`.

## 📊 Performance

- **Lighthouse Score Target**: 90+ across all metrics
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3.5s
- **Accessibility**: WCAG AA compliant

## 🤝 Contributing

This is a portfolio project, but suggestions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch
3. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as a portfolio piece demonstrating:
- Modern HTML5/CSS3 techniques
- Vanilla JavaScript proficiency
- UI/UX design principles
- Responsive web design
- Performance optimization
- Accessibility best practices

## 🙏 Acknowledgments

- **Google Fonts** for Playfair Display and Inter typefaces
- **Bootstrap** for grid system utilities
- **Inspiration** from premium fine-dining restaurant websites

---

**Note**: This is a front-end demonstration project. No backend functionality is included. For a production website, you would need to add:
- Backend API for reservations
- Database for menu management
- CMS for content updates
- Email integration for contact forms
- Analytics tracking
- SEO optimization (meta tags, structured data)
