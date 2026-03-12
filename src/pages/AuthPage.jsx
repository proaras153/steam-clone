import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { FaEye, FaEyeSlash, FaSteam } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

export default function AuthPage() {
  const [searchParams] = useSearchParams();
  const [tab, setTab] = useState(searchParams.get('tab') === 'register' ? 'register' : 'login');
  const { user, login, register } = useAuth();
  const navigate = useNavigate();

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({ username: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) navigate('/');
  }, [user]);

  function validateLogin() {
    const e = {};
    if (!loginForm.email) e.email = 'E-posta gerekli';
    else if (!/\S+@\S+\.\S+/.test(loginForm.email)) e.email = 'Geçersiz e-posta';
    if (!loginForm.password) e.password = 'Şifre gerekli';
    return e;
  }

  function validateRegister() {
    const e = {};
    if (!registerForm.username || registerForm.username.length < 3) e.username = 'En az 3 karakter';
    if (!registerForm.email) e.email = 'E-posta gerekli';
    else if (!/\S+@\S+\.\S+/.test(registerForm.email)) e.email = 'Geçersiz e-posta';
    if (!registerForm.password || registerForm.password.length < 6) e.password = 'En az 6 karakter';
    if (registerForm.password !== registerForm.confirm) e.confirm = 'Şifreler eşleşmiyor';
    return e;
  }

  function handleLogin(e) {
    e.preventDefault();
    const errs = validateLogin();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => {
      const result = login(loginForm.email, loginForm.password);
      setLoading(false);
      if (result.success) {
        navigate('/');
      } else {
        setErrors({ general: result.error });
      }
    }, 500);
  }

  function handleRegister(e) {
    e.preventDefault();
    const errs = validateRegister();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => {
      const result = register(registerForm.username, registerForm.email, registerForm.password);
      setLoading(false);
      if (result.success) {
        navigate('/');
      } else {
        setErrors({ general: result.error });
      }
    }, 500);
  }

  function inputClass(field) {
    return `w-full px-3 py-2.5 rounded text-sm text-[#c7d5e0] placeholder-[#8f98a0] focus:outline-none focus:ring-1 transition-colors ${
      errors[field] ? 'ring-1 ring-red-500' : 'focus:ring-[#1a9fff]'
    }`;
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12"
      style={{ background: 'linear-gradient(135deg, #0d1117 0%, #1b2838 50%, #0d2137 100%)' }}>
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-4">
            <FaSteam className="text-[#1a9fff]" size={40} />
            <span className="text-white text-3xl font-bold tracking-widest">STEAM</span>
          </div>
          <p className="text-[#8f98a0] text-sm">
            {tab === 'login' ? 'Hesabınıza giriş yapın' : 'Yeni hesap oluşturun'}
          </p>
        </div>

        <div className="rounded-xl overflow-hidden shadow-2xl" style={{ background: '#1e2d3d', border: '1px solid #2a475e' }}>
          <div className="flex">
            {[
              { id: 'login', label: 'Giriş Yap' },
              { id: 'register', label: 'Üye Ol' },
            ].map(t => (
              <button
                key={t.id}
                onClick={() => { setTab(t.id); setErrors({}); }}
                className={`flex-1 py-3.5 text-sm font-medium transition-colors ${
                  tab === t.id
                    ? 'text-white border-b-2 border-[#1a9fff]'
                    : 'text-[#8f98a0] hover:text-white border-b-2 border-transparent'
                }`}
                style={tab === t.id ? { background: 'rgba(26,159,255,0.1)' } : {}}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="p-6">
            {errors.general && (
              <div className="mb-4 p-3 rounded text-sm text-red-300 border border-red-500/30" style={{ background: 'rgba(239,68,68,0.1)' }}>
                {errors.general}
              </div>
            )}

            {tab === 'login' ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-[#8f98a0] text-xs mb-1.5 uppercase tracking-wide">E-posta</label>
                  <input
                    type="text"
                    value={loginForm.email}
                    onChange={e => { setLoginForm({ ...loginForm, email: e.target.value }); setErrors({}); }}
                    placeholder="ornek@email.com"
                    className={inputClass('email')}
                    style={{ background: '#16202d' }}
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-[#8f98a0] text-xs mb-1.5 uppercase tracking-wide">Şifre</label>
                  <div className="relative">
                    <input
                      type={showPass ? 'text' : 'password'}
                      value={loginForm.password}
                      onChange={e => { setLoginForm({ ...loginForm, password: e.target.value }); setErrors({}); }}
                      placeholder="••••••••"
                      className={inputClass('password') + ' pr-10'}
                      style={{ background: '#16202d' }}
                    />
                    <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8f98a0] hover:text-white">
                      {showPass ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
                    </button>
                  </div>
                  {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 rounded text-white font-medium text-sm transition-colors disabled:opacity-70"
                  style={{ background: loading ? '#0d88e8' : '#1a9fff' }}
                  onMouseEnter={e => { if (!loading) e.target.style.background = '#0d88e8'; }}
                  onMouseLeave={e => { if (!loading) e.target.style.background = '#1a9fff'; }}
                >
                  {loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
                </button>
                <p className="text-center text-[#8f98a0] text-sm">
                  Hesabınız yok mu?{' '}
                  <button type="button" onClick={() => { setTab('register'); setErrors({}); }} className="text-[#1a9fff] hover:underline">
                    Üye olun
                  </button>
                </p>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <label className="block text-[#8f98a0] text-xs mb-1.5 uppercase tracking-wide">Kullanıcı Adı</label>
                  <input
                    type="text"
                    value={registerForm.username}
                    onChange={e => { setRegisterForm({ ...registerForm, username: e.target.value }); setErrors({}); }}
                    placeholder="kullanici_adi"
                    className={inputClass('username')}
                    style={{ background: '#16202d' }}
                  />
                  {errors.username && <p className="text-red-400 text-xs mt-1">{errors.username}</p>}
                </div>
                <div>
                  <label className="block text-[#8f98a0] text-xs mb-1.5 uppercase tracking-wide">E-posta</label>
                  <input
                    type="text"
                    value={registerForm.email}
                    onChange={e => { setRegisterForm({ ...registerForm, email: e.target.value }); setErrors({}); }}
                    placeholder="ornek@email.com"
                    className={inputClass('email')}
                    style={{ background: '#16202d' }}
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-[#8f98a0] text-xs mb-1.5 uppercase tracking-wide">Şifre</label>
                  <div className="relative">
                    <input
                      type={showPass ? 'text' : 'password'}
                      value={registerForm.password}
                      onChange={e => { setRegisterForm({ ...registerForm, password: e.target.value }); setErrors({}); }}
                      placeholder="En az 6 karakter"
                      className={inputClass('password') + ' pr-10'}
                      style={{ background: '#16202d' }}
                    />
                    <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8f98a0] hover:text-white">
                      {showPass ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
                    </button>
                  </div>
                  {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
                </div>
                <div>
                  <label className="block text-[#8f98a0] text-xs mb-1.5 uppercase tracking-wide">Şifre Tekrar</label>
                  <input
                    type="password"
                    value={registerForm.confirm}
                    onChange={e => { setRegisterForm({ ...registerForm, confirm: e.target.value }); setErrors({}); }}
                    placeholder="••••••••"
                    className={inputClass('confirm')}
                    style={{ background: '#16202d' }}
                  />
                  {errors.confirm && <p className="text-red-400 text-xs mt-1">{errors.confirm}</p>}
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 rounded text-white font-medium text-sm transition-colors disabled:opacity-70"
                  style={{ background: '#1a9fff' }}
                  onMouseEnter={e => { if (!loading) e.target.style.background = '#0d88e8'; }}
                  onMouseLeave={e => { if (!loading) e.target.style.background = '#1a9fff'; }}
                >
                  {loading ? 'Hesap oluşturuluyor...' : 'Hesap Oluştur'}
                </button>
                <p className="text-center text-[#8f98a0] text-sm">
                  Zaten hesabınız var mı?{' '}
                  <button type="button" onClick={() => { setTab('login'); setErrors({}); }} className="text-[#1a9fff] hover:underline">
                    Giriş yapın
                  </button>
                </p>
              </form>
            )}
          </div>
        </div>

        <p className="text-center text-[#8f98a0] text-xs mt-6">
          <Link to="/" className="hover:text-white transition-colors">Ana Sayfaya Dön</Link>
        </p>
      </div>
    </div>
  );
}
