import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

const DesignerProfilePage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('portfolio');
  const [isFavourite, setIsFavourite] = useState(false);

  // Get designer data from navigation state
  const designer = location.state?.designer || {
    id: 1,
    name: "Satyam Prajapati",
    specialty: "Web Designer & Developer",
    rating: 5.0,
    projects: 15,
    location: "India",
    image: "",
    bio: "Creating modern, responsive web applications with focus on user experience and clean design.",
    portfolio: ["Web Design", "React Development", "Full-Stack Projects"],
    priceRange: "₹₹"
  };

  // Portfolio items for each designer - unique to each one
  const getPortfolioItems = () => {
    switch(designer.id) {
      case 1:
        return [
          { id: 1, title: "VetCare-Veterinary Telemedicine Platform", category: "Web Design", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop", likes: 234, description: "Vetcare medicine platform connecting farmers with veterinary doctors featuring appointment booking, video consultations, and payment processing" },
          { id: 2, title: "Portfolio Website", category: "Web Design", image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop", likes: 189, description: "Modern portfolio showcasing creative work" },
          { id: 3, title: "Dashboard UI", category: "UI/UX", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop", likes: 156, description: "Admin dashboard with data visualization" },
          { id: 4, title: "Mobile App Design", category: "UI/UX", image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop", likes: 298, description: "Clean mobile application interface" },
          { id: 5, title: "Landing Page", category: "Web Design", image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&h=400&fit=crop", likes: 167, description: "High-converting landing page" },
          { id: 6, title: "React Components", category: "Development", image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop", likes: 201, description: "Reusable component library" }
        ];
      case 2:
        return [
          { id: 1, title: "Urban Streetwear Collection", category: "Contemporary", image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&h=400&fit=crop", likes: 312, description: "Bold streetwear designs" },
          { id: 2, title: "Designer Jackets", category: "Outerwear", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=400&fit=crop", likes: 245, description: "Premium contemporary jackets" },
          { id: 3, title: "Fusion Wear Line", category: "Fusion", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&h=400&fit=crop", likes: 198, description: "East meets West fashion" },
          { id: 4, title: "Casual Shirts", category: "Contemporary", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=400&fit=crop", likes: 167, description: "Stylish everyday wear" },
          { id: 5, title: "Accessories Collection", category: "Accessories", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=400&fit=crop", likes: 134, description: "Modern fashion accessories" },
          { id: 6, title: "Summer Collection 2025", category: "Seasonal", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&h=400&fit=crop", likes: 289, description: "Light summer outfits" }
        ];
      case 3:
        return [
          { id: 1, title: "Organic Cotton Range", category: "Sustainable", image: "https://images.unsplash.com/photo-1558769132-cb1aea1c8fbb?w=600&h=400&fit=crop", likes: 421, description: "100% organic cotton line" },
          { id: 2, title: "Upcycled Fashion", category: "Eco-Friendly", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=400&fit=crop", likes: 356, description: "Sustainable recycled materials" },
          { id: 3, title: "Hemp Wear Collection", category: "Natural Fabrics", image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=400&fit=crop", likes: 278, description: "Eco-conscious hemp clothing" },
          { id: 4, title: "Zero-Waste Designs", category: "Sustainable", image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&h=400&fit=crop", likes: 392, description: "Minimal environmental impact" },
          { id: 5, title: "Natural Dye Collection", category: "Eco-Friendly", image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=400&fit=crop", likes: 234, description: "Naturally dyed fabrics" },
          { id: 6, title: "Sustainable Accessories", category: "Accessories", image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&h=400&fit=crop", likes: 189, description: "Eco-friendly accessories" }
        ];
      case 4:
        return [
          { id: 1, title: "Bespoke Suits", category: "Formal", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=400&fit=crop", likes: 567, description: "Custom-tailored formal suits" },
          { id: 2, title: "Wedding Suits", category: "Wedding", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop", likes: 489, description: "Premium wedding suits" },
          { id: 3, title: "Business Blazers", category: "Corporate", image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=600&h=400&fit=crop", likes: 378, description: "Professional blazers" },
          { id: 4, title: "Formal Shirts", category: "Formal", image: "https://images.unsplash.com/photo-1602810319428-019690571b5b?w=600&h=400&fit=crop", likes: 298, description: "High-quality formal shirts" },
          { id: 5, title: "Three-Piece Suits", category: "Premium", image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=600&h=400&fit=crop", likes: 412, description: "Elegant three-piece suits" },
          { id: 6, title: "Tuxedo Collection", category: "Luxury", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=400&fit=crop", likes: 534, description: "Luxury tuxedos" }
        ];
      case 5:
        return [
          { id: 1, title: "Bridal Lehenga Collection", category: "Bridal", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=400&fit=crop", likes: 678, description: "Exquisite bridal lehengas" },
          { id: 2, title: "Wedding Gowns", category: "Bridal", image: "https://images.unsplash.com/photo-1519657337289-077653f724ed?w=600&h=400&fit=crop", likes: 589, description: "Dream wedding gowns" },
          { id: 3, title: "Reception Wear", category: "Wedding", image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&h=400&fit=crop", likes: 456, description: "Elegant reception outfits" },
          { id: 4, title: "Mehendi Outfits", category: "Pre-Wedding", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&h=400&fit=crop", likes: 398, description: "Beautiful mehendi attire" },
          { id: 5, title: "Sangeet Collection", category: "Pre-Wedding", image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&h=400&fit=crop", likes: 512, description: "Vibrant sangeet outfits" },
          { id: 6, title: "Bridal Accessories", category: "Accessories", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=400&fit=crop", likes: 423, description: "Stunning bridal jewelry" }
        ];
      case 6:
        return [
          { id: 1, title: "Minimalist Basics", category: "Basics", image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&h=400&fit=crop", likes: 267, description: "Clean everyday wear" },
          { id: 2, title: "Office Attire", category: "Professional", image: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=600&h=400&fit=crop", likes: 234, description: "Minimal professional clothing" },
          { id: 3, title: "Monochrome Line", category: "Minimalist", image: "https://images.unsplash.com/photo-1483118714900-540cf339fd46?w=600&h=400&fit=crop", likes: 198, description: "Black and white collection" },
          { id: 4, title: "Essential Wardrobe", category: "Basics", image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&h=400&fit=crop", likes: 312, description: "Timeless essentials" },
          { id: 5, title: "Clean Lines Collection", category: "Minimalist", image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&h=400&fit=crop", likes: 189, description: "Geometric designs" },
          { id: 6, title: "Neutral Palette", category: "Everyday", image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=400&fit=crop", likes: 245, description: "Neutral-toned clothing" }
        ];
      default:
        return [
          { id: 1, title: "Sample Work 1", category: "General", image: "", likes: 100, description: "Sample portfolio item" }
        ];
    }
  };

  const portfolioItems = getPortfolioItems();

  const reviews = [
    {
      id: 1,
      customerName: "Rahul Verma",
      rating: 5,
      date: "Oct 28, 2025",
      comment: "Excellent work! The website design exceeded expectations. Very professional and delivered on time.",
      avatar: ""
    },
    {
      id: 2,
      customerName: "Anjali Sharma",
      rating: 5,
      date: "Oct 15, 2025",
      comment: "Great developer! Built a responsive web app exactly as I wanted. Highly recommended!",
      avatar: ""
    },
    {
      id: 3,
      customerName: "Vikram Singh",
      rating: 5,
      date: "Oct 5, 2025",
      comment: "Amazing UI/UX skills. The design is clean and modern. Will work with again!",
      avatar: ""
    }
  ];

  const designerInfo = {
    experience: "1+ years",
    completedOrders: 45,
    responseTime: "Within 24 hours",
    languages: ["Hindi", "English"],
    specializations: ["Web Development", "React.js", "UI/UX Design", "Responsive Design"],
    awards: ["Best Web Design 2024", "Top Developer Award 2023"],
    socialLinks: {
      instagram: "@satyam0777",
      website: "satyamprajapati.dev",
      portfolio: "https://portfolio-rosy-tau-rws7s0np3k.vercel.app/"
    },
    contact: {
      phone: "+91 7985792091",
      email: "officialsatyam0777@gmail.com"
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="bg-gradient-to-r from-sewna-green to-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-8 py-16">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-white/90 hover:text-white mb-8 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m7 7l-7-7 7-7"/>
            </svg>
            Back to Designers
          </button>

          <div className="flex items-start gap-8">
            <div className="w-32 h-32 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-7xl">
              {designer.image}
            </div>

            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-4xl font-bold mb-2">{designer.name}</h1>
                  <p className="text-xl text-white/90 mb-4">{designer.specialty}</p>
                  <p className="text-white/80 max-w-2xl leading-relaxed">{designer.bio}</p>
                </div>
                <button 
                  onClick={() => setIsFavourite(!isFavourite)}
                  className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all"
                >
                  <span className={`text-2xl ${isFavourite ? 'text-red-400' : 'text-white'}`}>
                    {isFavourite ? '' : ''}
                  </span>
                </button>
              </div>

              <div className="flex gap-8 mt-6">
                <div className="flex items-center gap-2">
                  <span className="text-3xl"></span>
                  <div>
                    <div className="text-2xl font-bold">{designer.rating}</div>
                    <div className="text-sm text-white/70">Rating</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-3xl"></span>
                  <div>
                    <div className="text-2xl font-bold">{designer.projects}</div>
                    <div className="text-sm text-white/70">Projects</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-3xl"></span>
                  <div>
                    <div className="text-lg font-semibold">{designer.location}</div>
                    <div className="text-sm text-white/70">Location</div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-8">
                <button 
                  onClick={() => navigate('/chats')}
                  className="px-8 py-3 bg-white text-sewna-green rounded-xl font-semibold hover:bg-white/90 transition-all shadow-lg"
                >
                   Message Designer
                </button>
                <button className="px-8 py-3 bg-white/20 backdrop-blur-sm text-white rounded-xl font-semibold hover:bg-white/30 transition-all">
                   Request Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border-b border-gray-200 sticky top-[73px] z-40">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab('portfolio')}
              className={`py-4 px-2 font-semibold text-sm border-b-2 transition-colors ${
                activeTab === 'portfolio' ? 'border-sewna-green text-sewna-green' : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Portfolio
            </button>
            <button
              onClick={() => setActiveTab('about')}
              className={`py-4 px-2 font-semibold text-sm border-b-2 transition-colors ${
                activeTab === 'about' ? 'border-sewna-green text-sewna-green' : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              About
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`py-4 px-2 font-semibold text-sm border-b-2 transition-colors ${
                activeTab === 'reviews' ? 'border-sewna-green text-sewna-green' : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Reviews ({reviews.length})
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-12">
        {activeTab === 'portfolio' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Portfolio</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {portfolioItems.map(item => (
                <div key={item.id} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all overflow-hidden group cursor-pointer">
                  <div className="h-64 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-1">{item.title}</h3>
                        <span className="text-xs font-semibold text-sewna-green bg-sewna-green/10 px-3 py-1 rounded-full">
                          {item.category}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-600">
                        <span className="text-red-500">❤</span>
                        <span className="text-sm font-semibold">{item.likes}</span>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm line-clamp-2">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'about' && (
          <div className="max-w-4xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">About {designer.name}</h2>
            
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-md p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Biography</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  {designer.bio}
                </p>
                <p className="text-gray-700 leading-relaxed">
                  With over {designerInfo.experience} of experience in web development, I specialize in creating modern, 
                  responsive web applications using React and other cutting-edge technologies. I'm passionate about building 
                  user-friendly interfaces and delivering high-quality solutions that exceed client expectations.
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-md p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl"></span>
                    <div>
                      <div className="text-sm text-gray-600">Phone</div>
                      <a href={`tel:${designerInfo.contact.phone}`} className="text-lg font-semibold text-sewna-green hover:underline">
                        {designerInfo.contact.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl"></span>
                    <div>
                      <div className="text-sm text-gray-600">Email</div>
                      <a href={`mailto:${designerInfo.contact.email}`} className="text-lg font-semibold text-sewna-green hover:underline">
                        {designerInfo.contact.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-md p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Professional Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Experience</div>
                    <div className="text-lg font-semibold text-gray-900">{designerInfo.experience}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Completed Orders</div>
                    <div className="text-lg font-semibold text-gray-900">{designerInfo.completedOrders}+</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Response Time</div>
                    <div className="text-lg font-semibold text-gray-900">{designerInfo.responseTime}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Languages</div>
                    <div className="text-lg font-semibold text-gray-900">{designerInfo.languages.join(', ')}</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-md p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Specializations</h3>
                <div className="flex flex-wrap gap-3">
                  {designerInfo.specializations.map((spec, index) => (
                    <span key={index} className="px-4 py-2 bg-sewna-green/10 text-sewna-green rounded-full font-semibold text-sm">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-md p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Awards & Recognition</h3>
                <div className="space-y-3">
                  {designerInfo.awards.map((award, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <span className="text-2xl"></span>
                      <span className="text-gray-700">{award}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-md p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Connect Online</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl"></span>
                    <a 
                      href={designerInfo.socialLinks.portfolio}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sewna-green font-semibold hover:underline flex items-center gap-2"
                    >
                      View Complete Portfolio
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                      </svg>
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl"></span>
                    <span className="text-gray-700">{designerInfo.socialLinks.instagram}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl"></span>
                    <span className="text-gray-700">{designerInfo.socialLinks.website}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="max-w-4xl">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-900">Customer Reviews</h2>
              <div className="flex items-center gap-2">
                <span className="text-yellow-500 text-3xl"></span>
                <span className="text-3xl font-bold text-gray-900">{designer.rating}</span>
                <span className="text-gray-600">/ 5.0</span>
              </div>
            </div>

            <div className="space-y-6">
              {reviews.map(review => (
                <div key={review.id} className="bg-white rounded-2xl shadow-md p-6">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{review.avatar}</div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-bold text-gray-900">{review.customerName}</h4>
                          <p className="text-sm text-gray-600">{review.date}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className={`text-lg ${i < review.rating ? 'text-yellow-500' : 'text-gray-300'}`}>
                              
                            </span>
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-700 leading-relaxed">{review.comment}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DesignerProfilePage;
