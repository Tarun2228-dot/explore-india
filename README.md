# Explore India 🇮🇳

A production-ready nationwide tourism discovery and travel planning platform for exploring every corner of India.

## 🌟 Features

- **Complete Geographic Hierarchy**: Country → States/UTs → Districts → Cities → Destinations
- **36 States & Union Territories** with Telangana as the first fully launched state
- **12 Destination Categories**: Temples, Historical Monuments, Waterfalls, Lakes, Beaches, Mountains, Forests, Cultural Heritage, Adventure, Food, Hidden Gems, and more
- **Rich Destination Pages** with images, history, practical info, maps, nearby attractions, and travel tips
- **Interactive Maps** using Leaflet + OpenStreetMap with category-based markers
- **Advanced Search & Filters** with autocomplete, full-text search, and URL-persisted state
- **Travel Planner** for creating multi-day itineraries with route visualization
- **User Accounts** with favorites, saved itineraries, and preferences
- **Admin Dashboard** for content management without code changes
- **Verification System** for tracking information accuracy with source citations
- **Mobile-First Responsive Design** with premium Indian travel magazine aesthetic

## 🏗️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | Next.js 14 (App Router) + TypeScript |
| **Styling** | Tailwind CSS + Headless UI |
| **Database** | PostgreSQL + PostGIS |
| **ORM** | Prisma |
| **Maps** | Leaflet + React-Leaflet (OpenStreetMap) |
| **Auth** | NextAuth.js v5 |
| **Images** | Cloudinary / AWS S3 |
| **Search** | PostgreSQL Full-Text Search |
| **Deployment** | Vercel + Railway/Render |

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- PostgreSQL 15+ with PostGIS extension
- npm or yarn

### Installation

```bash
# Clone and install
cd explore-india
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your database URL and secrets

# Set up database
npm run db:generate
npm run db:migrate
npm run db:seed

# Start development server
npm run dev
```

Visit `http://localhost:3000` to see the application.

### Environment Variables

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/explore_india?schema=public"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-generate-with-openssl-rand-base64-32"

# OAuth (optional)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""

# Cloudinary (for images)
CLOUDINARY_CLOUD_NAME=""
CLOUDINARY_API_KEY=""
CLOUDINARY_API_SECRET=""
```

## 📁 Project Structure

```
explore-india/
├── prisma/
│   ├── schema.prisma          # Database schema
│   ├── seed.ts                # Main seed entry
│   └── seed/telangana.ts      # Telangana data (33 districts, 20+ destinations)
├── src/
│   ├── app/
│   │   ├── (public)/          # Public pages
│   │   │   ├── page.tsx       # Homepage
│   │   │   ├── explore/       # Explore page with map/list
│   │   │   ├── destinations/[slug]/  # Destination detail
│   │   │   ├── states/        # States listing & detail
│   │   │   ├── search/        # Search page
│   │   │   └── planner/       # Travel planner
│   │   ├── (auth)/            # Auth pages
│   │   ├── admin/             # Admin dashboard
│   │   └── api/               # API routes
│   ├── components/
│   │   ├── ui/                # Base UI components
│   │   ├── layout/            # Header, Footer, Navigation
│   │   ├── destinations/      # Destination cards, state cards
│   │   └── maps/              # Leaflet map components
│   ├── lib/
│   │   ├── db/                # Prisma client
│   │   ├── auth/              # NextAuth config
│   │   ├── utils/             # Helpers (cn, destination utils)
│   │   └── validations/       # Zod schemas
│   ├── hooks/                 # Custom React hooks
│   ├── types/                 # TypeScript types
│   └── styles/                # Global styles
├── public/                    # Static assets
└── tests/                     # E2E & unit tests
```

## 🗺️ Telangana - First Launch State

Telangana is fully implemented with:

- **33 Districts** (Adilabad, Hyderabad, Warangal, etc.)
- **20+ Destinations** across 12 categories:
  - 🕉️ **Temples**: Ramappa (UNESCO), Yadadri, Thousand Pillar, Bhadrachalam, Basara Saraswathi
  - 🏰 **Forts**: Golconda, Warangal, Bhongir
  - ⛪ **Religious**: Medak Cathedral
  - 💧 **Waterfalls**: Bogatha, Kuntala, Ethipothala, Mallela Theertham
  - 🏞️ **Lakes**: Laknavaram, Nagarjuna Sagar, Koilsagar
  - 🏔️ **Hills**: Ananthagiri Hills
  - 🌳 **Wildlife**: Pocharam Sanctuary
  - 💎 **Hidden Gems**: Mallela Theertham, Koilsagar Dam
- **Sample Itineraries**: 2-day heritage, 3-day Warangal, 5-day temple circuit, weekend waterfalls

## 🎨 Design System

### Color Palette (Indian Landscapes)
- **Saffron** `#FF9933` - Primary, energy, spirituality
- **Green** `#138808` - Nature, prosperity
- **Navy** `#0B1D3A` - Depth, trust, text
- **Gold** `#FFD700` - Divinity, highlights
- **Terracotta** `#C65D3A` - Earth, heritage
- **Teal** `#009688` - Water, tranquility

