# HealthCare Plus GP Surgery - JavaScript Next.js Application

A comprehensive, production-ready healthcare management system built with Next.js 15.4.6, React 18, MongoDB, and modern web technologies. This application provides a complete solution for GP surgeries including patient management, appointment booking, doctor panels, and administrative controls.

## 🚀 Features

### Public Website
- **Responsive Homepage** with modern design
- **Service Listings** with detailed information
- **About Us** page with doctor profiles
- **Contact Page** with interactive forms
- **News & Articles** section
- **Dynamic News Ticker** for announcements
- **Legal Pages** (Privacy Policy, Terms, GDPR compliance)
- **Cookie Consent** management

### Patient Features
- **Online Appointment Booking** (24/7 availability)
- **Service Information** and pricing
- **Doctor Profiles** and availability
- **Health Resources** and news articles

### Doctor Panel
- **Personal Dashboard** with upcoming appointments
- **Appointment Management** (view, update, complete)
- **Patient Records** access
- **Medical Documentation**:
  - Medical Notes
  - Prescription Management
  - Medical Certificates (Sick Leave, Fitness, Work Capacity)
  - Referral Letters (Regular & Emergency)
- **Schedule Management**
- **Patient Communication** tools

### Admin Panel
- **Comprehensive Dashboard** with analytics
- **User Management** (admins, doctors)
- **Appointment Management** (all appointments)
- **Doctor Management** (profiles, schedules, availability)
- **Service Management** (CRUD operations)
- **Content Management**:
  - News Articles
  - Website Content
  - Legal Documents
- **News Ticker** management
- **Branding & Assets** management
- **System Settings** configuration

## 🛠 Technology Stack

### Frontend
- **Next.js 15.4.6** with App Router
- **React 18** with hooks and context
- **Tailwind CSS 3.4** for styling
- **Ant Design 5.12** components
- **Framer Motion** for animations
- **Recharts** for data visualization

### Backend
- **Next.js API Routes**
- **MongoDB** with Mongoose ODM
- **JWT** authentication
- **bcryptjs** for password hashing

### Development Tools
- **ESLint** for code quality
- **PostCSS** and **Autoprefixer**
- **Sharp** for image optimization

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (version 18.0.0 or higher) - recommended 18.19.0
- **npm** (version 8.0.0 or higher)
- **MongoDB** (local installation or MongoDB Atlas)

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd healthcare-plus-gp-surgery
```

### 2. Clean Up Project (Remove TypeScript conflicts)
```bash
node scripts/cleanup.js
```

### 3. Install Dependencies
```bash
# Clear npm cache first (if you had previous errors)
npm cache clean --force

# Remove node_modules and package-lock.json if they exist
rm -rf node_modules package-lock.json

# Install dependencies
npm install
```

### 4. Environment Setup
```bash
# Copy the environment template
cp .env.example .env.local

# Edit .env.local with your configuration
nano .env.local
```

**Required Environment Variables:**
```env
MONGODB_URI=mongodb://localhost:27017/healthcare-plus-gp
JWT_SECRET=your-super-secret-jwt-key-here-make-it-long-and-random
NEXTAUTH_SECRET=your-nextauth-secret-here-change-this-in-production
NEXTAUTH_URL=http://localhost:3000
ADMIN_EMAIL=admin@healthcareplus.com
ADMIN_PASSWORD=admin123
```

### 5. Database Setup
```bash
# Seed the database with initial data
npm run seed
```

This will create:
- Admin user account
- Sample doctor account
- Appointment types
- Services
- System settings
- Sample news articles

### 6. Start Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## 🔐 Default Login Credentials

### Admin Panel (`/admin` button in header)
- **Email:** admin@healthcareplus.com
- **Password:** admin123

### Doctor Panel (`/doctor` button in header)
- **Email:** dr.smith@healthcareplus.com
- **Password:** doctor123

**⚠️ Important:** Change these credentials immediately in production!

## 🛠 Troubleshooting

### Common Issues and Solutions

**1. React Version Conflicts**
```bash
# If you get React version errors
npm ls react
npm install react@^18.2.0 react-dom@^18.2.0 --save
```

**2. Dependency Resolution Errors**
```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**3. TypeScript Import Errors**
```bash
# Run cleanup script
node scripts/cleanup.js

# Check for remaining .tsx/.ts files
find . -name "*.tsx" -o -name "*.ts" | grep -v node_modules
```

**4. MongoDB Connection Issues**
```bash
# Check MongoDB is running
mongod --version

# Verify connection string in .env.local
echo $MONGODB_URI
```

**5. Port Already in Use**
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill
# Or use different port
npm run dev -- -p 3001
```

**6. Build Errors**
```bash
# Clear Next.js cache
rm -rf .next

