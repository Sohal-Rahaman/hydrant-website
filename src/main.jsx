import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { analytics } from './firebase.js'

// Log page view events for analytics
if (analytics) {
  // Initial page view
  try {
    analytics.logEvent('page_view', {
      page_title: document.title,
      page_location: window.location.href,
      page_path: window.location.pathname
    });
  } catch (error) {
    console.log('Analytics event logging failed:', error);
  }

  // Listen for route changes (for SPA navigation)
  const sendPageView = () => {
    try {
      analytics.logEvent('page_view', {
        page_title: document.title,
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    } catch (error) {
      console.log('Analytics event logging failed:', error);
    }
  };

  // For SPA navigation, we would need to listen to route changes
  // This is a simplified version - in a real app you might use React Router's navigation events
  window.addEventListener('popstate', sendPageView);
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)