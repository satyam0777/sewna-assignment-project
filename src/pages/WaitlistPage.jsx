import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';

const WaitlistPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      // TODO: Send email to backend API
      setTimeout(() => {
        setEmail('');
        setSubmitted(false);
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Logo */}
      <div className="p-8">
        <Logo onClick={() => navigate('/')} />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="max-w-2xl w-full text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            You want the <span className="text-sewna-green">best</span>,<br />
            you gotta wait for the best!
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 mb-12">
            Give us just <span className="font-bold">two weeks</span> to fully onboard the amazing designers<br />
            who will listen and understand your vision.
          </p>

          {submitted ? (
            <div className="bg-sewna-green/10 border-2 border-sewna-green rounded-xl p-6 mb-6">
              <p className="text-sewna-green font-semibold text-lg">
                ✓ Thank you! We'll notify you when we're ready.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-6 py-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-sewna-green focus:ring-4 focus:ring-sewna-green/10 transition-all text-lg mb-4"
                required
              />
              
              <button
                type="submit"
                className="w-full bg-gray-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-gray-700 transition-all shadow-md hover:shadow-lg"
              >
                Notify me when ready
              </button>
            </form>
          )}

          <button
            onClick={() => navigate('/')}
            className="mt-8 text-gray-500 hover:text-sewna-green transition-colors font-medium flex items-center gap-2 mx-auto"
          >
            <span>←</span> Go back
          </button>
        </div>
      </div>
    </div>
  );
};

export default WaitlistPage;
