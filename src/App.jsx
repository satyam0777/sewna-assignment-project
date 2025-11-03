import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import WelcomePage from './pages/WelcomePage';
import WaitlistPage from './pages/WaitlistPage';
import LoginPage from './pages/LoginPage';
import DesignerDiscovery from './pages/DesignerDiscovery';
import DesignerProfilePage from './pages/DesignerProfilePage';
import ProfilePage from './pages/ProfilePage';
import ExplorePage from './pages/ExplorePage';
import ChatsPage from './pages/ChatsPage';
import OrdersPage from './pages/OrdersPage';
import CustomRequestsPage from './pages/CustomRequestsPage';
import FavouritesPage from './pages/FavouritesPage';

import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<WelcomePage />} />
          <Route path="/waitlist" element={<WaitlistPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route 
            path="/discover-designers" 
            element={
              <ProtectedRoute>
                <DesignerDiscovery />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/designer/:id" 
            element={
              <ProtectedRoute>
                <DesignerProfilePage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/explore" 
            element={
              <ProtectedRoute>
                <ExplorePage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/chats" 
            element={
              <ProtectedRoute>
                <ChatsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/orders" 
            element={
              <ProtectedRoute>
                <OrdersPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/custom-requests" 
            element={
              <ProtectedRoute>
                <CustomRequestsPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/favourites" 
            element={
              <ProtectedRoute>
                <FavouritesPage />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
