import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSearch, FaBars, FaTimes, FaUser, FaSignOutAlt, FaGamepad, FaStore } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/store?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  }

  function handleLogout() {
    logout();
    setDropdownOpen(false);
    navigate('/');
  }

  return (
    <nav style={{ background: 'linear-gradient(to bottom, #171a21, #1b2838)' }} className="sticky top-0 z-50 border-b border-[#2a475e]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded" style={{ background: 'linear-gradient(135deg, #1a9fff, #0d88e8)' }}>
                <svg viewBox="0 0 32 32" className="w-full h-full p-1" fill="white">
                  <path d="M16 2C8.27 2 2 8.27 2 16s6.27 14 14 14 14-6.27 14-14S23.73 2 16 2zm0 4a10 10 0 110 20A10 10 0 0116 6zm-4 6v8l7-4-7-4z"/>
                </svg>
              </div>
              <span className="text-white font-bold text-lg tracking-wide">STEAM</span>
            </Link>
            <div className="hidden md:flex items-center gap-1">
              <Link to="/store" className="px-3 py-2 text-sm text-[#c7d5e0] hover:text-white hover:bg-[#2a475e] rounded transition-colors flex items-center gap-1">
                <FaStore size={12} /> MAĞAZA
              </Link>
              <Link to="/profile" className="px-3 py-2 text-sm text-[#c7d5e0] hover:text-white hover:bg-[#2a475e] rounded transition-colors flex items-center gap-1">
                <FaGamepad size={12} /> KÜTÜPHANECİ
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <form onSubmit={handleSearch} className="hidden md:flex items-center">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Oyun ara..."
                  className="w-48 lg:w-64 px-3 py-1.5 pr-8 text-sm rounded text-[#c7d5e0] placeholder-[#8f98a0] focus:outline-none focus:ring-1 focus:ring-[#1a9fff]"
                  style={{ background: '#316282' }}
                />
                <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-[#8f98a0] hover:text-white">
                  <FaSearch size={12} />
                </button>
              </div>
            </form>

            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded hover:bg-[#2a475e] transition-colors"
                >
                  <div className="w-7 h-7 rounded-full overflow-hidden bg-[#2a475e] flex items-center justify-center">
                    <FaUser className="text-[#1a9fff]" size={14} />
                  </div>
                  <span className="text-sm text-[#c7d5e0] hidden sm:block">{user.username}</span>
                </button>
                {dropdownOpen && (
                  <div className="absolute right-0 mt-1 w-48 rounded border border-[#2a475e] py-1 z-50" style={{ background: '#1b2838' }}>
                    <Link
                      to="/profile"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-[#c7d5e0] hover:bg-[#2a475e] hover:text-white transition-colors"
                    >
                      <FaUser size={12} /> Profil
                    </Link>
                    <Link
                      to="/profile"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-[#c7d5e0] hover:bg-[#2a475e] hover:text-white transition-colors"
                    >
                      <FaGamepad size={12} /> Kütüphane
                    </Link>
                    <hr className="border-[#2a475e] my-1" />
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-[#c7d5e0] hover:bg-[#2a475e] hover:text-white transition-colors"
                    >
                      <FaSignOutAlt size={12} /> Çıkış Yap
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link to="/auth" className="px-3 py-1.5 text-sm text-[#c7d5e0] hover:text-white transition-colors">
                  Giriş Yap
                </Link>
                <Link to="/auth?tab=register" className="px-3 py-1.5 text-sm rounded text-white font-medium transition-colors" style={{ background: '#1a9fff' }}>
                  Üye Ol
                </Link>
              </div>
            )}

            <button
              className="md:hidden text-[#c7d5e0] hover:text-white"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-[#2a475e] py-3 space-y-2">
            <Link to="/store" onClick={() => setMenuOpen(false)} className="block px-3 py-2 text-sm text-[#c7d5e0] hover:text-white hover:bg-[#2a475e] rounded">
              Mağaza
            </Link>
            <Link to="/profile" onClick={() => setMenuOpen(false)} className="block px-3 py-2 text-sm text-[#c7d5e0] hover:text-white hover:bg-[#2a475e] rounded">
              Kütüphane
            </Link>
            <form onSubmit={handleSearch} className="px-3">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Oyun ara..."
                  className="w-full px-3 py-1.5 pr-8 text-sm rounded text-[#c7d5e0] placeholder-[#8f98a0] focus:outline-none"
                  style={{ background: '#316282' }}
                />
                <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-[#8f98a0]">
                  <FaSearch size={12} />
                </button>
              </div>
            </form>
            {!user && (
              <div className="flex gap-2 px-3">
                <Link to="/auth" onClick={() => setMenuOpen(false)} className="flex-1 text-center px-3 py-1.5 text-sm text-[#c7d5e0] border border-[#4a6b8a] rounded hover:bg-[#2a475e]">
                  Giriş Yap
                </Link>
                <Link to="/auth?tab=register" onClick={() => setMenuOpen(false)} className="flex-1 text-center px-3 py-1.5 text-sm text-white rounded" style={{ background: '#1a9fff' }}>
                  Üye Ol
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
