import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaUser, FaGamepad, FaSignOutAlt, FaStar, FaTrophy, FaDownload, FaPlay, FaCheck } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import GameCard from '../components/GameCard';
import DownloadButton from '../components/DownloadButton';

export default function ProfilePage() {
  const { user, library, logout, getDownloadStatus } = useAuth();
  const [activeTab, setActiveTab] = useState('library');

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-white text-2xl mb-4">Giriş yapmanız gerekiyor</h2>
        <Link to="/auth" className="inline-block px-6 py-2.5 rounded text-white font-medium" style={{ background: '#1a9fff' }}>
          Giriş Yap
        </Link>
      </div>
    );
  }

  const joinDate = new Date(user.joinDate).toLocaleDateString('tr-TR', { year: 'numeric', month: 'long' });

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="rounded-xl overflow-hidden mb-6" style={{ background: 'linear-gradient(135deg, #1a3a5c, #2a475e)' }}>
        <div className="h-32 relative" style={{ background: 'linear-gradient(135deg, #0d2137, #1a3a5c)' }}>
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, #1a9fff 0, #1a9fff 1px, transparent 0, transparent 50%)',
            backgroundSize: '20px 20px'
          }} />
        </div>
        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 -mt-10">
            <div className="w-20 h-20 rounded-full border-4 border-[#1b2838] flex items-center justify-center text-3xl font-bold text-white flex-none"
              style={{ background: 'linear-gradient(135deg, #1a9fff, #0d88e8)' }}>
              {user.username[0].toUpperCase()}
            </div>
            <div className="flex-1">
              <h1 className="text-white text-2xl font-bold">{user.username}</h1>
              <p className="text-[#8f98a0] text-sm">{user.email}</p>
              <p className="text-[#8f98a0] text-xs mt-1">{joinDate} tarihinden beri üye</p>
            </div>
            <button
              onClick={logout}
              className="flex items-center gap-2 px-4 py-2 rounded text-[#c7d5e0] text-sm hover:text-white transition-colors border border-[#4a6b8a] hover:border-[#8f98a0]"
            >
              <FaSignOutAlt size={13} /> Çıkış Yap
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-6">
            {[
              { icon: FaGamepad, label: 'Oyun', value: library.length },
              { icon: FaStar, label: 'Seviye', value: user.level },
              { icon: FaTrophy, label: 'Başarım', value: library.length * 5 },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="text-center p-3 rounded-lg" style={{ background: 'rgba(27,40,56,0.6)' }}>
                <Icon className="text-[#1a9fff] mx-auto mb-1" size={18} />
                <div className="text-white text-xl font-bold">{value}</div>
                <div className="text-[#8f98a0] text-xs">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex border-b border-[#2a475e] mb-6">
        {[
          { id: 'library', icon: FaGamepad, label: 'Kütüphane' },
          { id: 'profile', icon: FaUser, label: 'Profil' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab.id
                ? 'border-[#1a9fff] text-white'
                : 'border-transparent text-[#8f98a0] hover:text-white'
            }`}
          >
            <tab.icon size={13} /> {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'library' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white text-lg font-semibold">Kütüphanem ({library.length} oyun)</h2>
          </div>
          {library.length === 0 ? (
            <div className="text-center py-16 rounded-xl" style={{ background: '#16202d' }}>
              <FaGamepad className="text-[#4a6b8a] mx-auto mb-3" size={48} />
              <p className="text-[#c7d5e0] text-lg mb-2">Kütüphaneniz boş</p>
              <p className="text-[#8f98a0] text-sm mb-5">Mağazadan oyun ekleyerek başlayın.</p>
              <Link to="/store" className="inline-block px-5 py-2.5 rounded text-white font-medium text-sm" style={{ background: '#1a9fff' }}>
                Mağazaya Git
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {library.map(game => {
                const dlStatus = getDownloadStatus(game.id);
                return (
                  <div key={game.id} className="rounded-lg overflow-hidden" style={{ background: '#16202d' }}>
                    <GameCard game={game} />
                    <div className="px-3 pb-3">
                      {dlStatus === 'installed' ? (
                        <button className="w-full flex items-center gap-2 justify-center py-2 rounded text-white text-sm font-medium" style={{ background: '#4fa94d' }}>
                          <FaPlay size={11} /> Oyna
                        </button>
                      ) : dlStatus === 'downloading' ? (
                        <div className="flex items-center gap-2 justify-center py-2 rounded text-sm text-[#1a9fff]" style={{ background: '#16202d', border: '1px solid #1a9fff' }}>
                          <FaDownload size={11} /> İndiriliyor...
                        </div>
                      ) : (
                        <DownloadButton game={game} />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === 'profile' && (
        <div className="max-w-lg">
          <div className="p-6 rounded-xl space-y-4" style={{ background: '#16202d' }}>
            <h2 className="text-white font-semibold text-lg mb-4">Hesap Bilgileri</h2>
            {[
              { label: 'Kullanıcı Adı', value: user.username },
              { label: 'E-posta', value: user.email },
              { label: 'Üyelik Tarihi', value: joinDate },
              { label: 'Kütüphane', value: `${library.length} oyun` },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between py-3 border-b border-[#2a475e] last:border-0">
                <span className="text-[#8f98a0] text-sm">{item.label}</span>
                <span className="text-[#c7d5e0] text-sm font-medium">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
