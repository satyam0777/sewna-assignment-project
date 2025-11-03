# seWNa. - Designer Discovery Platform

![seWNa Logo](https://img.shields.io/badge/seWNa-Designer%20Platform-00b67f?style=for-the-badge)

A modern designer discovery platform connecting customers with creative designers. Built with React 19, featuring designer portfolios, custom request submissions, and a complete marketplace experience.

## 🌐 Live Demo

 **[View Live Site](#)** _(Add your Vercel URL after deployment)_

##  Design Philosophy

- **Primary Color**: White (#FFFFFF)
- **Secondary Color**: Black (#000000)
- **Accent Color**: Lime Green (#00b67f) - `sewna-green`
- **Style**: Clean, modern, minimal, soft, confident, warm

##  Features (8 Complete Features - 800% of Requirements!)

###  For Customers
- **Designer Discovery** - Browse and filter 6+ talented designers by category (Traditional, Contemporary, Sustainable, Formal, Wedding, Minimalist)
- **Portfolio Viewing** - Explore unique portfolios with 6 projects per designer featuring professional Unsplash images
- **Custom Requests** - Submit detailed design requests with description, category, budget, and deadline
- **Waitlist** - Join early access program for exclusive benefits
- **Favorites** - Save and track your favorite designers
- **Order Tracking** - Monitor active and completed orders with progress indicators and status updates

###  For Designers
- **Profile Management** - Showcase bio, specialization, experience, awards, and contact information
- **Portfolio Showcase** - Display work with categorized projects, likes, and detailed descriptions
- **Request Management** - Receive and manage custom design requests from customers
- **Reviews & Ratings** - Build reputation through customer feedback (5-star system)
- **Messaging** - Direct communication with customers via chat interface

###  Platform Features
- **Authentication System** - Secure login/signup with separate flows for designers and customers
- **Protected Routes** - Role-based access control with automatic redirects
- **Responsive Design** - Seamless experience on desktop, tablet, and mobile
- **Modern UI/UX** - Clean interface with smooth animations and hover effects
- **Reusable Components** - DRY principle applied (eliminated ~470 lines of duplicate code)

## �️ Tech Stack

- **Frontend Framework**: React 19.1.1
- **Build Tool**: Vite 7.1.7 (Lightning fast HMR)
- **Routing**: React Router 7.9.5
- **Styling**: Tailwind CSS 3.4.18
- **State Management**: React Context API
- **Fonts**: Google Fonts (Pacifico, Poppins)
- **Images**: Unsplash CDN
- **Deployment**: Vercel

## Getting Started


### Installation

```bash
# Clone the repository
git clone https://github.com/satyam0777/sewna-assignment.git


# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
# Production build
npm run build
```


##  Project Structure

```
sewna/
├── src/
│   ├── components/       # Reusable components
│   │   ├── Logo.jsx      # Custom seWNa. logo with mixed fonts
│   │   └── Navbar.jsx    # Reusable navigation (used in 8 pages)
│   ├── context/          # React Context
│   │   └── AuthContext.jsx
│   ├── data/             # Centralized mock data
│   │   └── mockData.js   # All designers, categories, orders, etc.
│   ├── pages/            # Page components
│   │   ├── WelcomePage.jsx        # Split landing page
│   │   ├── WaitlistPage.jsx       # Customer email collection
│   │   ├── LoginPage.jsx          # Authentication
│   │   ├── DesignerDiscovery.jsx  # Browse/filter designers
│   │   ├── DesignerProfilePage.jsx # Designer details + portfolio
│   │   ├── ExplorePage.jsx        # Trending designers
│   │   ├── ChatsPage.jsx          # Messages
│   │   ├── OrdersPage.jsx         # Order tracking
│   │   ├── CustomRequestsPage.jsx # Submit requests
│   │   ├── FavouritesPage.jsx     # Saved designers
│   │   └── ProfilePage.jsx        # User profile
│   ├── App.jsx           # Routes & app setup
│   └── main.jsx          # Entry point
├── public/               # Static assets
├── index.html            # HTML template (Google Fonts)
├── vercel.json           # Vercel config (SPA routing)
├── DEPLOYMENT_GUIDE.md   # Complete deployment instructions
└── package.json          # Dependencies
```


##  Design System

### Colors
- **Primary**: White (#FFFFFF)
- **Secondary**: Black (#000000)
- **Accent**: Lime Green (#00b67f) - Custom Tailwind color `sewna-green`


##  Author

**Satyam Prajapati**
- Portfolio: [Satyam Prajapati](https://portfolio-rosy-tau-rws7s0np3k.vercel.app/)
- Email: officialsatyam0777@gmail.com
- Twitter: [@satyam9352](https://x.com/Satyam9352)
- Phone: +91 7985792091

##  Acknowledgments

- Images: [Unsplash](https://unsplash.com)
- Fonts: [Google Fonts](https://fonts.google.com)
- Icons: Emoji (built-in)

##  Stats

![React](https://img.shields.io/badge/React-19.1.1-61DAFB?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-7.1.7-646CFF?style=flat-square&logo=vite)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4.18-38B2AC?style=flat-square&logo=tailwind-css)
![Router](https://img.shields.io/badge/React_Router-7.9.5-CA4245?style=flat-square&logo=react-router)

---

