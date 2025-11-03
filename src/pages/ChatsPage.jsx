import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { conversations } from '../data/mockData';

const ChatsPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Page Content */}
      <div className="max-w-7xl mx-auto px-8 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Messages</h1>

        {/*  Chat Layout */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <div className="divide-y divide-gray-200">
            {conversations.map(chat => (
              <div key={chat.id} className="p-6 hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="text-5xl">{chat.avatar}</div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900">{chat.name}</h3>
                    <p className="text-gray-600 text-sm">{chat.lastMessage}</p>
                  </div>
                  <button className="px-4 py-2 bg-sewna-green text-white rounded-lg font-semibold hover:bg-sewna-green/90 transition-all text-sm">
                    Open Chat
                  </button>
                </div>
              </div>
            ))}
          </div>

          {conversations.length === 0 && (
            <div className="text-center py-16 text-gray-400">
              <div className="text-6xl mb-4">💬</div>
              <p className="text-lg">No messages yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatsPage;