### Typography
- **Display**: Playfair Display (headings)
- **Body**: Inter (UI text)
- **Devanagari**: Noto Sans Devanagari
- **Telugu**: Noto Sans Telugu

## 🔌 API Endpoints

### Destinations
```
GET    /api/destinations              # List with filters
GET    /api/destinations/:slug        # Single destination
POST   /api/destinations              # Create (admin)
PATCH  /api/destinations/:slug        # Update (admin)
DELETE /api/destinations/:slug        # Delete (admin)
GET    /api/destinations/:slug/nearby # Nearby destinations
```

### Search
```
GET /api/search?q=query&filters...    # Full-text search
POST /api/search/suggestions          # Autocomplete
```

### States
```
GET /api/states                       # All states
GET /api/states/:slug                 # State with districts
```

### Auth
```
POST /api/auth/register               # Register
POST /api/auth/login                  # Login
POST /api/auth/logout                 # Logout
```

## 🛡️ Verification System

Every practical information field has a verification status:
- **VERIFIED** ✅ - Confirmed via official sources
- **UNVERIFIED** ⚠️ - Not yet confirmed
- **OUTDATED** 🔄 - Previously verified, may have changed
- **PENDING** ⏳ - Awaiting verification

Sources are tracked via `VerificationLog` with types:
- OFFICIAL_WEBSITE, GOVERNMENT_PORTAL, TOURISM_BOARD, UNESCO, ASI, FIELD_VISIT, USER_REPORT

## 🧪 Testing

```bash
# Unit tests
npm run test:unit

# E2E tests
npm run test

# Type checking
npx tsc --noEmit
```

## 🚀 Deployment

### Vercel (Frontend)
1. Connect GitHub repo to Vercel
2. Add environment variables
3. Deploy

### Database (Railway/Render/Neon)
1. Provision PostgreSQL with PostGIS
2. Run migrations: `npm run db:migrate`
3. Seed data: `npm run db:seed`

### Image Storage
Configure Cloudinary or AWS S3 in environment variables.

## 📋 Development Phases

| Phase | Duration | Focus |
|-------|----------|-------|
| 1 | Week 1-2 | Foundation (Next.js, DB, Auth, UI) |
| 2 | Week 3-4 | Geography & Destinations CRUD |
| 3 | Week 5-6 | Telangana Data Population |
| 4 | Week 7 | Search & Discovery |
| 5 | Week 8-9 | Travel Planner |
| 6 | Week 10 | User Features |
| 7 | Week 11-12 | Content & Polish |
| 8 | Week 13 | Launch Preparation |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

## 🙏 Acknowledgments

- **Telangana Tourism** for destination data
- **Archaeological Survey of India** for heritage info
- **UNESCO** for World Heritage data
- **OpenStreetMap** contributors for map data
- **Unsplash** photographers for placeholder images

---

**Built with ❤️ for Incredible India**

*Discover Every Corner of India*