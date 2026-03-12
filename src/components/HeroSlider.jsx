import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { featuredGames } from '../data/games';

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      goNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [current]);

  function goNext() {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrent(prev => (prev + 1) % featuredGames.length);
      setIsTransitioning(false);
    }, 300);
  }

  function goPrev() {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrent(prev => (prev - 1 + featuredGames.length) % featuredGames.length);
      setIsTransitioning(false);
    }, 300);
  }

  const game = featuredGames[current];

  return (
    <div className="relative w-full overflow-hidden rounded-lg" style={{ maxHeight: '480px' }}>
      <div
        className="relative w-full"
        style={{ paddingBottom: '42%', minHeight: '300px' }}
      >
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{ opacity: isTransitioning ? 0 : 1 }}
        >
          <img
            src={game.image}
            alt={game.title}
            className="w-full h-full object-cover"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
            onError={e => { e.target.src = `https://picsum.photos/seed/${game.id}hero/1280/530`; }}
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(27,40,56,0.95) 0%, rgba(27,40,56,0.5) 50%, rgba(27,40,56,0.1) 100%)' }} />
          <div className="absolute inset-0 flex items-end p-8 pb-12">
            <div className="max-w-lg">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">{game.title}</h2>
              <p className="text-[#c7d5e0] text-sm mb-3 line-clamp-2">{game.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {game.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="px-2 py-1 text-xs rounded text-[#c7d5e0]" style={{ background: 'rgba(42,71,94,0.8)' }}>{tag}</span>
                ))}
              </div>
              <div className="flex items-center gap-4">
                <div>
                  {game.discount > 0 && (
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 text-sm font-bold text-white rounded" style={{ background: '#4fa94d' }}>-{game.discount}%</span>
                      <span className="text-[#8f98a0] text-sm line-through">₺{game.originalPrice.toFixed(2)}</span>
                    </div>
                  )}
                  <span className="text-[#acdbf5] text-xl font-bold">
                    {game.price === 0 ? 'Ücretsiz' : `₺${game.price.toFixed(2)}`}
                  </span>
                </div>
                <Link
                  to={`/game/${game.id}`}
                  className="px-5 py-2 rounded text-white font-medium text-sm transition-colors"
                  style={{ background: '#1a9fff' }}
                  onMouseEnter={e => e.target.style.background = '#0d88e8'}
                  onMouseLeave={e => e.target.style.background = '#1a9fff'}
                >
                  Mağazaya Git
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={goPrev}
        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-white transition-colors z-10"
        style={{ background: 'rgba(0,0,0,0.5)' }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(26,159,255,0.8)'}
        onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0.5)'}
      >
        <FaChevronLeft />
      </button>
      <button
        onClick={goNext}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-white transition-colors z-10"
        style={{ background: 'rgba(0,0,0,0.5)' }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(26,159,255,0.8)'}
        onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0.5)'}
      >
        <FaChevronRight />
      </button>

      <div className="absolute bottom-4 right-6 flex gap-2 z-10">
        {featuredGames.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className="w-2 h-2 rounded-full transition-colors"
            style={{ background: i === current ? '#1a9fff' : 'rgba(199,213,224,0.5)' }}
          />
        ))}
      </div>

      <div className="absolute bottom-0 left-0 right-0 flex gap-1 z-10">
        {featuredGames.map((g, i) => (
          <button
            key={g.id}
            onClick={() => setCurrent(i)}
            className={`flex-1 h-16 overflow-hidden border-b-2 transition-all ${i === current ? 'border-[#1a9fff]' : 'border-transparent opacity-60 hover:opacity-80'}`}
            style={{ display: 'none' }}
          />
        ))}
      </div>
    </div>
  );
}
