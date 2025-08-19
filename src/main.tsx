import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { HelixThemeProvider } from '@helix/theming';
import { Auth0Provider } from '@auth0/auth0-react';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Auth0Provider
      domain={import.meta.env.VITE_AUTH0_DOMAIN}
      clientId={import.meta.env.VITE_AUTH0_CLIENT_ID}
      useRefreshTokens={true}
      authorizationParams={{
        audience:`${import.meta.env.VITE_AUTH0_AUDIENCE}`,
        redirect_uri: `${window.location.origin}/token`,
        scope:"openid profile email offline_access"
      }}
    >
      <HelixThemeProvider>
        <App />
      </HelixThemeProvider>
    </Auth0Provider>
  </StrictMode>,
)
