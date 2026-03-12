import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FaSearch, FaFilter, FaTimes } from 'react-icons/fa';
import { games, genres } from '../data/games';
import GameCard from '../components/GameCard';

export default function StorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [selectedGenre, setSelectedGenre] = useState('Tümü');
  const [sortBy, setSortBy] = useState('popular');
  const [priceFilter, setPriceFilter] = useState('all');
  const [showFilter, setShowFilter] = useState(false);

  useEffect(() => {
    const q = searchParams.get('q');
    if (q) setSearch(q);
  }, [searchParams]);

  let filtered = [...games];

  if (search.trim()) {
    filtered = filtered.filter(g =>
      g.title.toLowerCase().includes(search.toLowerCase()) ||
      g.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
    );
  }

  if (selectedGenre !== 'Tümü') {
    filtered = filtered.filter(g =>
      g.genres.includes(selectedGenre) || g.tags.includes(selectedGenre)
    );
  }

  if (priceFilter === 'free') filtered = filtered.filter(g => g.price === 0);
  else if (priceFilter === 'paid') filtered = filtered.filter(g => g.price > 0);
  else if (priceFilter === 'discounted') filtered = filtered.filter(g => g.discount > 0);
  else if (priceFilter === 'under100') filtered = filtered.filter(g => g.price > 0 && g.price < 100);
  else if (priceFilter === 'under300') filtered = filtered.filter(g => g.price > 0 && g.price < 300);

  if (sortBy === 'popular') filtered.sort((a, b) => b.rating - a.rating);
  else if (sortBy === 'price_asc') filtered.sort((a, b) => a.price - b.price);
  else if (sortBy === 'price_desc') filtered.sort((a, b) => b.price - a.price);
  else if (sortBy === 'name') filtered.sort((a, b) => a.title.localeCompare(b.title));
  else if (sortBy === 'new') filtered.sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate));

  const Sidebar = () => (
    <div className="w-64 flex-none space-y-6">
      <div>
        <h3 className="text-white text-sm font-semibold uppercase tracking-wide mb-3">Türler</h3>
        <ul className="space-y-1">
          {genres.map(g => (
            <li key={g}>
              <button
                onClick={() => setSelectedGenre(g)}
                className={`w-full text-left px-3 py-1.5 rounded text-sm transition-colors ${
                  selectedGenre === g
                    ? 'text-white font-medium'
                    : 'text-[#8f98a0] hover:text-white hover:bg-[#2a475e]'
                }`}
                style={selectedGenre === g ? { background: '#1a9fff' } : {}}
              >
                {g}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-white text-sm font-semibold uppercase tracking-wide mb-3">Fiyat</h3>
        <ul className="space-y-1">
          {[
            { value: 'all', label: 'Tümü' },
            { value: 'free', label: 'Ücretsiz' },
            { value: 'paid', label: 'Ücretli' },
            { value: 'discounted', label: 'İndirimli' },
            { value: 'under100', label: '₺100 altı' },
            { value: 'under300', label: '₺300 altı' },
          ].map(opt => (
            <li key={opt.value}>
              <button
                onClick={() => setPriceFilter(opt.value)}
                className={`w-full text-left px-3 py-1.5 rounded text-sm transition-colors ${
                  priceFilter === opt.value
                    ? 'text-white font-medium'
                    : 'text-[#8f98a0] hover:text-white hover:bg-[#2a475e]'
                }`}
                style={priceFilter === opt.value ? { background: '#1a9fff' } : {}}
              >
                {opt.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-white text-2xl font-bold">Mağaza</h1>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8f98a0]" size={12} />
            <input
              type="text"
              value={search}
              onChange={e => { setSearch(e.target.value); setSearchParams(e.target.value ? { q: e.target.value } : {}); }}
              placeholder="Oyun ara..."
              className="w-full pl-8 pr-3 py-2 rounded text-sm text-[#c7d5e0] placeholder-[#8f98a0] focus:outline-none focus:ring-1 focus:ring-[#1a9fff]"
              style={{ background: '#316282' }}
            />
          </div>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="px-3 py-2 rounded text-sm text-[#c7d5e0] focus:outline-none cursor-pointer"
            style={{ background: '#2a475e' }}
          >
            <option value="popular">Popülerlik</option>
            <option value="new">En Yeni</option>
            <option value="price_asc">Fiyat (Düşük-Yüksek)</option>
            <option value="price_desc">Fiyat (Yüksek-Düşük)</option>
            <option value="name">İsme Göre</option>
          </select>
          <button
            onClick={() => setShowFilter(!showFilter)}
            className="lg:hidden flex items-center gap-1 px-3 py-2 rounded text-sm text-[#c7d5e0] transition-colors"
            style={{ background: '#2a475e' }}
          >
            <FaFilter size={12} /> Filtre
          </button>
        </div>
      </div>

      <div className="flex gap-6">
        <div className="hidden lg:block">
          <Sidebar />
        </div>

        {showFilter && (
          <div className="fixed inset-0 z-50 lg:hidden" onClick={() => setShowFilter(false)}>
            <div className="absolute inset-0 bg-black/60" />
            <div className="absolute left-0 top-0 bottom-0 w-72 p-6 overflow-y-auto" style={{ background: '#1b2838' }} onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-white font-semibold">Filtreler</h3>
                <button onClick={() => setShowFilter(false)} className="text-[#8f98a0] hover:text-white"><FaTimes /></button>
              </div>
              <Sidebar />
            </div>
          </div>
        )}

        <div className="flex-1">
          <p className="text-[#8f98a0] text-sm mb-4">{filtered.length} oyun bulundu</p>
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-[#8f98a0] text-lg">Oyun bulunamadı.</p>
              <p className="text-[#8f98a0] text-sm mt-2">Farklı filtreler deneyin.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map(game => (
                <GameCard key={game.id} game={game} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
