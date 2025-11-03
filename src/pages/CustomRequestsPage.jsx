import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { customRequests as myRequests } from '../data/mockData';

const CustomRequestsPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('new');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Traditional',
    budget: '',
    deadline: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Custom request submitted! Designers will review and send proposals.');
    setShowForm(false);
    // Reset form
    setFormData({ title: '', description: '', category: 'Traditional', budget: '', deadline: '' });
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Under Review': return 'bg-yellow-100 text-yellow-800';
      case 'Approved': return 'bg-green-100 text-green-800';
      case 'In Progress': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Page Content */}
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Custom Requests</h1>
          <button 
            onClick={() => setShowForm(!showForm)}
            className="px-6 py-3 bg-sewna-green text-white rounded-xl font-semibold hover:bg-sewna-green/90 transition-all shadow-md"
          >
            {showForm ? '✕ Cancel' : '+ New Request'}
          </button>
        </div>

        {/* New Request Form */}
        {showForm && (
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Submit Custom Request</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Request Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sewna-green"
                  placeholder="e.g., Custom Bridal Lehenga with Embroidery"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Detailed Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sewna-green h-32"
                  placeholder="Describe your vision, materials, colors, style preferences..."
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sewna-green"
                  >
                    <option>Traditional</option>
                    <option>Contemporary</option>
                    <option>Sustainable</option>
                    <option>Formal</option>
                    <option>Wedding</option>
                    <option>Casual</option>
                    <option>Ethnic</option>
                    <option>Fusion</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Budget Range</label>
                  <input
                    type="text"
                    value={formData.budget}
                    onChange={(e) => setFormData({...formData, budget: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sewna-green"
                    placeholder="e.g., ₹20,000 - ₹50,000"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Deadline</label>
                  <input
                    type="date"
                    value={formData.deadline}
                    onChange={(e) => setFormData({...formData, deadline: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sewna-green"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Inspiration Images (Optional)</label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-sewna-green transition-colors cursor-pointer">
                  <div className="text-4xl mb-2">📸</div>
                  <p className="text-gray-600 text-sm">Click to upload inspiration images</p>
                  <p className="text-gray-400 text-xs mt-1">PNG, JPG up to 10MB</p>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-sewna-green text-white rounded-xl font-bold text-lg hover:bg-sewna-green/90 transition-all shadow-md"
              >
                Submit Request
              </button>
            </form>
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('new')}
            className={`pb-4 px-2 font-semibold text-sm border-b-2 transition-colors ${
              activeTab === 'new' ? 'border-sewna-green text-sewna-green' : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            My Requests ({myRequests.length})
          </button>
        </div>

        {/* Request Cards */}
        <div className="grid gap-6">
          {myRequests.map(request => (
            <div key={request.id} className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all p-6">
              <div className="flex items-start gap-6">
                <div className="text-5xl">{request.icon}</div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{request.title}</h3>
                      <p className="text-gray-600 text-sm">Submitted on {request.date}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(request.status)}`}>
                      {request.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex gap-6 text-sm text-gray-600">
                      <span>💰 Budget: {request.budget}</span>
                      <span>📩 {request.submissions} Designer Submissions</span>
                    </div>
                    <button className="px-6 py-2 bg-sewna-green text-white rounded-lg font-semibold hover:bg-sewna-green/90 transition-all text-sm">
                      View Proposals
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {myRequests.length === 0 && (
            <div className="text-center py-16 text-gray-400">
              <div className="text-6xl mb-4">✨</div>
              <p className="text-lg">No custom requests yet</p>
              <p className="text-sm mt-2">Submit a request and let designers bid on your project</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomRequestsPage;
