# Quick Start Guide - AI Hospital Management System

## 🚀 Getting Started in 5 Minutes

### Prerequisites Check
```bash
# Check Node.js version (should be 18+)
node --version

# Check npm version
npm --version
```

### Installation

```bash
# 1. Navigate to the project directory
cd ai-hospital-management

# 2. Install all dependencies
npm install

# This will install:
# - Next.js 14
# - React 18
# - TypeScript 5
# - Tailwind CSS 3
# - Framer Motion
# - Lucide React
# - Recharts
# - And more...
```

### Running the Development Server

```bash
# Start the development server
npm run dev

# The application will be available at:
# 🌐 http://localhost:3000
```

### Project Structure Overview

```
ai-hospital-management/
│
├── 📁 components/          # Reusable UI components
│   ├── ui/                # Core UI components (Button, Card, etc.)
│   └── AIChatbot.tsx      # AI chatbot component
│
├── 📁 pages/              # Next.js pages (routes)
│   ├── index.tsx          # 🏠 Landing page
│   ├── auth.tsx           # 🔐 Login/Register
│   ├── patient/           # 👤 Patient features
│   ├── doctor/            # 👨‍⚕️ Doctor features  
│   └── admin/             # 👔 Admin features
│
├── 📁 styles/             # Global styles
├── 📁 types/              # TypeScript definitions
├── 📄 tailwind.config.js  # Tailwind configuration
└── 📄 package.json        # Dependencies
```

### Available Scripts

```bash
# Development
npm run dev          # Start dev server with hot reload

# Production
npm run build        # Create optimized production build
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint to check code quality
```

### First Steps

1. **View Landing Page**: Open http://localhost:3000
2. **Explore Authentication**: Click "Get Started" → Try different roles
3. **Navigate Dashboards**: Check out Patient, Doctor, Admin dashboards
4. **Test AI Chatbot**: Click the floating chat button 💬
5. **Toggle Dark Mode**: Switch between light and dark themes

### Key Features to Explore

#### 🏠 Landing Page (`/`)
- Hero section with AI badge
- Feature showcase (6 AI capabilities)
- Role-based access cards
- Testimonials
- Call-to-action sections

#### 🔐 Authentication (`/auth`)
- Role selection (5 roles)
- Login/Register tabs
- OTP verification UI
- Biometric login option
- Form validation

#### 👤 Patient Dashboard (`/patient/dashboard`)
- AI Health Insights with confidence scores
- Vital signs monitoring (4 metrics)
- Upcoming appointments
- Quick actions sidebar
- Medical history timeline
- Prescription history

#### 💬 AI Chatbot
- Click floating button (bottom-right)
- Type or use voice input
- Get AI-powered health assistance
- Quick action buttons
- Emergency escalation

### Customization Guide

#### Changing Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: {
    500: '#YOUR_COLOR',  // Change primary color
    600: '#YOUR_COLOR',
  },
  // ... more colors
}
```

#### Adding New Pages
1. Create file in `pages/` directory
2. Export default React component
3. Access via URL (automatic routing)

Example:
```tsx
// pages/appointments.tsx
export default function AppointmentsPage() {
  return <div>Appointments</div>;
}
// Access at: http://localhost:3000/appointments
```

#### Using Components
```tsx
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

<Card>
  <Button variant="primary">Click Me</Button>
</Card>
```

### Common Issues & Solutions

#### Port Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000

# Or use different port
npm run dev -- -p 3001
```

#### Dependencies Not Installing
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### TypeScript Errors
```bash
# These are expected before running npm install
# After installation, they should resolve
npm run dev
```

### Next Steps

1. **Read Full Documentation**: Check `DESIGN_DOCUMENTATION.md`
2. **Review UX Flows**: See `UX_FLOWS.md`
3. **Explore Components**: Browse `components/ui/` directory
4. **Check Types**: Review `types/index.ts`
5. **Customize Styles**: Edit `styles/globals.css`

### Development Tips

#### Hot Reload
- Changes to files automatically refresh the browser
- No need to restart the server

#### Dark Mode
- Already configured in Tailwind
- Use `dark:` prefix for dark mode styles
- Example: `dark:bg-neutral-800`

#### Responsive Design
- Mobile-first approach
- Use Tailwind breakpoints: `sm:`, `md:`, `lg:`, `xl:`
- Example: `md:grid-cols-2 lg:grid-cols-3`

#### TypeScript
- Type safety enabled
- Hover over components to see props
- Use `Ctrl+Space` for autocomplete

### Helpful Commands

```bash
# Check for outdated packages
npm outdated

# Update packages
npm update

# Install specific package
npm install package-name

# Remove package
npm uninstall package-name

# Clear Next.js cache
rm -rf .next

# Format code (if Prettier is set up)
npm run format
```

### Demo Access

Want to try without building? Check these demo credentials:

**Patient Demo**
- Email: patient@demo.com
- Password: demo123

**Doctor Demo**
- Email: doctor@demo.com
- Password: demo123

**Admin Demo**
- Email: admin@demo.com
- Password: demo123

### Support

Need help?
- 📖 Read the docs: `DESIGN_DOCUMENTATION.md`
- 🎨 Check UX flows: `UX_FLOWS.md`
- 💬 Open an issue on GitHub
- 📧 Email: support@medicare-ai.com

### What's Next?

After getting familiar with the UI:

1. **Backend Integration**: Connect to real API endpoints
2. **Authentication**: Implement actual auth logic
3. **Database**: Set up database for storing data
4. **AI Integration**: Connect to real AI/ML models
5. **Deployment**: Deploy to Vercel, Netlify, or AWS

### Deployment Preview

```bash
# Build for production
npm run build

# Test production build locally
npm start

# Deploy to Vercel (one command)
vercel deploy
```

---

## 🎉 You're All Set!

The application should now be running at http://localhost:3000

Enjoy exploring the AI-Powered Hospital Management System! 🏥✨

---

**Pro Tips:**
- Use `Cmd+K` (Mac) or `Ctrl+K` (Windows) for quick search (if implemented)
- Bookmark frequently used pages
- Explore the AI chatbot for smart assistance
- Try both light and dark modes
- Test responsive views by resizing browser

**Remember:** This is a UI/UX design showcase. For a fully functional system, you'll need to integrate backend services, databases, and real AI models.

Happy Coding! 🚀
