const API_CONFIG = {
  baseUrl: process.env.REACT_APP_BASE_API_URL || 'http://localhost:3001',

  endpoints: {
    siblingsPairs: '/siblings/pairs',
    participantShuffle: '/participant/shuffle',
    participantExchange: '/participant/exchange',
    user: '/user',
    wishlist: '/wishlist',
    WishlistItem: '/wishlist/item',
    wishlistExchange: '/wishlist/exchange',
  },

  getUrl(endpointKey) {
    console.log('-----------------API_CONFIG------------------', API_CONFIG);
    const endpoint = API_CONFIG.endpoints[endpointKey];
    if (!endpoint) {
      throw new Error(`Endpoint ${endpointKey} not found`);
    }
    return `${API_CONFIG.baseUrl}${endpoint}`;
  }
};

export default API_CONFIG;