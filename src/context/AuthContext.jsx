import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [library, setLibrary] = useState([]);
  const [downloads, setDownloads] = useState({});

  useEffect(() => {
    const storedUser = localStorage.getItem('steam_user');
    const storedLibrary = localStorage.getItem('steam_library');
    const storedDownloads = localStorage.getItem('steam_downloads');
    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedLibrary) setLibrary(JSON.parse(storedLibrary));
    if (storedDownloads) setDownloads(JSON.parse(storedDownloads));
  }, []);

  function register(username, email, password) {
    const users = JSON.parse(localStorage.getItem('steam_users') || '[]');
    if (users.find(u => u.email === email)) {
      return { success: false, error: 'Bu e-posta adresi zaten kayıtlı.' };
    }
    const newUser = {
      id: Date.now(),
      username,
      email,
      password,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
      level: 1,
      joinDate: new Date().toISOString(),
    };
    users.push(newUser);
    localStorage.setItem('steam_users', JSON.stringify(users));
    const { password: _, ...safeUser } = newUser;
    setUser(safeUser);
    localStorage.setItem('steam_user', JSON.stringify(safeUser));
    setLibrary([]);
    localStorage.setItem('steam_library', JSON.stringify([]));
    return { success: true };
  }

  function login(email, password) {
    const users = JSON.parse(localStorage.getItem('steam_users') || '[]');
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) return { success: false, error: 'E-posta veya şifre hatalı.' };
    const { password: _, ...safeUser } = found;
    setUser(safeUser);
    localStorage.setItem('steam_user', JSON.stringify(safeUser));
    const savedLib = JSON.parse(localStorage.getItem(`steam_library_${found.id}`) || '[]');
    setLibrary(savedLib);
    localStorage.setItem('steam_library', JSON.stringify(savedLib));
    const savedDownloads = JSON.parse(localStorage.getItem(`steam_downloads_${found.id}`) || '{}');
    setDownloads(savedDownloads);
    localStorage.setItem('steam_downloads', JSON.stringify(savedDownloads));
    return { success: true };
  }

  function logout() {
    if (user) {
      localStorage.setItem(`steam_library_${user.id}`, JSON.stringify(library));
      localStorage.setItem(`steam_downloads_${user.id}`, JSON.stringify(downloads));
    }
    setUser(null);
    setLibrary([]);
    setDownloads({});
    localStorage.removeItem('steam_user');
    localStorage.removeItem('steam_library');
    localStorage.removeItem('steam_downloads');
  }

  function addToLibrary(game) {
    if (library.find(g => g.id === game.id)) return;
    const newLibrary = [...library, game];
    setLibrary(newLibrary);
    if (user) localStorage.setItem(`steam_library_${user.id}`, JSON.stringify(newLibrary));
    localStorage.setItem('steam_library', JSON.stringify(newLibrary));
  }

  function isInLibrary(gameId) {
    return library.some(g => g.id === gameId);
  }

  function setDownloadStatus(gameId, status) {
    const updated = { ...downloads, [gameId]: status };
    setDownloads(updated);
    if (user) localStorage.setItem(`steam_downloads_${user.id}`, JSON.stringify(updated));
    localStorage.setItem('steam_downloads', JSON.stringify(updated));
  }

  function getDownloadStatus(gameId) {
    return downloads[gameId] || null;
  }

  return (
    <AuthContext.Provider value={{
      user, library, downloads,
      register, login, logout,
      addToLibrary, isInLibrary,
      setDownloadStatus, getDownloadStatus,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
