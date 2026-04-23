
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { GoogleOAuthProvider } from '@react-oauth/google';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

// We check localStorage first, then environment variables, then a fallback placeholder.
const storedClientId = localStorage.getItem('custom_google_client_id');
const GOOGLE_CLIENT_ID = storedClientId || (import.meta as any).env.VITE_GOOGLE_CLIENT_ID || 'configure-your-client-id-in-settings.apps.googleusercontent.com';

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <App />
    </GoogleOAuthProvider>
  </React.StrictMode>
);
