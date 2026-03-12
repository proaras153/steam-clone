import { useState, useEffect, useRef } from 'react';
import { FaDownload, FaTimes, FaCheck, FaPlay, FaFolder } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const DOWNLOAD_SPEEDS = ['1.2 MB/s', '3.4 MB/s', '7.8 MB/s', '12.3 MB/s', '5.6 MB/s'];

function formatSize(mb) {
  if (mb >= 1024) return `${(mb / 1024).toFixed(1)} GB`;
  return `${mb} MB`;
}

export default function DownloadButton({ game }) {
  const { user, isInLibrary, addToLibrary, setDownloadStatus, getDownloadStatus } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('idle');
  const [speed, setSpeed] = useState('');
  const intervalRef = useRef(null);

  const status = getDownloadStatus(game.id);
  const inLibrary = isInLibrary(game.id);
  const gameSize = ((game.id * 137 + 512) % 40000 + 1000);

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  function startDownload() {
    if (!user) return;
    addToLibrary(game);
    setShowModal(true);
    setProgress(0);
    setPhase('downloading');
    setDownloadStatus(game.id, 'downloading');

    let current = 0;
    intervalRef.current = setInterval(() => {
      const increment = Math.random() * 3 + 0.5;
      current = Math.min(current + increment, 100);
      setProgress(Math.floor(current));
      setSpeed(DOWNLOAD_SPEEDS[Math.floor(Math.random() * DOWNLOAD_SPEEDS.length)]);

      if (current >= 100) {
        clearInterval(intervalRef.current);
        setPhase('installing');
        setTimeout(() => {
          setPhase('complete');
          setDownloadStatus(game.id, 'installed');
        }, 1500);
      }
    }, 120);
  }

  function cancelDownload() {
    clearInterval(intervalRef.current);
    setPhase('idle');
    setProgress(0);
    setDownloadStatus(game.id, null);
    setShowModal(false);
  }

  function closeModal() {
    setShowModal(false);
  }

  if (!user) return null;

  const btnBase = "w-full flex items-center gap-2 justify-center py-2.5 rounded text-white font-medium text-sm transition-colors mt-2";

  return (
    <>
      {status === 'installed' ? (
        <div className="space-y-2 mt-2">
          <div className={`${btnBase}`} style={{ background: '#4fa94d', cursor: 'default' }}>
            <FaCheck size={12} /> Kurulu
          </div>
          <button
            className={`${btnBase}`}
            style={{ background: '#2a475e' }}
            onMouseEnter={e => e.currentTarget.style.background = '#3a5f7e'}
            onMouseLeave={e => e.currentTarget.style.background = '#2a475e'}
          >
            <FaPlay size={11} /> Oyna
          </button>
        </div>
      ) : status === 'downloading' ? (
        <button
          onClick={() => setShowModal(true)}
          className={`${btnBase}`}
          style={{ background: '#1a9fff' }}
        >
          <FaDownload size={12} /> İndiriliyor...
        </button>
      ) : (
        <button
          onClick={startDownload}
          className={`${btnBase}`}
          style={{ background: '#4fa94d' }}
          onMouseEnter={e => e.currentTarget.style.background = '#3d8c3c'}
          onMouseLeave={e => e.currentTarget.style.background = '#4fa94d'}
        >
          <FaDownload size={12} /> İndir ({formatSize(gameSize)})
        </button>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.7)' }}>
          <div className="w-full max-w-md rounded-xl overflow-hidden shadow-2xl" style={{ background: '#1b2838', border: '1px solid #2a475e' }}>
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#2a475e]">
              <div className="flex items-center gap-3">
                <FaDownload className="text-[#1a9fff]" />
                <span className="text-white font-semibold text-sm">Steam İndirme</span>
              </div>
              {phase === 'complete' && (
                <button onClick={closeModal} className="text-[#8f98a0] hover:text-white transition-colors">
                  <FaTimes />
                </button>
              )}
            </div>

            <div className="p-5">
              <div className="flex gap-3 mb-5">
                <img
                  src={game.image}
                  alt={game.title}
                  className="w-20 h-12 rounded object-cover flex-none"
                  onError={e => { e.target.src = `https://picsum.photos/seed/${game.id}/80/48`; }}
                />
                <div>
                  <div className="text-white font-medium text-sm">{game.title}</div>
                  <div className="text-[#8f98a0] text-xs mt-0.5">{game.developer}</div>
                  <div className="text-[#8f98a0] text-xs">Boyut: {formatSize(gameSize)}</div>
                </div>
              </div>

              {phase === 'downloading' && (
                <>
                  <div className="flex items-center justify-between text-xs text-[#8f98a0] mb-2">
                    <span>İndiriliyor...</span>
                    <span>{speed}</span>
                  </div>
                  <div className="w-full rounded-full h-3 mb-2" style={{ background: '#16202d' }}>
                    <div
                      className="h-3 rounded-full transition-all duration-100"
                      style={{ width: `${progress}%`, background: 'linear-gradient(to right, #1a9fff, #4fa94d)' }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs mb-4">
                    <span className="text-[#c7d5e0]">{progress}%</span>
                    <span className="text-[#8f98a0]">
                      {formatSize(Math.floor(gameSize * progress / 100))} / {formatSize(gameSize)}
                    </span>
                  </div>
                  <button
                    onClick={cancelDownload}
                    className="w-full py-2 rounded text-sm text-[#8f98a0] hover:text-white border border-[#4a6b8a] hover:border-[#8f98a0] transition-colors"
                  >
                    İptal Et
                  </button>
                </>
              )}

              {phase === 'installing' && (
                <>
                  <div className="text-xs text-[#8f98a0] mb-2">Kuruluyor...</div>
                  <div className="w-full rounded-full h-3 mb-4" style={{ background: '#16202d' }}>
                    <div className="h-3 rounded-full animate-pulse" style={{ width: '100%', background: '#1a9fff' }} />
                  </div>
                  <p className="text-[#8f98a0] text-xs text-center">Lütfen bekleyin...</p>
                </>
              )}

              {phase === 'complete' && (
                <div className="text-center">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3" style={{ background: 'rgba(79,169,77,0.15)' }}>
                    <FaCheck className="text-[#4fa94d]" size={24} />
                  </div>
                  <p className="text-white font-semibold mb-1">Kurulum Tamamlandı!</p>
                  <p className="text-[#8f98a0] text-sm mb-5">{game.title} başarıyla kuruldu.</p>
                  <div className="flex gap-3">
                    <button
                      onClick={closeModal}
                      className="flex-1 py-2 rounded text-sm text-[#c7d5e0] border border-[#4a6b8a] hover:bg-[#2a475e] transition-colors flex items-center justify-center gap-1"
                    >
                      <FaFolder size={11} /> Kütüphane
                    </button>
                    <button
                      onClick={closeModal}
                      className="flex-1 py-2 rounded text-sm text-white font-medium transition-colors flex items-center justify-center gap-1"
                      style={{ background: '#4fa94d' }}
                      onMouseEnter={e => e.currentTarget.style.background = '#3d8c3c'}
                      onMouseLeave={e => e.currentTarget.style.background = '#4fa94d'}
                    >
                      <FaPlay size={11} /> Oyna
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
