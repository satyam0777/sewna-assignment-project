import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { designers, categories } from '../data/mockData';

const DesignerDiscovery = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDesigner, setSelectedDesigner] = useState(null);

  const handleConnect = (designer) => {
    setSelectedDesigner(designer);
  };

  const closeModal = () => {
    setSelectedDesigner(null);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="text-center py-16 px-6 max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold text-gray-900 mb-4 tracking-tight">
          Discover Your Perfect Designer
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          Browse our curated collection of talented designers, each bringing unique style and expertise to your project.
        </p>
      </section>

      {/* Filter Section */}
      <section className="bg-gray-50 border-y border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-3 flex-wrap justify-center">
            {categories.map(category => (
              <button
                key={category.id}
                className={`px-6 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-sewna-green text-white shadow-lg shadow-sewna-green/30'
                    : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-sewna-green hover:text-sewna-green'
                }`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Designers Grid */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {designers.map(designer => (
            <div 
              key={designer.id} 
              className="bg-white border-2 border-gray-100 rounded-2xl overflow-hidden transition-all duration-400 hover:border-sewna-green hover:-translate-y-2 hover:shadow-xl hover:shadow-sewna-green/10"
            >
              {/* Designer Image */}
              <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center border-b-2 border-gray-100">
                <span className="text-7xl">{designer.image}</span>
              </div>
              
              {/* Designer Info */}
              <div className="p-6 flex flex-col gap-4">
                {/* Header with rating */}
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-bold text-gray-900">{designer.name}</h3>
                  <div className="flex items-center gap-1 bg-gray-50 px-3 py-1.5 rounded-full">
                    <span className="text-yellow-500">★</span>
                    <span className="font-semibold text-sm text-gray-900">{designer.rating}</span>
                  </div>
                </div>
                
                <p className="text-sewna-green font-semibold text-sm">{designer.specialty}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{designer.bio}</p>
                
                {/* Stats */}
                <div className="flex flex-col gap-2 py-4 border-t border-b border-gray-100">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span>📍</span>
                    <span>{designer.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span>🎯</span>
                    <span>{designer.projects} Projects</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span>💰</span>
                    <span>{designer.priceRange}</span>
                  </div>
                </div>
                
                {/* Portfolio Tags */}
                <div className="flex flex-wrap gap-2">
                  {designer.portfolio.slice(0, 3).map((item, index) => (
                    <span 
                      key={index} 
                      className="bg-gray-50 text-gray-700 px-3 py-1.5 rounded-full text-xs font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                
                {/* Connect Button */}
                <button 
                  className="w-full mt-2 bg-sewna-green text-white py-3 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:bg-sewna-green/90 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-sewna-green/30 transition-all duration-300"
                  onClick={() => navigate(`/designer/${designer.id}`, { state: { designer } })}
                >
                  View Profile
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14m-7-7l7 7-7 7"/>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Connection Modal */}
      {selectedDesigner && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-6 animate-fadeIn"
          onClick={closeModal}
        >
          <div 
            className="bg-white rounded-3xl max-w-md w-full p-8 relative animate-slideUp max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button 
              className="absolute top-6 right-6 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-all duration-300 hover:rotate-90"
              onClick={closeModal}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
            
            {/* Designer Image */}
            <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-5xl">{selectedDesigner.image}</span>
            </div>
            
            <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">
              Connect with {selectedDesigner.name}
            </h2>
            <p className="text-center text-sewna-green font-semibold mb-8">{selectedDesigner.specialty}</p>
            
            {/* Connection Form */}
            <form className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="font-semibold text-sm text-gray-900">Your Name</label>
                <input 
                  type="text" 
                  id="name" 
                  placeholder="Enter your name" 
                  className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-sewna-green focus:ring-4 focus:ring-sewna-green/10 transition-all"
                  required 
                />
              </div>
              
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="font-semibold text-sm text-gray-900">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  placeholder="your@email.com" 
                  className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-sewna-green focus:ring-4 focus:ring-sewna-green/10 transition-all"
                  required 
                />
              </div>
              
              <div className="flex flex-col gap-2">
                <label htmlFor="phone" className="font-semibold text-sm text-gray-900">Phone Number</label>
                <input 
                  type="tel" 
                  id="phone" 
                  placeholder="+91 XXXXX XXXXX" 
                  className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-sewna-green focus:ring-4 focus:ring-sewna-green/10 transition-all"
                  required 
                />
              </div>
              
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="font-semibold text-sm text-gray-900">Project Details</label>
                <textarea 
                  id="message" 
                  rows="4" 
                  placeholder="Tell us about your design requirements..."
                  className="px-4 py-3 border-2 border-gray-200 rounded-xl resize-y min-h-[100px] focus:outline-none focus:border-sewna-green focus:ring-4 focus:ring-sewna-green/10 transition-all"
                  required
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className="mt-2 w-full bg-sewna-green text-white py-3.5 px-4 rounded-xl font-semibold hover:bg-sewna-green/90 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-sewna-green/30 transition-all duration-300"
              >
                Send Connection Request
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="text-center py-8 border-t border-gray-100 text-gray-600 text-sm">
        <p>© 2025 SEWNA. Crafted with care.</p>
      </footer>
    </div>
  );
};

export default DesignerDiscovery;
