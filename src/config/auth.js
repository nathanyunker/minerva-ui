const AUTH_CONFIG = {
  googleClientId: process.env.REACT_APP_GOOGLE_CLIENT_ID,
  googleAuthCallback: process.env.REACT_APP_GOOGLE_AUTH_CALLBACK
};

if (!AUTH_CONFIG.googleClientId) {
  throw new Error('REACT_APP_GOOGLE_CLIENT_ID is missing!');
}

export default AUTH_CONFIG;