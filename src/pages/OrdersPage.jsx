import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { activeOrders, completedOrders } from '../data/mockData';

const OrdersPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('active');

  const getStatusColor = (status) => {
    switch(status) {
      case 'In Progress': return 'bg-blue-100 text-blue-800';
      case 'Designing': return 'bg-purple-100 text-purple-800';
      case 'Ready': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Page Content */}
      <div className="max-w-7xl mx-auto px-8 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">My Orders</h1>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('active')}
            className={`pb-4 px-2 font-semibold text-sm border-b-2 transition-colors ${
              activeTab === 'active' ? 'border-sewna-green text-sewna-green' : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Active Orders ({activeOrders.length})
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`pb-4 px-2 font-semibold text-sm border-b-2 transition-colors ${
              activeTab === 'completed' ? 'border-sewna-green text-sewna-green' : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Completed ({completedOrders.length})
          </button>
        </div>

        {/* Active Orders */}
        {activeTab === 'active' && (
          <div className="space-y-6">
            {activeOrders.map(order => (
              <div key={order.id} className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all p-6">
                <div className="flex items-start gap-6">
                  <div className="text-5xl">{order.avatar}</div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{order.item}</h3>
                        <p className="text-gray-600 text-sm">Designer: {order.designer}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex justify-between text-sm text-gray-600 mb-2">
                        <span>Progress</span>
                        <span>{order.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-sewna-green h-2 rounded-full transition-all duration-500"
                          style={{ width: `${order.progress}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex gap-6 text-sm text-gray-600">
                        <span>📅 Due: {order.dueDate}</span>
                        <span>💰 {order.amount}</span>
                      </div>
                      <div className="flex gap-3">
                        <button 
                          onClick={() => navigate('/chats')}
                          className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-all text-sm"
                        >
                          Message Designer
                        </button>
                        <button className="px-4 py-2 bg-sewna-green text-white rounded-lg font-semibold hover:bg-sewna-green/90 transition-all text-sm">
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {activeOrders.length === 0 && (
              <div className="text-center py-16 text-gray-400">
                <div className="text-6xl mb-4">📦</div>
                <p className="text-lg">No active orders</p>
              </div>
            )}
          </div>
        )}

        {/* Completed Orders */}
        {activeTab === 'completed' && (
          <div className="space-y-6">
            {completedOrders.map(order => (
              <div key={order.id} className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all p-6">
                <div className="flex items-start gap-6">
                  <div className="text-5xl">{order.avatar}</div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{order.item}</h3>
                        <p className="text-gray-600 text-sm">Designer: {order.designer}</p>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                        ✓ Completed
                      </span>
                    </div>

                    {/* Rating */}
                    <div className="mb-4">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={`text-lg ${i < order.rating ? 'text-yellow-500' : 'text-gray-300'}`}>
                            ★
                          </span>
                        ))}
                        <span className="text-sm text-gray-600 ml-2">Your rating</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex gap-6 text-sm text-gray-600">
                        <span>📅 Completed: {order.completedDate}</span>
                        <span>💰 {order.amount}</span>
                      </div>
                      <div className="flex gap-3">
                        <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-all text-sm">
                          Order Again
                        </button>
                        <button className="px-4 py-2 bg-sewna-green text-white rounded-lg font-semibold hover:bg-sewna-green/90 transition-all text-sm">
                          View Receipt
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersPage;
