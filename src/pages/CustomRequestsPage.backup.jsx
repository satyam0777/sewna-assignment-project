import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { designers } from '../data/mockData';

const FavouritesPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [favourites, setFavourites] = useState(
    designers.filter(d => [1, 3, 4].includes(d.id)) // Get specific favorites
  );

  const removeFavourite = (id) => {
    setFavourites(favourites.filter(fav => fav.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Page Content */}
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Favourite Designers</h1>
          <div className="text-sm text-gray-600">
            {favourites.length} {favourites.length === 1 ? 'designer' : 'designers'} saved
          </div>
        </div>

        {favourites.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {favourites.map(designer => (
              <div key={designer.id} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all overflow-hidden group">
                {/* Designer Image */}
                <div className="relative h-64 bg-gradient-to-br from-sewna-green to-emerald-600 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-8xl">
                    {designer.avatar}
                  </div>
                  <button 
                    onClick={() => removeFavourite(designer.id)}
                    className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-50 transition-all"
                  >
                    <span className="text-red-500 text-xl">♥</span>
                  </button>
                </div>

                {/* Designer Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{designer.name}</h3>
                  <p className="text-gray-600 text-sm mb-3">{designer.specialty}</p>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500 text-lg">★</span>
                      <span className="font-semibold text-gray-900">{designer.rating}</span>
                    </div>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-600 text-sm">{designer.reviews} reviews</span>
                  </div>

                  <div className="flex items-center gap-2 text-gray-600 text-sm mb-4">
                    <span>📍</span>
                    <span>{designer.location}</span>
                  </div>

                  <div className="flex gap-3">
                    <button 
                      onClick={() => navigate('/chats')}
                      className="flex-1 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-all text-sm"
                    >
                      Message
                    </button>
                    <button 
                      onClick={() => navigate(`/designer/${designer.id}`, { state: { designer } })}
                      className="flex-1 px-4 py-2.5 bg-sewna-green text-white rounded-lg font-semibold hover:bg-sewna-green/90 transition-all text-sm"
                    >
                      View Profile
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-2xl shadow-md">
            <div className="text-8xl mb-6">💚</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">No Favourites Yet</h2>
            <p className="text-gray-600 mb-8">Start exploring and save your favorite designers</p>
            <button 
              onClick={() => navigate('/discover-designers')}
              className="px-8 py-3 bg-sewna-green text-white rounded-xl font-semibold hover:bg-sewna-green/90 transition-all shadow-md"
            >
              Discover Designers
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FavouritesPage;
