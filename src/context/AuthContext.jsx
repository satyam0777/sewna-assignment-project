import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('sewna_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password, userType) => {
    // test
    const userData = {
      email,
      name: email.split('@')[0],
      userType, // 'designer' or 'customer'
      id: Date.now(),
      avatar: userType === 'designer' ? '👨‍🎨' : '🛍️',
      createdAt: new Date().toISOString(),
    };
    
    setUser(userData);
    localStorage.setItem('sewna_user', JSON.stringify(userData));
    return { success: true };
  };

  const signup = (name, email, password, userType) => {
    // test an api call
    const userData = {
      email,
      name,
      userType, // 'designer' or 'customer'
      id: Date.now(),
      avatar: userType === 'designer' ? '👨‍🎨' : '🛍️',
      phone: '',
      bio: '',
      location: '',
      createdAt: new Date().toISOString(),
    };
    
    setUser(userData);
    localStorage.setItem('sewna_user', JSON.stringify(userData));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sewna_user');
  };

  const updateProfile = (updates) => {
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('sewna_user', JSON.stringify(updatedUser));
  };

  const value = {
    user,
    login,
    signup,
    logout,
    updateProfile,
    loading,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
