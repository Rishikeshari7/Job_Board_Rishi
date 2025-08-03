# JobBoard - Modern Job Board Application

A full-stack job board application built with Next.js 14, featuring real-time job statistics, advanced filtering, bookmarking capabilities, and a rich text editor for job postings. The application provides a complete job management system with both job seekers and employers in mind.

## 🚀 Tech Stack

### Frontend
- **Next.js 14** with App Router and Server Components
- **React 18** with TypeScript for type safety
- **Tailwind CSS 4.x** for modern styling
- **shadcn/ui** component library for consistent UI
- **React Hook Form** with Zod validation
- **React Quill** for rich text editing
- **next-themes** for dark/light mode support

### Backend & Database
- **Next.js API Routes** for serverless backend
- **MongoDB** with **Prisma ORM** for database management
- **Type-safe** database operations with Prisma Client

### Additional Features
- **Responsive Design** - Mobile-first approach
- **SEO Optimized** - Dynamic metadata and Open Graph tags
- **Performance Optimized** - Code splitting and caching
- **Accessibility** - WCAG compliant components

## ✨ Key Features

### 🏠 **Homepage & Job Listings**
- **Smart Job Grid**: Responsive job cards with detailed information
- **Real-time Statistics**: Dashboard showing job counts by type, category, and locations
- **Advanced Search**: Full-text search across titles, companies, and descriptions
- **Multi-dimensional Filtering**: Filter by location, job type, category, experience level, and salary range
- **Smart Sorting**: Sort by newest, oldest, company name, job title, or popularity (view count)
- **Infinite Scroll Ready**: Optimized for large datasets

### 📄 **Individual Job Pages**
- **Detailed Job View**: Complete job descriptions with HTML rendering
- **Company Information**: Company details, size, and branding
- **Social Sharing**: Native Web Share API integration with clipboard fallback
- **View Tracking**: Automatic view count incrementing
- **Bookmark Integration**: Save/unsave jobs functionality
- **SEO Optimized**: Dynamic metadata for better search rankings
- **Similar Jobs**: Intelligent job recommendations

### 📝 **Job Posting System**
- **Rich Text Editor**: React Quill integration for formatted descriptions
- **Comprehensive Form**: All job details including requirements, benefits, and company info
- **Real-time Validation**: Client and server-side validation with Zod
- **Salary Range**: Flexible salary input with min/max values
- **Category System**: 10+ job categories from Engineering to Customer Success
- **Experience Levels**: Entry to Executive level classifications

### 🔖 **Bookmark System**
- **Local Storage**: Persistent bookmarking without authentication
- **Dedicated Page**: `/bookmarks` route for saved jobs
- **Visual Indicators**: Clear bookmark status on job cards
- **Bulk Management**: Easy bookmark management interface

### 📊 **Statistics Dashboard**
- **Real-time Analytics**: Live job market insights
- **Distribution Charts**: Jobs by type (Remote/Onsite/Hybrid) and category
- **Location Analytics**: Top hiring locations with job counts
- **Growth Metrics**: Total job count and trends

### 🎨 **User Experience**
- **Theme Support**: Dark/Light mode with system preference detection
- **Mobile Responsive**: Optimized for all device sizes
- **Loading States**: Skeleton screens and loading indicators
- **Error Handling**: Graceful error messages and fallbacks
- **Accessibility**: ARIA labels and keyboard navigation

## 🛠️ Setup & Installation

### Prerequisites
- **Node.js 18+** (LTS recommended)
- **MongoDB Database** (MongoDB Atlas for cloud or local installation)
- **Package Manager**: npm, yarn, or pnpm
- **Git** for version control

### 1. Clone & Install
```bash
# Clone the repository
git clone <repository-url>
cd job-board-app

# Install dependencies (using npm)
npm install

# Or using pnpm (recommended for better performance)
pnpm install
```

### 2. Environment Configuration
Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="mongodb+srv://username:password@cluster.mongodb.net/jobboard?retryWrites=true&w=majority"

# Optional: For additional configurations
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

