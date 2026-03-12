import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FaStar, FaThumbsUp, FaThumbsDown, FaWindows, FaShoppingCart, FaGamepad } from 'react-icons/fa';
import { games } from '../data/games';
import { useAuth } from '../context/AuthContext';
import DownloadButton from '../components/DownloadButton';

export default function GameDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, addToLibrary, isInLibrary } = useAuth();
  const [activeImg, setActiveImg] = useState(0);
  const [added, setAdded] = useState(false);

  const game = games.find(g => g.id === parseInt(id));

  if (!game) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-white text-2xl mb-4">Oyun bulunamadı</h2>
        <Link to="/store" className="text-[#1a9fff] hover:underline">Mağazaya dön</Link>
      </div>
    );
  }

  const allImages = [game.image, ...game.screenshots].filter(Boolean);
  const owned = isInLibrary(game.id);

  function handleAddToLibrary() {
    if (!user) {
      navigate('/auth');
      return;
    }
    addToLibrary(game);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  const ratingColor = game.rating >= 90 ? '#4fa94d' : game.rating >= 70 ? '#1a9fff' : '#f59e0b';

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="mb-4">
        <Link to="/store" className="text-[#1a9fff] text-sm hover:underline">← Mağaza</Link>
        <span className="text-[#8f98a0] text-sm mx-2">/</span>
        <span className="text-[#c7d5e0] text-sm">{game.title}</span>
      </div>

      <h1 className="text-white text-2xl md:text-3xl font-bold mb-6">{game.title}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <div className="rounded-lg overflow-hidden mb-3 aspect-video" style={{ background: '#000' }}>
            <img
              src={allImages[activeImg]}
              alt={`${game.title} screenshot ${activeImg + 1}`}
              className="w-full h-full object-contain"
              onError={e => { e.target.src = `https://picsum.photos/seed/${game.id}det/800/450`; }}
            />
          </div>
          {allImages.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2">
              {allImages.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`flex-none w-24 h-14 rounded overflow-hidden border-2 transition-colors ${
                    i === activeImg ? 'border-[#1a9fff]' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" onError={e => { e.target.src = `https://picsum.photos/seed/${game.id}th${i}/120/67`; }} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="rounded-lg overflow-hidden">
            <img
              src={game.image}
              alt={game.title}
              className="w-full object-cover"
              style={{ height: '180px' }}
              onError={e => { e.target.src = `https://picsum.photos/seed/${game.id}card/300/140`; }}
            />
          </div>
          <p className="text-[#c7d5e0] text-sm leading-relaxed">{game.description}</p>

          <div className="flex items-center gap-2">
            <span className="text-[#8f98a0] text-sm">Puan:</span>
            <span className="text-sm font-semibold" style={{ color: ratingColor }}>{game.ratingLabel}</span>
            <span className="text-[#8f98a0] text-sm">({game.rating}%)</span>
          </div>

          <div>
            <div className="text-[#8f98a0] text-xs mb-1">Geliştirici</div>
            <div className="text-[#c7d5e0] text-sm">{game.developer}</div>
          </div>

          <div>
            <div className="text-[#8f98a0] text-xs mb-2">Etiketler</div>
            <div className="flex flex-wrap gap-1">
              {game.tags.map(tag => (
                <Link key={tag} to={`/store?q=${tag}`} className="px-2 py-0.5 rounded text-xs text-[#c7d5e0] hover:text-white hover:bg-[#4a6b8a] transition-colors" style={{ background: '#2a475e' }}>
                  {tag}
                </Link>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-lg" style={{ background: '#16202d' }}>
            <div className="flex items-center justify-between mb-3">
              {game.discount > 0 ? (
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 text-sm font-bold text-white rounded" style={{ background: '#4fa94d' }}>-{game.discount}%</span>
                    <span className="text-[#8f98a0] text-sm line-through">₺{game.originalPrice.toFixed(2)}</span>
                  </div>
                  <span className="text-[#acdbf5] text-2xl font-bold">₺{game.price.toFixed(2)}</span>
                </div>
              ) : (
                <span className="text-[#acdbf5] text-2xl font-bold">
                  {game.price === 0 ? 'Ücretsiz' : `₺${game.price.toFixed(2)}`}
                </span>
              )}
              <div className="flex items-center gap-1 text-[#8f98a0]">
                <FaWindows size={14} />
              </div>
            </div>

            {owned ? (
              <div className="space-y-2">
                <div className="flex items-center gap-2 justify-center py-2.5 rounded text-white font-medium text-sm" style={{ background: '#4fa94d' }}>
                  <FaGamepad /> Kütüphanenizde
                </div>
                <DownloadButton game={game} />
              </div>
            ) : (
              <div className="space-y-2">
                <button
                  onClick={handleAddToLibrary}
                  className="w-full flex items-center gap-2 justify-center py-2.5 rounded text-white font-medium text-sm transition-colors"
                  style={{ background: added ? '#4fa94d' : '#1a9fff' }}
                  onMouseEnter={e => { if (!added) e.currentTarget.style.background = '#0d88e8'; }}
                  onMouseLeave={e => { if (!added) e.currentTarget.style.background = '#1a9fff'; }}
                >
                  {added ? <><FaGamepad /> Eklendi!</> : <><FaShoppingCart /> {user ? 'Kütüphaneye Ekle' : 'Giriş Yaparak Ekle'}</>}
                </button>
                {added && <DownloadButton game={game} />}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <div className="p-6 rounded-lg mb-6" style={{ background: '#16202d' }}>
            <h2 className="text-white text-lg font-semibold mb-3">Oyun Hakkında</h2>
            <p className="text-[#c7d5e0] text-sm leading-relaxed">{game.longDescription}</p>
          </div>

          <div className="p-6 rounded-lg" style={{ background: '#16202d' }}>
            <h2 className="text-white text-lg font-semibold mb-4">Kullanıcı Yorumları</h2>
            <div className="flex items-center gap-3 mb-6 p-4 rounded-lg" style={{ background: '#1b2838' }}>
              <div className="text-4xl font-bold" style={{ color: ratingColor }}>{game.rating}%</div>
              <div>
                <div className="font-semibold" style={{ color: ratingColor }}>{game.ratingLabel}</div>
                <div className="text-[#8f98a0] text-sm">{game.reviews.length} inceleme</div>
              </div>
            </div>
            <div className="space-y-4">
              {game.reviews.map((review, i) => (
                <div key={i} className="p-4 rounded-lg border border-[#2a475e]" style={{ background: '#1b2838' }}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: '#2a475e' }}>
                      {review.user[0].toUpperCase()}
                    </div>
                    <span className="text-white text-sm font-medium">{review.user}</span>
                    <div className="ml-auto flex">
                      {[...Array(review.rating)].map((_, j) => (
                        <FaStar key={j} className="text-[#1a9fff]" size={12} />
                      ))}
                    </div>
                  </div>
                  <p className="text-[#c7d5e0] text-sm">{review.text}</p>
                  <div className="flex items-center gap-4 mt-3">
                    <button className="flex items-center gap-1 text-[#8f98a0] hover:text-white text-xs transition-colors">
                      <FaThumbsUp size={11} /> Yardımcı
                    </button>
                    <button className="flex items-center gap-1 text-[#8f98a0] hover:text-white text-xs transition-colors">
                      <FaThumbsDown size={11} /> Değil
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-5 rounded-lg h-fit" style={{ background: '#16202d' }}>
          <h3 className="text-white font-semibold mb-4">Sistem Bilgileri</h3>
          <div className="space-y-3 text-sm">
            {[
              { label: 'Çıkış Tarihi', value: new Date(game.releaseDate).toLocaleDateString('tr-TR') },
              { label: 'Geliştirici', value: game.developer },
              { label: 'Yayıncı', value: game.developer },
              { label: 'Platform', value: 'Windows, Mac, Linux' },
            ].map(item => (
              <div key={item.label} className="border-b border-[#2a475e] pb-3 last:border-0 last:pb-0">
                <div className="text-[#8f98a0] text-xs mb-0.5">{item.label}</div>
                <div className="text-[#c7d5e0]">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
