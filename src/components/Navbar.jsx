import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Logo from './Logo';

// Main navbar - used across all pages
const Navbar = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-8 py-5">
        <div className="flex items-center justify-between">
          <Logo onClick={() => navigate('/discover-designers')} />

          {/* Navigation links */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => navigate('/explore')} className="text-gray-700 hover:text-sewna-green transition-colors font-medium text-sm">
              explore
            </button>
            <button onClick={() => navigate('/chats')} className="text-gray-700 hover:text-sewna-green transition-colors font-medium text-sm">
              chats
            </button>
            <button onClick={() => navigate('/orders')} className="text-gray-700 hover:text-sewna-green transition-colors font-medium text-sm">
              orders
            </button>
            <button onClick={() => navigate('/custom-requests')} className="text-gray-700 hover:text-sewna-green transition-colors font-medium text-sm">
              custom requests
            </button>
            <button onClick={() => navigate('/profile')} className="text-gray-700 hover:text-sewna-green transition-colors font-medium text-sm">
              profile
            </button>
            <button onClick={() => navigate('/favourites')} className="text-gray-700 hover:text-sewna-green transition-colors font-medium text-sm">
              favourites
            </button>
          </nav>

          {/* User avatar section */}
          <button onClick={() => navigate('/profile')} className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors">
            <span className="text-2xl">{user?.avatar}</span>
            <span className="hidden lg:block text-sm font-medium text-gray-700">{user?.name}</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