**MongoDB Setup Options:**
- **Cloud**: [MongoDB Atlas](https://www.mongodb.com/atlas) (recommended)
- **Local**: Install MongoDB Community Server
- **Docker**: Use MongoDB Docker container

### 3. Database Setup
```bash
# Generate Prisma client
npx prisma generate

# Push schema to database (for development)
npx prisma db push

# Optional: View data in Prisma Studio
npx prisma studio
```

### 4. Development Server
```bash
# Start development server
npm run dev

# Or with pnpm
pnpm dev
```

Visit `http://localhost:3000` to see the application.

### 5. Production Build
```bash
# Create production build
npm run build

# Start production server
npm run start
```

## 📁 Project Architecture

```
job-board-app/
├── 📂 app/                          # Next.js 14 App Router
│   ├── 📂 api/                      # API Routes (Backend)
│   │   └── 📂 jobs/
│   │       ├── route.ts             # Main jobs CRUD API
│   │       └── 📂 stats/
│   │           └── route.ts         # Job statistics API
│   ├── 📂 jobs/[id]/               # Dynamic job detail pages
│   │   └── page.tsx                # Individual job page with SEO
│   ├── 📂 add-job/                 # Job posting interface
│   │   └── page.tsx                # Rich form with validation
│   ├── 📂 bookmarks/               # Saved jobs management
│   │   └── page.tsx                # User's bookmarked jobs
│   ├── layout.tsx                  # Root layout with theme provider
│   ├── page.tsx                    # Homepage with job listings
│   └── globals.css                 # Global styles and CSS variables
├── 📂 components/                   # Reusable UI components
│   ├── 📂 ui/                      # shadcn/ui component library
│   │   ├── button.tsx              # Button variants
│   │   ├── card.tsx                # Card layouts
│   │   ├── input.tsx               # Form inputs
│   │   ├── select.tsx              # Dropdown selects
│   │   └── [30+ more components]   # Complete UI kit
│   ├── header.tsx                  # Navigation header
│   ├── footer.tsx                  # Site footer
│   ├── job-card.tsx                # Job listing card component
│   ├── job-details-view.tsx        # Detailed job view
│   ├── job-filters.tsx             # Advanced filtering system
│   ├── job-stats.tsx               # Statistics dashboard
│   ├── theme-provider.tsx          # Theme context provider
│   └── theme-toggle.tsx            # Dark/Light mode toggle
├── 📂 lib/                         # Utility libraries
│   ├── prisma.ts                   # Database client configuration
│   └── utils.ts                    # Helper functions (cn, etc.)
├── 📂 hooks/                       # Custom React hooks
│   ├── use-mobile.ts               # Mobile detection hook
│   └── use-toast.ts                # Toast notification hook
├── 📂 prisma/                      # Database schema & migrations
│   └── schema.prisma               # Database models and relations
├── 📂 public/                      # Static assets
├── 📂 styles/                      # Additional stylesheets
│   └── globals.css                 # Base styles
├── package.json                    # Dependencies and scripts
├── tailwind.config.js              # Tailwind CSS configuration
├── tsconfig.json                   # TypeScript configuration
└── next.config.mjs                 # Next.js configuration
```

### 🏗️ **Architecture Highlights**

- **App Router**: Leverages Next.js 14's latest routing system
- **Server Components**: Default server-side rendering for better performance
- **API Routes**: RESTful endpoints for job management
- **Component Library**: Consistent design system with shadcn/ui
- **Type Safety**: Full TypeScript coverage across the application
- **Database Layer**: Prisma ORM with MongoDB for type-safe database operations

## � API Documentation

### **GET /api/jobs**
Retrieve jobs with advanced filtering and sorting capabilities.

**Query Parameters:**
| Parameter | Type | Description | Example |
|-----------|------|-------------|---------|
| `search` | string | Search across title, company, description | `developer` |
| `location` | string | Filter by location (partial match) | `New York` |
| `type` | string | Job type filter | `REMOTE`, `ONSITE`, `HYBRID` |
| `category` | string | Job category filter | `ENGINEERING`, `DESIGN` |
| `experience` | string | Experience level filter | `SENIOR`, `MID` |
| `salaryRange` | string | Salary range filter | `50000-100000` |
| `sortBy` | string | Sort order | `newest`, `oldest`, `company`, `title`, `views` |

**Example Request:**
```bash
GET /api/jobs?search=frontend&location=SF&type=REMOTE&category=ENGINEERING&sortBy=newest
```

**Response:**
```json
[
  {
    "id": "507f1f77bcf86cd799439011",
    "title": "Senior Frontend Developer",
    "company": "TechCorp",
    "location": "San Francisco, CA",
    "type": "REMOTE",
    "category": "ENGINEERING",
    "experience": "SENIOR",
    "description": "We are looking for...",
    "requirements": "5+ years React experience...",
    "benefits": "Health, dental, vision...",
    "salaryMin": 120000,
    "salaryMax": 180000,
    "companySize": "51-200",
    "applicationUrl": "https://company.com/apply",
    "views": 156,
    "postedAt": "2024-01-15T10:30:00Z",
    "isActive": true
  }
]
```

### **POST /api/jobs**
Create a new job listing with comprehensive validation.

**Request Body:**
```json
{
  "title": "Senior Frontend Developer",
  "company": "TechCorp",
  "location": "San Francisco, CA",
  "type": "REMOTE",
  "category": "ENGINEERING",
  "experience": "SENIOR",
  "description": "<p>We are looking for an experienced frontend developer...</p>",
  "requirements": "- 5+ years of React experience\n- TypeScript proficiency",
  "benefits": "- Health insurance\n- 401k matching\n- Flexible PTO",
  "salaryMin": 120000,
  "salaryMax": 180000,
  "companySize": "51-200",
  "applicationUrl": "https://company.com/careers/123"
}
```

**Response:**
```json
{
  "id": "507f1f77bcf86cd799439011",
  "message": "Job created successfully"
}
```

### **GET /api/jobs/stats**
Retrieve comprehensive job market statistics.

**Response:**
```json
{
  "totalJobs": 1247,
  "jobsByType": {
    "REMOTE": 623,
    "ONSITE": 312,
    "HYBRID": 312
  },
  "jobsByCategory": {
    "ENGINEERING": 445,
    "DESIGN": 187,
    "MARKETING": 156,
    "SALES": 134,
    "PRODUCT": 123,
    "DATA": 89,
    "FINANCE": 67,
    "HR": 46
  },
  "topLocations": [
    { "location": "San Francisco, CA", "count": 234 },
    { "location": "New York, NY", "count": 189 },
    { "location": "Austin, TX", "count": 123 },
    { "location": "Seattle, WA", "count": 98 },
    { "location": "Boston, MA", "count": 76 }
  ]
}
```

### **Error Responses**
All endpoints return consistent error responses:

```json
{
  "error": "Error message description",
  "code": "ERROR_CODE",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

**Common HTTP Status Codes:**
- `200` - Success
- `400` - Bad Request (validation errors)
- `404` - Resource not found
- `500` - Internal server error

## 🗄️ Database Schema

The application uses **MongoDB** with **Prisma ORM** for type-safe database operations.

### **Job Model**
```prisma
model Job {
  id             String          @id @default(auto()) @map("_id") @db.ObjectId
  title          String          // Job title
  company        String          // Company name
  location       String          // Job location
  type           JobType         // REMOTE | ONSITE | HYBRID
  category       JobCategory     // ENGINEERING | DESIGN | etc.
  description    String          // HTML formatted description
  requirements   String?         // Job requirements (optional)
  benefits       String?         // Company benefits (optional)
  salaryMin      Int?            // Minimum salary (optional)
  salaryMax      Int?            // Maximum salary (optional)
  experience     ExperienceLevel // ENTRY | MID | SENIOR | etc.
  companyLogo    String?         // Company logo URL (optional)
  companySize    String?         // Company size range (optional)
  applicationUrl String?         // Application URL (optional)
  isActive       Boolean         @default(true)
  views          Int             @default(0)
  postedAt       DateTime        @default(now())
  createdAt      DateTime        @default(now())
  updatedAt      DateTime        @updatedAt
}
```

### **Enums**
```prisma
enum JobType {
  REMOTE    // Fully remote position
  ONSITE    // Office-based position
  HYBRID    // Mix of remote and office
}

enum JobCategory {
  ENGINEERING      // Software development roles
  DESIGN          // UI/UX and design roles
  MARKETING       // Marketing and growth roles
  SALES           // Sales and business development
  PRODUCT         // Product management roles
  DATA            // Data science and analytics
  FINANCE         // Finance and accounting
  HR              // Human resources
  OPERATIONS      // Operations and logistics
  CUSTOMER_SUCCESS // Customer support roles
  OTHER           // Miscellaneous roles
}

enum ExperienceLevel {
  ENTRY       // 0-2 years
  MID         // 2-5 years
  SENIOR      // 5-8 years
  LEAD        // 8+ years with leadership
  EXECUTIVE   // C-level and director roles
}
```

### **Database Operations**
- **CRUD Operations**: Full create, read, update, delete support
- **Advanced Filtering**: Text search, multiple filters, sorting
- **Aggregations**: Statistics and grouping operations
- **Indexing**: Optimized queries for search and filtering
- **Validation**: Schema-level and application-level validation

## 🚀 Deployment

### **Vercel (Recommended)**
The application is optimized for Vercel deployment with zero configuration.

```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Deploy to Vercel
vercel

# 3. Set environment variables in Vercel dashboard
# - DATABASE_URL
# - NEXT_PUBLIC_APP_URL (optional)
```

**Deployment Steps:**
1. Push code to GitHub/GitLab/Bitbucket
2. Connect repository to [Vercel](https://vercel.com)
3. Add environment variables in project settings
4. Deploy automatically on every push

### **Other Platforms**

**Netlify:**
```bash
# Build command
npm run build

# Publish directory
out
```

**Railway:**
```bash
# Automatic deployment with railway.json
railway up
```

**Docker:**
```dockerfile
# Dockerfile included for containerized deployment
docker build -t jobboard .
docker run -p 3000:3000 jobboard
```

### **Environment Variables**
```env
# Required
DATABASE_URL="mongodb+srv://user:pass@cluster.mongodb.net/jobboard"

# Optional
NEXT_PUBLIC_APP_URL="https://your-domain.com"
MONGODB_DB_NAME="jobboard"
```

## 🧪 Testing Guide

### **Testing Checklist**
- [ ] Job listings, search, and filtering functionality
- [ ] Individual job pages with bookmark/sharing features
- [ ] Job posting form with rich text editor
- [ ] Bookmark persistence and management
- [ ] Theme toggle and responsive design

### **Performance Testing**
```bash
# Build and test performance
npm run build && npm run start
npx lighthouse http://localhost:3000 --view
```

### **API Testing**
```bash
# Test job creation
curl -X POST http://localhost:3000/api/jobs \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Job","company":"Test Co","location":"Remote","type":"REMOTE","category":"ENGINEERING","experience":"MID","description":"Test description"}'

# Test job filtering
curl "http://localhost:3000/api/jobs?search=developer&type=REMOTE"

# Test statistics
curl http://localhost:3000/api/jobs/stats
```

## ⚡ Performance & Security

### **Performance Features**
- **Server-Side Rendering** with Next.js for faster page loads
- **Code Splitting** and lazy loading for optimal bundle size
- **Database Optimization** with Prisma and proper indexing
- **Caching Strategies** for browser and CDN performance

### **Security Features**
- **Input Validation** with Zod schemas and sanitization
- **XSS/CSRF Protection** through React and Next.js built-ins
- **Database Security** with Prisma ORM preventing injection attacks
- **Environment Variables** for secure configuration

## 📱 Mobile & Accessibility

- **Mobile-First Design**: Responsive across all device sizes
- **WCAG 2.1 Compliant**: Semantic HTML, ARIA labels, keyboard navigation
- **Touch-Friendly**: Optimized for mobile interaction
- **Progressive Enhancement**: Core functionality works without JavaScript

## 🛠️ Development Commands

```bash
# Development
npm run dev                    # Start development server
npx prisma studio             # Database GUI
npx prisma generate           # Generate Prisma client

# Production
npm run build                 # Create production build
npm run start                 # Start production server
```

## 🤝 Contributing

We welcome contributions to make this job board even better! Here's how you can help:

### **Getting Started**
1. **Fork** the repository
2. **Clone** your fork locally
3. **Create** a feature branch: `git checkout -b feature/amazing-feature`
4. **Install** dependencies: `npm install`
5. **Set up** your environment variables
6. **Start** development: `npm run dev`

### **Development Guidelines**
- **Code Style**: Follow existing patterns and TypeScript conventions
- **Components**: Use shadcn/ui components when possible
- **Styling**: Prefer Tailwind CSS classes over custom CSS
- **Testing**: Test your changes thoroughly across different devices
- **Documentation**: Update README if adding new features

### **Pull Request Process**
1. **Update** documentation for any new features
2. **Test** your changes thoroughly
3. **Commit** with descriptive messages
4. **Push** to your feature branch
5. **Create** a detailed pull request

### **Feature Roadmap**
- [ ] User Authentication & Profiles
- [ ] Email Notifications & Job Alerts  
- [ ] Company Profiles & Pages
- [ ] Application Tracking System
- [ ] Advanced Analytics Dashboard
- [ ] Real-time Updates & Notifications

## 📄 License

This project is licensed under the **MIT License**.

- ✅ Commercial use, modification, and distribution allowed
- ⚠️ No warranty provided, attribution required

## 📞 Support

- 📖 **Documentation**: Check this README first
- 🐛 **Issues**: Report bugs via GitHub Issues
- 💡 **Feature Requests**: Use GitHub Issues for suggestions

## 🙏 Built With

- [**Next.js**](https://nextjs.org/) - React framework for production
- [**Prisma**](https://prisma.io/) - Type-safe database ORM
- [**MongoDB**](https://mongodb.com/) - Document database
- [**Tailwind CSS**](https://tailwindcss.com/) - Utility-first CSS framework
- [**shadcn/ui**](https://ui.shadcn.com/) - Component library

---

<div align="center">

**⭐ Star this repository if you found it helpful!**

[Report Bug](https://github.com/yourusername/job-board-app/issues) · [Request Feature](https://github.com/yourusername/job-board-app/issues) · [Contribute](https://github.com/yourusername/job-board-app/pulls)

</div>
