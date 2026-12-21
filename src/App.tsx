import type { ReactNode } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, Link as RouterLink } from 'react-router-dom';
import Home from './pages/Home';
import Onboarding from './pages/Onboarding';
import Profile from './pages/Profile';
import Auth from './pages/Auth';
import Account from './pages/Account';
import Navbar from './components/layout/Navbar';
import { NeonAuthUIProvider } from '@neondatabase/neon-js/auth/react';
import { authClient } from './lib/auth';
import AuthProvider from './context/authContext';

function Providers({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  return (
    <NeonAuthUIProvider defaultTheme="dark"
      authClient={authClient}
      navigate={(path) => navigate(path)}
      Link={({ href, ...props }) => <RouterLink to={href} {...props} />}
    >
      <AuthProvider>
        {children}
      </AuthProvider>
    </NeonAuthUIProvider>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Providers>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route index element={<Home />} />
              <Route path="/onboarding" element={<Onboarding />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/auth/:pathname" element={<Auth />} />
              <Route path="/account/:pathname" element={<Account />} />
            </Routes>
          </main>
        </div>
      </Providers>
    </BrowserRouter>
  );
}

export default App;