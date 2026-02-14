import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import { AuthContext } from '../AuthContext';
import AddWishlistItemModal from './AddWishlistItemModal';
import './Wishlist.css';
import API_CONFIG from '../config/api';
import AUTH_CONFIG from '../config/auth';

const { getUrl } = API_CONFIG;

function Wishlist() {
  const [participants, setParticipants] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [exchangeCode, setExchangeCode] = useState('');
  const { user, isAuthenticated, login, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  // Extract exchange-id from query params
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const exchangeId = searchParams.get('exchange-id');
    if (exchangeId) {
      setExchangeCode(exchangeId);
    }
  }, [location.search]);

  useEffect(() => {
    const fetchParticipants = async () => {
      try {
        const exchangeId = user.exchanges[0];
        const response = await fetch(`${getUrl('wishlistExchange')}/${exchangeId}`);
        
        const data = await response.json();
        setParticipants(data.participants);
      } catch (error) {
        console.error('Error fetching participants:', error);
        setParticipants([]);
      }
    };

    if (isAuthenticated && user?.exchanges?.length > 0) {
      fetchParticipants();
    }
  }, [isAuthenticated, user]);

  const handleParticipantClick = (participantName) => {
    const lowercaseName = participantName.toLowerCase();
    navigate(`/wishlist/${lowercaseName}`);
  };

  const handleAddClick = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleGoogleSuccess = (credentialResponse) => {
    const userObject = jwtDecode(credentialResponse.credential);
    const userData = {
      email: userObject.email,
      name: userObject.name,
      googleId: userObject.sub,
    };
    login(userData);
  };

  const handleGoogleError = () => {
    console.error('Google Login Failed');
  };

  const handleLogout = () => {
    logout();
  };

  const handleJoinExchange = async () => {
    if (!exchangeCode) {
      alert('Please enter an exchange code');
      return;
    }

    const updatedExchanges = user.exchanges ? [...user.exchanges, exchangeCode] : [exchangeCode];
    const updatedUserData = {
      googleId: user.googleId,
      email: user.email,
      name: user.name,
      picture: user.picture,
      exchanges: updatedExchanges,
    };

    try {
      const response = await fetch(getUrl('user'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedUserData),
      });

      if (!response.ok) {
        throw new Error('Failed to join exchange');
      }

      // Update local user context with new exchanges
      await login({ ...user, exchanges: updatedExchanges });

      // Fetch participants after successful join
      const participantsResponse = await fetch(`${getUrl('wishlistExchange')}/${updatedExchanges[0]}`);
      const participantsData = await participantsResponse.json();

      setParticipants(participantsData);
    } catch (error) {
      console.error('Error joining exchange:', error);
      alert('Failed to join exchange. Please try again.');
    }
  };

  return (
    <div className="wishlist">
      {!isAuthenticated ? (
        <div className="login-section">
          <h2>Please log in to continue</h2>
          <div className="google-login-button">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={handleGoogleError}
              redirect_uri={AUTH_CONFIG.googleAuthCallback} // TODO: ensure this env var is changing
            />
          </div>
        </div>
      ) : (
        <>
          {user?.exchanges?.length > 0 ? (
            <>
              <div className="wishlist-header">
                <span className="wishlist-prefix">Select a</span>
                <h1 className="wishlist-title">Wishlist</h1>
              </div>
              {participants.length > 0 ? (
                <div className="participants-container">
                  {participants.map((participant, index) => (
                    <button
                      key={index}
                      className="participant-button"
                      onClick={() => handleParticipantClick(participant)}
                    >
                      {participant}
                    </button>
                  ))}
                </div>
              ) : (
                <p>No participants found or loading...</p>
              )}
              <div className="add-option">
                <span className="wishlist-prefix">Or add to your own</span>
                <button className="add-button" onClick={handleAddClick}>
                  Add
                </button>
              </div>
              <AddWishlistItemModal isOpen={isModalOpen} onClose={handleCloseModal} />
            </>
          ) : (
            <div className="no-exchanges">
              <p>You are not part of any gift exchanges yet, would you like to join one?</p>
              <input
                type="text"
                className="exchange-code-input"
                placeholder="Enter code"
                value={exchangeCode}
                onChange={(e) => setExchangeCode(e.target.value)}
              />
              <button className="join-button" onClick={handleJoinExchange}>
                Join
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Wishlist;