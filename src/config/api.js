const API_CONFIG = {
  baseUrl: process.env.BASE_API_URL || 'http://localhost:3001',

  endpoints: {
    siblingsPairs: '/siblings/pairs',
    user: '/user',
    wishlist: '/wishlist',
    WishlistItem: '/wishlist/item',
    wishlisthExchange: '/wishlist/exchange',


  },

  getUrl(endpointKey) {
    const endpoint = this.endpoints[endpointKey];
    if (!endpoint) {
      throw new Error(`Endpoint ${endpointKey} not found`);
    }
    return `${this.baseUrl}${endpoint}`;
  }
};

export default API_CONFIG;