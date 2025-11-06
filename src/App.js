
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider } from './AuthContext';
import Navbar from './Navbar';
import SiblingShuffle from './SiblingShuffle';
import Wishlist from './Wishlist/Wishlist';
import WishlistItems from './Wishlist/WishlistItems';
import AuthCallback from './AuthCallback';
import './App.css';
import AUTH_CONFIG from './config/auth';

function App() {
  return (
    <GoogleOAuthProvider clientId={AUTH_CONFIG.googleClientId}>
      <AuthProvider>
        <Router>
          <div className="App">
            <ToastContainer
              position="top-center"
              autoClose={3000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="light"
            />
            <Navbar />
            <Routes>
              <Route path="/" element={<Wishlist />} />
              <Route path="/sibling-shuffle" element={<SiblingShuffle />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/wishlist/:name" element={<WishlistItems />} />
              <Route path="/auth/callback" element={<AuthCallback />} />
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    </GoogleOAuthProvider>
  );
}

export default App;