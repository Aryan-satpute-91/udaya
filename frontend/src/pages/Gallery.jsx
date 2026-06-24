import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { fetchGallery } from '../services/api';
import { X, ZoomIn } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

// Fallback images when DB is empty
const FALLBACK = [
  { _id:'1', title:'होली उत्सव', imageUrl:'https://images.unsplash.com/photo-1615639740561-cf5f6f9c66db?w=600&auto=format&fit=crop&q=70', categoryIdx: 4, caption:'रंगों का त्यौहार' },
  { _id:'2', title:'गेहूं की फसल', imageUrl:'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&auto=format&fit=crop&q=70', categoryIdx: 1, caption:'लहलहाते गेहूं के खेत' },
  { _id:'3', title:'नई सड़क', imageUrl:'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&auto=format&fit=crop&q=70', categoryIdx: 3, caption:'प्रधानमंत्री ग्राम सड़क' },
  { _id:'4', title:'डिजिटल क्लास', imageUrl:'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&auto=format&fit=crop&q=70', categoryIdx: 2, caption:'आधुनिक डिजिटल कक्षा' },
  { _id:'5', title:'दीपावली', imageUrl:'https://images.unsplash.com/photo-1605197584574-90f9c05eeaba?w=600&auto=format&fit=crop&q=70', categoryIdx: 4, caption:'दीपों की रोशनी' },
  { _id:'6', title:'सिंचाई', imageUrl:'https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?w=600&auto=format&fit=crop&q=70', categoryIdx: 1, caption:'ड्रिप सिंचाई' },
  { _id:'7', title:'सौर पैनल', imageUrl:'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&auto=format&fit=crop&q=70', categoryIdx: 3, caption:'500kW सौर ऊर्जा' },
  { _id:'8', title:'पुरस्कार', imageUrl:'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&auto=format&fit=crop&q=70', categoryIdx: 2, caption:'मेधावी छात्रों का सम्मान' },
  { _id:'9', title:'फसल उत्सव', imageUrl:'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&auto=format&fit=crop&q=70', categoryIdx: 4, caption:'हर्षोल्लास से मनाया फसल उत्सव' },
];

export default function Gallery() {
  const { t } = useTranslation();
  
  const [images, setImages]       = useState([]);
  const [filterIdx, setFilterIdx] = useState(0);
  const [lightbox, setLightbox]   = useState(null);
  const [loading, setLoading]     = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchGallery()
      .then(r => setImages(r.data.data?.length > 0 ? r.data.data : FALLBACK))
      .catch(() => setImages(FALLBACK))
      .finally(() => setLoading(false));
  }, []);

  // For backend images, assuming category name matches the old structure or we fallback
  // Here we assume fallback has categoryIdx for reliable filtering across languages
  const filtered = filterIdx === 0 ? images : images.filter(i => i.categoryIdx === filterIdx || i.category === t.gallery.categories[filterIdx]);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  useEffect(() => {
    const handler = e => { if (e.key === 'Escape') closeLightbox(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [closeLightbox]);

  useEffect(() => {
    document.body.style.overflow = lightbox ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [lightbox]);

  return (
    <div className="page-enter">
      {/* Hero */}
      <div className="relative h-[280px] md:h-[360px] overflow-hidden flex items-end">
        <img src="https://images.unsplash.com/photo-1548438294-1ad5d5f4f063?w=1400&auto=format&fit=crop&q=80" alt="Gallery" className="absolute inset-0 w-full h-full object-cover"/>
        <div className="absolute inset-0 bg-gradient-to-t from-[#181d18]/85 via-[#181d18]/40 to-transparent"/>
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-16 pb-10 w-full">
          <div className="flex items-center gap-2 text-white/60 text-sm mb-3">
            <Link to="/" className="hover:text-white">{t.nav.home}</Link><span>/</span><span className="text-white">{t.nav.gallery}</span>
          </div>
          <h1 className="font-['Yatra_One'] text-[28px] sm:text-[32px] md:text-[52px] text-white mb-3">{t.gallery.heading}</h1>
          <p className="text-white/80">{t.gallery.eyebrow}</p>
        </div>
      </div>

      <main className="py-16 md:py-20 px-4 md:px-16">
        <div className="max-w-7xl mx-auto">

          {/* Filter buttons */}
          <div className="flex flex-wrap gap-3 justify-center mb-10">
            {t.gallery.categories.map((catLabel, idx) => (
              <button
                key={catLabel}
                onClick={() => setFilterIdx(idx)}
                className={`px-4 py-1.5 sm:px-5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  filterIdx === idx
                    ? 'bg-[#0C6124] text-white shadow-md scale-105'
                    : 'bg-white border border-[#bfc9bb] text-[#40493e] hover:border-[#0C6124]'
                }`}
              >{catLabel}</button>
            ))}
          </div>

          {/* Grid */}
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[1,2,3,4,5,6].map(i => <div key={i} className="aspect-square bg-gray-200 rounded-2xl animate-pulse"/>)}
            </div>
          ) : (
            <div className="columns-2 md:columns-3 gap-4 space-y-4">
              {filtered.map((img, idx) => (
                <div
                  key={img._id}
                  className="break-inside-avoid relative group cursor-pointer rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.07)] card-lift"
                  onClick={() => setLightbox(img)}
                >
                  <img
                    src={img.imageUrl}
                    alt={img.title}
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <div>
                      <p className="text-white font-semibold text-sm">{img.title}</p>
                      <p className="text-white/70 text-xs">{img.caption}</p>
                    </div>
                    <div className="absolute top-3 right-3">
                      <ZoomIn size={20} className="text-white"/>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {filtered.length === 0 && !loading && (
            <div className="text-center py-20 text-[#40493e]">
              <div className="text-5xl mb-4">🖼️</div>
              <p className="text-lg font-medium">No images in this category</p>
            </div>
          )}
        </div>
      </main>

      {/* Lightbox */}
      {lightbox && (
        <div
          id="lightbox-overlay"
          className="fixed inset-0 z-[100] bg-black/85 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div className="relative max-w-4xl w-full" onClick={e => e.stopPropagation()}>
            <button
              onClick={closeLightbox}
              className="absolute -top-10 right-0 text-white hover:text-gray-300 transition-colors"
              aria-label="Close"
            ><X size={28}/></button>
            <img src={lightbox.imageUrl} alt={lightbox.title} className="w-full max-h-[80vh] object-contain rounded-xl"/>
            <div className="mt-4 text-center">
              <p className="text-white font-semibold">{lightbox.title}</p>
              {lightbox.caption && <p className="text-white/70 text-sm mt-1">{lightbox.caption}</p>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
