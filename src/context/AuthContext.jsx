import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [library, setLibrary] = useState([]);

  useEffect(() => {
    const storedUser = localStorage.getItem('steam_user');
    const storedLibrary = localStorage.getItem('steam_library');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    if (storedLibrary) {
      setLibrary(JSON.parse(storedLibrary));
    }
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
    if (!found) {
      return { success: false, error: 'E-posta veya şifre hatalı.' };
    }
    const { password: _, ...safeUser } = found;
    setUser(safeUser);
    localStorage.setItem('steam_user', JSON.stringify(safeUser));
    const savedLib = JSON.parse(localStorage.getItem(`steam_library_${found.id}`) || '[]');
    setLibrary(savedLib);
    localStorage.setItem('steam_library', JSON.stringify(savedLib));
    return { success: true };
  }

  function logout() {
    if (user) {
      localStorage.setItem(`steam_library_${user.id}`, JSON.stringify(library));
    }
    setUser(null);
    setLibrary([]);
    localStorage.removeItem('steam_user');
    localStorage.removeItem('steam_library');
  }

  function addToLibrary(game) {
    const alreadyOwned = library.find(g => g.id === game.id);
    if (alreadyOwned) return;
    const newLibrary = [...library, game];
    setLibrary(newLibrary);
    if (user) {
      localStorage.setItem(`steam_library_${user.id}`, JSON.stringify(newLibrary));
    }
    localStorage.setItem('steam_library', JSON.stringify(newLibrary));
  }

  function isInLibrary(gameId) {
    return library.some(g => g.id === gameId);
  }

  return (
    <AuthContext.Provider value={{ user, library, register, login, logout, addToLibrary, isInLibrary }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
