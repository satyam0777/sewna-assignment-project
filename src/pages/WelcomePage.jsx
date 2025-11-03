import { useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';

const WelcomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row relative">
      {/* Logo at top left */}
      <div className="absolute top-4 left-4 md:top-8 md:left-8 z-50">
        <Logo />
      </div>

      {/* Left Side - Designer section */}
      <div 
        className="w-full md:w-1/2 min-h-[50vh] md:min-h-screen relative bg-sewna-dark flex items-center justify-center cursor-pointer group overflow-hidden transition-all duration-500 md:hover:w-[55%]"
        onClick={() => navigate('/login', { state: { userType: 'designer' } })}
      >
        {/* Background overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-sewna-dark/90 to-black/80 z-10"></div>
        
        {/* Background image placeholder - you can add real image */}
        <div className="absolute inset-0 opacity-30">
          <div className="w-full h-full bg-cover bg-center" 
               style={{backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Crect width=\"100\" height=\"100\" fill=\"%231a1a1a\"/%3E%3C/svg%3E')"}}></div>
        </div>

        {/* Decorative lights */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-amber-900/20 to-transparent z-10"></div>
        
        {/* Content */}
        <div className="relative z-20 text-center px-6 md:px-12 py-8 md:py-0 transform transition-all duration-500 group-hover:scale-105">

          {/* Main heading */}
          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 transition-all duration-500 group-hover:text-sewna-green">
            I am a designer
          </h1>
          
          <p className="text-gray-300 text-base md:text-lg max-w-md mx-auto md:opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100">
            Showcase your creative portfolio and connect with clients who value craftsmanship
          </p>

          {/* Icon or visual element */}
          <div className="mt-8 md:mt-12 md:opacity-0 group-hover:opacity-100 transition-all duration-700 delay-200">
            <svg className="w-12 h-12 md:w-16 md:h-16 mx-auto text-sewna-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          </div>

          {/* Hover indicator */}
          <div className="mt-6 md:mt-8 md:opacity-0 group-hover:opacity-100 transition-all duration-500 delay-300">
            <span className="text-sewna-green text-sm font-medium">Click to enter →</span>
          </div>
        </div>

        {/* Decorative corner accent */}
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-sewna-green/5 rounded-tl-full transform translate-x-32 translate-y-32 group-hover:translate-x-24 group-hover:translate-y-24 transition-all duration-700"></div>
      </div>

      {/* Right Side - I need a designer (Light) */}
      <div 
        className="w-full md:w-1/2 min-h-[50vh] md:min-h-screen relative bg-white flex items-center justify-center cursor-pointer group overflow-hidden transition-all duration-500 md:hover:w-[55%]"
        onClick={() => navigate('/waitlist')}
      >
        {/* Floating design elements - fashion/designer themed */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Top right - Sewing needle */}
          <div className="absolute top-20 right-32 opacity-10 group-hover:opacity-20 transition-all duration-700 transform rotate-45 group-hover:rotate-90">
            <svg className="w-24 h-24 text-sewna-green" fill="currentColor" viewBox="0 0 24 24">
              <path d="M21 2l-5 5-2-2 5-5 2 2zm-8.5 8.5l-5 5-1.5-1.5 5-5 1.5 1.5zM3 21l2.5-2.5L7 20l-2.5 2.5L3 21zm18-11c0 .55-.45 1-1 1s-1-.45-1-1 .45-1 1-1 1 .45 1 1z"/>
            </svg>
          </div>

          {/* Center - Scissors */}
          <div className="absolute top-1/3 right-20 opacity-10 group-hover:opacity-20 transition-all duration-700 group-hover:scale-110">
            <svg className="w-20 h-20 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9.64 7.64c.23-.5.36-1.05.36-1.64 0-2.21-1.79-4-4-4S2 3.79 2 6s1.79 4 4 4c.59 0 1.14-.13 1.64-.36L10 12l-2.36 2.36C7.14 14.13 6.59 14 6 14c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4c0-.59-.13-1.14-.36-1.64L12 14l7 7h3v-1L9.64 7.64zM6 8c-1.1 0-2-.89-2-2s.9-2 2-2 2 .89 2 2-.9 2-2 2zm0 12c-1.1 0-2-.89-2-2s.9-2 2-2 2 .89 2 2-.9 2-2 2zm6-7.5c-.28 0-.5-.22-.5-.5s.22-.5.5-.5.5.22.5.5-.22.5-.5.5zM19 3l-6 6 2 2 7-7V3z"/>
            </svg>
          </div>

          {/* Bottom left - Fabric roll */}
          <div className="absolute bottom-32 left-20 opacity-10 group-hover:opacity-20 transition-all duration-700 group-hover:-rotate-12">
            <svg className="w-28 h-28 text-sewna-green" fill="currentColor" viewBox="0 0 24 24">
              <circle cx="8" cy="8" r="2"/>
              <circle cx="16" cy="8" r="2"/>
              <circle cx="8" cy="16" r="2"/>
              <circle cx="16" cy="16" r="2"/>
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" opacity="0.3"/>
            </svg>
          </div>

          {/* Top left - Measuring tape */}
          <div className="absolute top-40 left-32 opacity-10 group-hover:opacity-20 transition-all duration-700 group-hover:translate-x-4">
            <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <rect x="3" y="10" width="18" height="4" rx="2" strokeWidth="2"/>
              <line x1="6" y1="10" x2="6" y2="14" strokeWidth="2"/>
              <line x1="9" y1="10" x2="9" y2="14" strokeWidth="2"/>
              <line x1="12" y1="10" x2="12" y2="14" strokeWidth="2"/>
              <line x1="15" y1="10" x2="15" y2="14" strokeWidth="2"/>
              <line x1="18" y1="10" x2="18" y2="14" strokeWidth="2"/>
            </svg>
          </div>

          {/* Bottom right - Thread spool */}
          <div className="absolute bottom-20 right-40 opacity-10 group-hover:opacity-20 transition-all duration-700 group-hover:rotate-12">
            <svg className="w-20 h-20 text-sewna-green" fill="currentColor" viewBox="0 0 24 24">
              <ellipse cx="12" cy="6" rx="8" ry="3"/>
              <path d="M4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6c0-1.66-3.58-3-8-3S4 4.34 4 6z" opacity="0.7"/>
              <ellipse cx="12" cy="18" rx="8" ry="3" opacity="0.9"/>
            </svg>
          </div>

          {/* Center subtle pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="grid grid-cols-6 gap-12 p-8 h-full">
              {[...Array(24)].map((_, i) => (
                <div 
                  key={i} 
                  className="w-full h-full bg-gradient-to-br from-sewna-green/20 to-gray-300/20 rounded-full transform transition-all duration-1000"
                  style={{
                    animationDelay: `${i * 0.1}s`,
                  }}
                ></div>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="relative z-20 text-center px-6 md:px-12 py-8 md:py-0 transform transition-all duration-500 group-hover:scale-105">
          {/* Main heading */}
          <h1 className="text-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 transition-all duration-500 group-hover:text-sewna-green">
            I need a designer
          </h1>
          
          <p className="text-gray-700 text-base md:text-lg max-w-md mx-auto md:opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100">
            Discover talented designers and bring your custom tailoring visions to life
          </p>

          {/* Icon or visual element */}
          <div className="mt-8 md:mt-12 md:opacity-0 group-hover:opacity-100 transition-all duration-700 delay-200">
            <svg className="w-12 h-12 md:w-16 md:h-16 mx-auto text-sewna-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
          </div>

          {/* Hover indicator */}
          <div className="mt-6 md:mt-8 md:opacity-0 group-hover:opacity-100 transition-all duration-500 delay-300">
            <span className="text-sewna-green text-sm font-medium">Click to explore →</span>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-32 h-32 border-l-4 border-t-4 border-sewna-green/20 transform -translate-x-1 -translate-y-1 group-hover:border-sewna-green/40 transition-all duration-500"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 border-r-4 border-b-4 border-sewna-green/20 transform translate-x-1 translate-y-1 group-hover:border-sewna-green/40 transition-all duration-500"></div>
      </div>
    </div>
  );
};

export default WelcomePage;
