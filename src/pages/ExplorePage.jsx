import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { designers, recentProjects } from '../data/mockData';

const ExplorePage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('trending');

  const trendingDesigners = designers.slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-sewna-green to-emerald-600 text-white py-16 px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">Explore Design Excellence</h1>
          <p className="text-xl text-emerald-50">Discover trending designers, latest projects, and fashion inspiration</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab('trending')}
              className={`py-4 px-2 font-semibold text-sm border-b-2 transition-colors ${
                activeTab === 'trending' ? 'border-sewna-green text-sewna-green' : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Trending Designers
            </button>
            <button
              onClick={() => setActiveTab('projects')}
              className={`py-4 px-2 font-semibold text-sm border-b-2 transition-colors ${
                activeTab === 'projects' ? 'border-sewna-green text-sewna-green' : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Recent Projects
            </button>
            <button
              onClick={() => setActiveTab('categories')}
              className={`py-4 px-2 font-semibold text-sm border-b-2 transition-colors ${
                activeTab === 'categories' ? 'border-sewna-green text-sewna-green' : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Categories
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-8 py-12">
        {activeTab === 'trending' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Trending This Week 🔥</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {trendingDesigners.map(designer => (
                <div key={designer.id} className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
                  <div className="text-6xl mb-4 text-center">{designer.image}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{designer.name}</h3>
                  <p className="text-sewna-green font-semibold text-sm mb-3">{designer.specialty}</p>
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <span className="text-yellow-500">★</span> {designer.rating}
                    </span>
                    <span>{designer.projects} projects</span>
                  </div>
                  <button 
                    onClick={() => navigate(`/designer/${designer.id}`, { state: { designer } })}
                    className="w-full mt-4 bg-sewna-green text-white py-2 rounded-lg font-semibold hover:bg-sewna-green/90 transition-all"
                  >
                    View Profile
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'projects' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Latest Projects ✨</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recentProjects.map(project => (
                <div key={project.id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all">
                  <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-7xl">
                    {project.image}
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{project.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">by {project.designer}</p>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1 text-sm text-gray-600">
                        ❤️ {project.likes}
                      </span>
                      <button className="text-sewna-green font-semibold text-sm hover:underline">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'categories' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Browse by Category 📂</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['Traditional', 'Contemporary', 'Sustainable', 'Formal', 'Wedding', 'Casual', 'Ethnic', 'Fusion'].map(category => (
                <button
                  key={category}
                  onClick={() => navigate('/discover-designers')}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all text-center"
                >
                  <div className="text-4xl mb-3">
                    {category === 'Traditional' ? '🎎' : category === 'Contemporary' ? '🎨' : 
                     category === 'Sustainable' ? '🌿' : category === 'Formal' ? '👔' :
                     category === 'Wedding' ? '💍' : category === 'Casual' ? '👕' :
                     category === 'Ethnic' ? '🪔' : '✨'}
                  </div>
                  <h3 className="font-bold text-gray-900">{category}</h3>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExplorePage;