# Clean install
npm run clean
npm install
```

### Debug Mode
```bash
# Start with debug logging
DEBUG=* npm run dev

# Or check specific Next.js debug info
NODE_OPTIONS='--inspect' npm run dev
```

## 📁 Project Structure

```
├── app/                      # Next.js app directory
│   ├── api/                  # API routes
│   ├── globals.css          # Global styles
│   ├── layout.js            # Root layout
│   ├── page.js              # Main application
│   └── providers.js         # Context providers
├── components/              # React components (JavaScript)
│   ├── admin/               # Admin panel components
│   ├── auth/                # Authentication components (if added)
│   ├── legal/               # Legal pages
│   ├── ui/                  # Reusable UI components
│   └── *.js                 # Page components
├── data/                    # Mock data (JavaScript)
├── lib/                     # Utility libraries
│   ├── models/              # MongoDB models
│   ├── auth.js              # Authentication utilities
│   └── mongodb.js           # Database connection
├── scripts/                 # Utility scripts
├── public/                  # Static assets
├── package.json             # Dependencies and scripts
├── next.config.js           # Next.js configuration
└── tailwind.config.js       # Tailwind CSS configuration
```

## 🎯 Key Files

- **`app/page.js`** - Main application component with routing
- **`components/admin/constants.js`** - Admin panel data and constants
- **`data/mockData.js`** - Sample data for development
- **`data/initialState.js`** - Initial application state
- **`lib/models/`** - MongoDB data models
- **`scripts/seed.js`** - Database seeding script
- **`scripts/cleanup.js`** - Project cleanup utility

## 🚀 Deployment

### Production Build
```bash
npm run build
npm start
```

### Environment Variables for Production
Update your `.env.local` for production:
```env
NODE_ENV=production
NEXTAUTH_URL=https://yourdomain.com
# Update all other environment variables for production
```

### Deployment Platforms
- **Vercel** (recommended for Next.js)
- **Netlify**
- **Heroku**
- **AWS**
- **DigitalOcean**

### Database Deployment
- **MongoDB Atlas** (recommended)
- **Self-hosted MongoDB**

## 📊 Performance Features

- **React 18** with concurrent features
- **Next.js 15.4.6** optimizations
- **Code splitting** and lazy loading
- **Image optimization** with Next/Image
- **Bundle analysis** and optimization
- **MongoDB indexing** for fast queries

## 🎨 Styling

- **Tailwind CSS 3.4** for utility-first styling
- **Ant Design 5.12** for professional components
- **CSS Variables** for theming
- **Dark mode** support
- **Responsive design** for all devices
- **Print styles** for medical documents

## 🔒 Security

- **JWT authentication** with secure tokens
- **Role-based access control**
- **Password hashing** with bcrypt
- **CORS protection**
- **Input validation**
- **XSS protection**
- **Security headers**

## 🧪 Testing

```bash
# Run all tests (when implemented)
npm test

# Run linting
npm run lint

# Type checking (disabled for JavaScript-only project)
npm run type-check
```

## 📚 Development Guide

### Adding New Components
```javascript
// Create in appropriate directory under /components
// Use .js extension
// Follow existing patterns for props and styling

// Example: /components/NewComponent.js
export function NewComponent({ prop1, prop2 }) {
  return (
    <div className="medical-card">
      {/* Component content */}
    </div>
  )
}
```

### Adding New API Routes
```javascript
// Create in /app/api/[route]/route.js
import { NextResponse } from 'next/server'

export async function GET(request) {
  // Handle GET request
  return NextResponse.json({ data: 'response' })
}
```

### Database Models
```javascript
// Add to /lib/models/
import mongoose from 'mongoose'

const schema = new mongoose.Schema({
  // Define schema
})

export default mongoose.models.ModelName || mongoose.model('ModelName', schema)
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support and questions:
- **Email:** support@healthcareplus.com
- **Issues:** Create a GitHub issue
- **Documentation:** Check this README

## 🔄 Migration Notes

This project has been migrated from TypeScript to JavaScript for better compatibility and easier maintenance. Key changes:

- All `.tsx` and `.ts` files converted to `.js`
- React 18 instead of React 19 for better package compatibility
- Tailwind CSS 3.4 instead of 4.0 for stability
- Removed TypeScript-specific configurations
- Updated all imports and exports for JavaScript

## 🎉 Getting Help

If you encounter issues:

1. **Check this README** for common solutions
2. **Run the cleanup script**: `node scripts/cleanup.js`
3. **Clear caches**: `npm cache clean --force`
4. **Fresh install**: `rm -rf node_modules package-lock.json && npm install`
5. **Check Node version**: Should be 18.x
6. **Verify environment variables** are set correctly

---

**Built with ❤️ for healthcare professionals using modern JavaScript and Next.js**