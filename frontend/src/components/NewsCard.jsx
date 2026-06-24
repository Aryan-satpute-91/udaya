import { Link } from 'react-router-dom';

const BADGE_CLASSES = {
  'विकास':   'bg-pink-100 text-pink-800',
  'शिक्षा':  'bg-blue-100 text-blue-800',
  'कृषि':    'bg-amber-100 text-amber-800',
  'स्वास्थ्य': 'bg-green-100 text-green-800',
  'सामान्य': 'bg-gray-100 text-gray-700',
};

export default function NewsCard({ article }) {
  const { _id, title, excerpt, category, imageUrl, publishedAt, author } = article;
  const date = new Date(publishedAt).toLocaleDateString('hi-IN', {
    day: 'numeric', month: 'long', year: 'numeric',
  });

  return (
    <article className="card-lift bg-white rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.07)] flex flex-col">
      {imageUrl && (
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-44 object-cover"
          loading="lazy"
        />
      )}
      <div className="p-5 flex flex-col flex-1">
        <span className={`text-xs font-bold px-3 py-1 rounded-full w-fit ${BADGE_CLASSES[category] || BADGE_CLASSES['सामान्य']}`}>
          {category}
        </span>
        <h3 className="font-semibold text-[#181d18] text-[17px] mt-3 mb-2 leading-snug line-clamp-2">{title}</h3>
        <p className="text-[#40493e] text-sm flex-1 line-clamp-3">{excerpt}</p>
        <div className="mt-4 flex items-center justify-between text-xs text-[#707a6d]">
          <span>📅 {date}</span>
          <span className="font-medium">{author}</span>
        </div>
        <Link
          to={`/samachar/${_id}`}
          className="mt-3 text-[#0C6124] font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all"
        >
          पूरा पढ़ें →
        </Link>
      </div>
    </article>
  );
}
