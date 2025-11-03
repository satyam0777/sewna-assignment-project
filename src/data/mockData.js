// Mock data for the application
// TODO: Replace with real API calls later

export const designers = [
  {
    id: 1,
    name: "Satyam Prajapati",
    specialty: "Web Designer & Developer",
    rating: 5.0,
    projects: 45,
    location: "India",
    image: "💻",
    avatar: "💻",
    bio: "Creating modern, responsive web applications with focus on user experience and clean design.",
    portfolio: ["Web Design", "React Development", "UI/UX"],
    priceRange: "₹₹",
    reviews: 45
  },
  {
    id: 2,
    name: "Arjun Mehta",
    specialty: "Contemporary Fashion",
    rating: 4.8,
    projects: 93,
    location: "Delhi, India",
    image: "🎨",
    avatar: "🎨",
    bio: "Creating bold, contemporary designs that blend streetwear with haute couture.",
    portfolio: ["Jackets", "Shirts", "Fusion Wear"],
    priceRange: "₹₹",
    reviews: 78
  },
  {
    id: 3,
    name: "Ananya",
    specialty: "Sustainable Fashion",
    rating: 5.0,
    projects: 156,
    location: "Bangalore, India",
    image: "🌿",
    avatar: "🌿",
    bio: "Eco-conscious designer focused on sustainable fabrics and ethical production.",
    portfolio: ["Organic Cotton", "Hemp Wear", "Upcycled Fashion"],
    priceRange: "₹₹₹",
    reviews: 89
  },
  {
    id: 4,
    name: "Vikram Singh",
    specialty: "Men's Formal",
    rating: 4.7,
    projects: 201,
    location: "Jaipur, India",
    image: "👔",
    avatar: "👔",
    bio: "Master tailor specializing in bespoke suits and formal menswear.",
    portfolio: ["Suits", "Blazers", "Formal Shirts"],
    priceRange: "₹₹₹₹",
    reviews: 156
  },
  {
    id: 5,
    name: "Meera Reddy",
    specialty: "Wedding Couture",
    rating: 4.9,
    projects: 88,
    location: "Hyderabad, India",
    image: "💍",
    avatar: "💍",
    bio: "Creating dream wedding outfits with exquisite detail and craftsmanship.",
    portfolio: ["Bridal Gowns", "Reception Wear", "Mehendi Outfits"],
    priceRange: "₹₹₹₹",
    reviews: 72
  },
  {
    id: 6,
    name: "Kabir Khan",
    specialty: "Minimalist Design",
    rating: 4.8,
    projects: 112,
    location: "Pune, India",
    image: "⚪",
    avatar: "⚪",
    bio: "Clean lines, minimal aesthetics, maximum impact. Less is more.",
    portfolio: ["Basics", "Everyday Wear", "Office Attire"],
    priceRange: "₹₹",
    reviews: 95
  }
];

export const categories = [
  { id: 'all', label: 'All Designers' },
  { id: 'traditional', label: 'Traditional' },
  { id: 'contemporary', label: 'Contemporary' },
  { id: 'sustainable', label: 'Sustainable' },
  { id: 'formal', label: 'Formal' },
  { id: 'wedding', label: 'Wedding' }
];

export const conversations = [
  { 
    id: 1, 
    designer: "Satyam Prajapati", 
    lastMessage: "Sure! I can help you with that design.",
    time: "2m ago",
    unread: 2,
    avatar: "💻"
  },
  { 
    id: 2, 
    designer: "Arjun Mehta", 
    lastMessage: "The fabric samples are ready for review.",
    time: "1h ago",
    unread: 0,
    avatar: "🎨"
  },
  { 
    id: 3, 
    designer: "Ananya", 
    lastMessage: "I've updated the measurements.",
    time: "3h ago",
    unread: 1,
    avatar: "🌿"
  },
  { 
    id: 4, 
    designer: "Vikram Singh", 
    lastMessage: "Your order is ready for pickup!",
    time: "1d ago",
    unread: 0,
    avatar: "👔"
  }
];

export const activeOrders = [
  { 
    id: 1, 
    designer: "Meera Reddy", 
    item: "Custom Wedding Lehenga", 
    status: "In Progress",
    progress: 65,
    dueDate: "Nov 15, 2025",
    amount: "₹25,000",
    avatar: "💍"
  },
  { 
    id: 2, 
    designer: "Arjun Mehta", 
    item: "UI/UX Design for Mobile App", 
    status: "Designing",
    progress: 30,
    dueDate: "Nov 20, 2025",
    amount: "₹12,000",
    avatar: "🎨"
  },
];

export const completedOrders = [
  { 
    id: 3, 
    designer: "Satyam Prajapati", 
    item: "Portfolio Website", 
    completedDate: "Oct 28, 2025",
    amount: "₹8,500",
    rating: 5,
    avatar: "💻"
  },
  { 
    id: 4, 
    designer: "Vikram Singh", 
    item: "React Dashboard Application", 
    completedDate: "Oct 15, 2025",
    amount: "₹35,000",
    rating: 5,
    avatar: "👔"
  },
];

export const customRequests = [
  {
    id: 1,
    title: "Traditional Saree with Modern Twist",
    designer: "Ananya Iyer",
    status: "Accepted",
    date: "Oct 25, 2025",
    budget: "₹8,000 - ₹12,000",
    description: "Looking for a silk saree with contemporary embroidery patterns.",
    avatar: "🌿"
  },
  {
    id: 2,
    title: "Minimalist Business Suit",
    designer: "-",
    status: "Pending",
    date: "Oct 28, 2025",
    budget: "₹15,000 - ₹20,000",
    description: "Need a custom-tailored suit for corporate events.",
    avatar: "📝"
  },
  {
    id: 3,
    title: "Sustainable Summer Collection",
    designer: "Kabir Khan",
    status: "In Discussion",
    date: "Oct 30, 2025",
    budget: "₹5,000 - ₹8,000",
    description: "Eco-friendly cotton pieces for everyday wear.",
    avatar: "⚪"
  }
];

export const recentProjects = [
  { id: 1, title: "E-Commerce Platform", designer: "Satyam Prajapati", image: "💻", likes: 234 },
  { id: 2, title: "Summer Collection 2025", designer: "Arjun Mehta", image: "🎨", likes: 189 },
  { id: 3, title: "Eco-Friendly Basics", designer: "Ananya Iyer", image: "🌿", likes: 312 },
  { id: 4, title: "Formal Blazer Series", designer: "Vikram Singh", image: "👔", likes: 156 }
];
