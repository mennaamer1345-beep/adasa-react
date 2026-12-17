import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, Clock, ArrowLeft } from 'lucide-react';
import blogData from '../data/blogData.json';

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredArticles = blogData.articles.filter(
    (article) =>
      article.title.includes(query) ||
      article.excerpt.includes(query) ||
      article.category.includes(query) ||
      article.author.name.includes(query)
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#181818] border border-white/10 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
          <Search className="w-5 h-5 text-orange-500 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث عن مقالة، تصنيف، أو كاتب..."
            className="w-full bg-transparent text-white placeholder-neutral-500 focus:outline-none text-base"
          />
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-4 space-y-2">
          {filteredArticles.length > 0 ? (
            filteredArticles.map((article) => (
              <Link
                key={article.id}
                to={`/article/${article.id}`}
                onClick={onClose}
                className="flex items-center justify-between gap-4 p-3 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-all group"
              >
                <div className="flex items-center gap-3.5">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-14 h-14 rounded-lg object-cover shrink-0"
                  />
                  <div>
                    <span className="text-xs text-orange-400 font-semibold">{article.category}</span>
                    <h4 className="text-sm font-bold text-white group-hover:text-orange-400 transition-colors">
                      {article.title}
                    </h4>
                    <div className="flex items-center gap-2 text-xs text-neutral-400 mt-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                </div>
                <ArrowLeft className="w-4 h-4 text-neutral-500 group-hover:text-orange-400 transition-colors shrink-0" />
              </Link>
            ))
          ) : (
            <div className="text-center py-10 text-neutral-400 text-sm">
              لا توجد مقالات مطابقة لبحثك "{query}"
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
