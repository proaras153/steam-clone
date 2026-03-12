import { Link } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';

export default function GameCard({ game }) {
  const finalPrice = game.price === 0 ? 'Ücretsiz' : `₺${game.price.toFixed(2)}`;
  const originalPrice = game.originalPrice > 0 ? `₺${game.originalPrice.toFixed(2)}` : null;

  return (
    <Link to={`/game/${game.id}`} className="block rounded-lg overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-xl group" style={{ background: '#16202d' }}>
      <div className="relative overflow-hidden aspect-video">
        <img
          src={game.image}
          alt={game.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={e => { e.target.src = `https://picsum.photos/seed/${game.id}/460/215`; }}
        />
        {game.discount > 0 && (
          <div className="absolute top-2 right-2 px-2 py-1 rounded text-white text-xs font-bold" style={{ background: '#4fa94d' }}>
            -{game.discount}%
          </div>
        )}
      </div>
      <div className="p-3">
        <h3 className="text-white text-sm font-medium truncate mb-1">{game.title}</h3>
        <div className="flex items-center gap-1 mb-2">
          <FaStar className="text-[#1a9fff]" size={10} />
          <span className="text-[#8f98a0] text-xs">{game.rating}%</span>
          <span className="text-[#8f98a0] text-xs">· {game.ratingLabel}</span>
        </div>
        <div className="flex items-center gap-2">
          {game.discount > 0 && (
            <span className="text-xs line-through text-[#8f98a0]">{originalPrice}</span>
          )}
          <span className={`text-sm font-semibold ${game.price === 0 ? 'text-[#4fa94d]' : 'text-[#acdbf5]'}`}>
            {finalPrice}
          </span>
          {game.discount > 0 && (
            <span className="ml-auto text-xs px-1.5 py-0.5 rounded font-bold text-white" style={{ background: '#4fa94d' }}>
              -{game.discount}%
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
