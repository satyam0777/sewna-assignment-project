// Environment configuration


export const ENV = {
  // API Configuration
  API_URL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  API_TIMEOUT: parseInt(import.meta.env.VITE_API_TIMEOUT) || 10000,

  // Feature Flags
  ENABLE_CHAT: import.meta.env.VITE_ENABLE_CHAT === 'true',
  ENABLE_PAYMENTS: import.meta.env.VITE_ENABLE_PAYMENTS === 'true',
  ENABLE_ANALYTICS: import.meta.env.VITE_ENABLE_ANALYTICS === 'true',

  // Environment
  APP_ENV: import.meta.env.VITE_APP_ENV || 'development',
  IS_DEV: import.meta.env.DEV,
  IS_PROD: import.meta.env.PROD,

  // App Info
  APP_NAME: 'seWNa.',
  APP_VERSION: '1.0.0',
};

// Validate required environment variables (if any)
export const validateEnv = () => {
  const required = [];
  
  const missing = required.filter(key => !ENV[key]);
  
  if (missing.length > 0) {
    console.warn('Missing environment variables:', missing);
  }
  
  return missing.length === 0;
};

// Log environment info in development
if (ENV.IS_DEV) {
  console.log(' Environment:', {
    ENV: ENV.APP_ENV,
    API_URL: ENV.API_URL,
    Features: {
      Chat: ENV.ENABLE_CHAT,
      Payments: ENV.ENABLE_PAYMENTS,
      Analytics: ENV.ENABLE_ANALYTICS,
    }
  });
}

export default ENV;
