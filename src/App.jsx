import { BrowserRouter, Routes, Route } from 'react-router-dom';

import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import StorePage from './pages/StorePage';
import GameDetailPage from './pages/GameDetailPage';
import ProfilePage from './pages/ProfilePage';
import AuthPage from './pages/AuthPage';

function Layout({ children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main style={{ flex: 1 }}>{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/" element={<Layout><HomePage /></Layout>} />
          <Route path="/store" element={<Layout><StorePage /></Layout>} />
          <Route path="/game/:id" element={<Layout><GameDetailPage /></Layout>} />
          <Route path="/profile" element={
            <Layout>
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            </Layout>
          } />
          <Route path="*" element={<Layout><div className="max-w-7xl mx-auto px-4 py-20 text-center"><h2 className="text-white text-2xl">Sayfa bulunamadı</h2></div></Layout>} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
