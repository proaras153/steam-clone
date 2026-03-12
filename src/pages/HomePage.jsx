import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { FaChevronLeft, FaChevronRight, FaStar } from 'react-icons/fa';
import { games, discountedGames } from '../data/games';
import HeroSlider from '../components/HeroSlider';
import GameCard from '../components/GameCard';

function ScrollRow({ title, items, viewAllLink }) {
  const rowRef = useRef(null);

  function scroll(dir) {
    if (rowRef.current) {
      rowRef.current.scrollBy({ left: dir * 300, behavior: 'smooth' });
    }
  }

  return (
    <section className="mb-10">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-white text-xl font-bold">{title}</h2>
        <div className="flex items-center gap-2">
          <Link to={viewAllLink} className="text-[#1a9fff] text-sm hover:underline">Tümünü Gör</Link>
          <button onClick={() => scroll(-1)} className="w-7 h-7 rounded flex items-center justify-center text-[#c7d5e0] hover:bg-[#2a475e] transition-colors">
            <FaChevronLeft size={12} />
          </button>
          <button onClick={() => scroll(1)} className="w-7 h-7 rounded flex items-center justify-center text-[#c7d5e0] hover:bg-[#2a475e] transition-colors">
            <FaChevronRight size={12} />
          </button>
        </div>
      </div>
      <div ref={rowRef} className="flex gap-4 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {items.map(game => (
          <div key={game.id} className="flex-none w-48">
            <GameCard game={game} />
          </div>
        ))}
      </div>
    </section>
  );
}

function SpecialOfferRow({ games }) {
  return (
    <section className="mb-10">
      <h2 className="text-white text-xl font-bold mb-4">Özel Teklifler</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {games.map(game => (
          <Link key={game.id} to={`/game/${game.id}`} className="flex gap-3 p-3 rounded-lg hover:bg-[#2a475e] transition-colors group" style={{ background: '#16202d' }}>
            <img
              src={game.image}
              alt={game.title}
              className="w-32 h-18 rounded object-cover flex-none"
              style={{ height: '72px' }}
              onError={e => { e.target.src = `https://picsum.photos/seed/${game.id}s/230/107`; }}
            />
            <div className="flex-1 min-w-0">
              <h3 className="text-white text-sm font-medium truncate group-hover:text-[#1a9fff] transition-colors">{game.title}</h3>
              <div className="flex items-center gap-1 mt-1">
                <FaStar className="text-[#1a9fff]" size={10} />
                <span className="text-[#8f98a0] text-xs">{game.rating}%</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <span className="px-2 py-0.5 text-xs font-bold text-white rounded" style={{ background: '#4fa94d' }}>-{game.discount}%</span>
                <span className="text-[#8f98a0] text-xs line-through">₺{game.originalPrice.toFixed(2)}</span>
                <span className="text-[#acdbf5] text-sm font-semibold">₺{game.price.toFixed(2)}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  const topRated = [...games].sort((a, b) => b.rating - a.rating).slice(0, 8);
  const newReleases = [...games].sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate)).slice(0, 8);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="mb-10">
        <HeroSlider />
      </div>

      <ScrollRow title="En Çok Satanlar" items={topRated} viewAllLink="/store" />
      <SpecialOfferRow games={discountedGames.slice(0, 6)} />
      <ScrollRow title="Yeni Çıkanlar" items={newReleases} viewAllLink="/store" />

      <section className="mb-10 p-6 rounded-xl text-center" style={{ background: 'linear-gradient(135deg, #1a3a5c, #2a475e)' }}>
        <h2 className="text-white text-2xl font-bold mb-2">Steam'e Hoş Geldiniz</h2>
        <p className="text-[#c7d5e0] text-sm mb-5 max-w-md mx-auto">
          50.000'den fazla oyun, indirimler ve daha fazlası için hesap oluşturun.
        </p>
        <Link
          to="/auth?tab=register"
          className="inline-block px-6 py-2.5 rounded text-white font-semibold transition-colors"
          style={{ background: '#1a9fff' }}
          onMouseEnter={e => e.target.style.background = '#0d88e8'}
          onMouseLeave={e => e.target.style.background = '#1a9fff'}
        >
          Ücretsiz Hesap Oluştur
        </Link>
      </section>
    </div>
  );
}
