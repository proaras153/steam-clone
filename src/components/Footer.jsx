import { Link } from 'react-router-dom';
import { FaSteam, FaTwitter, FaFacebook, FaYoutube } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#2a475e]" style={{ background: '#171a21' }}>
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <FaSteam className="text-[#1a9fff]" size={24} />
              <span className="text-white font-bold text-lg">STEAM</span>
            </div>
            <p className="text-[#8f98a0] text-sm leading-relaxed">
              Dünya'nın en büyük dijital oyun mağazası. 50.000'den fazla oyun, DLC ve yazılım.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="text-[#8f98a0] hover:text-white transition-colors"><FaTwitter size={18} /></a>
              <a href="#" className="text-[#8f98a0] hover:text-white transition-colors"><FaFacebook size={18} /></a>
              <a href="#" className="text-[#8f98a0] hover:text-white transition-colors"><FaYoutube size={18} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Mağaza</h4>
            <ul className="space-y-2">
              {['Yeni Çıkanlar', 'Çok Satanlar', 'Özel Teklifler', 'Ücretsiz Oyunlar'].map(item => (
                <li key={item}>
                  <Link to="/store" className="text-[#8f98a0] text-sm hover:text-white transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Topluluk</h4>
            <ul className="space-y-2">
              {['Forumlar', 'Tartışmalar', 'Rehberler', 'Piyasa'].map(item => (
                <li key={item}>
                  <a href="#" className="text-[#8f98a0] text-sm hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Yardım</h4>
            <ul className="space-y-2">
              {['Steam Desteği', 'Gizlilik Politikası', 'Kullanım Şartları', 'Hakkımızda'].map(item => (
                <li key={item}>
                  <a href="#" className="text-[#8f98a0] text-sm hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[#2a475e] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#8f98a0] text-xs">
            © 2024 Steam Clone. Tüm hakları saklıdır.
          </p>
          <p className="text-[#8f98a0] text-xs">
            Bu site eğitim amaçlı yapılmıştır. Steam, Valve Corporation'ın tescilli markasıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
