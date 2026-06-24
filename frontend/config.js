// API Configuration
const API_CONFIG = {
  // This will be set based on environment
  getApiUrl: function() {
    // Check if we're in production (Render deployment)
    if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
      // Extract the service name from Render's URL pattern
      const currentUrl = window.location.origin;
      // Replace frontend service name with backend service name
      const backendUrl = currentUrl.replace('bfhl-frontend', 'bfhl-backend');
      return backendUrl.replace(/\/$/, '');
    }
    // Local development
    return 'http://localhost:5000';
  },
  
  DEFAULT_API_URL: 'http://localhost:5000'
};

// Export for use in app.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = API_CONFIG;
}
