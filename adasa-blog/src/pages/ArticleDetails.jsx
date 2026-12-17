import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Clock, Calendar, ArrowRight, Share2 } from 'lucide-react';
import blogData from '../data/blogData.json';
import Newsletter from '../components/Newsletter';

export default function ArticleDetails() {
  const { id } = useParams();
  const article = blogData.articles.find((a) => a.id === id);

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="text-3xl font-extrabold text-white mb-4">المقال غير موجود</h1>
        <p className="text-neutral-400 mb-8">عذراً، لم نتمكن من العثور على المقال المطلوب.</p>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-full"
        >
          <ArrowRight className="w-4 h-4" />
          <span>العودة إلى المدونة</span>
        </Link>
      </div>
    );
  }

  const relatedArticles = blogData.articles
    .filter((a) => a.category === article.category && a.id !== article.id)
    .slice(0, 2);

  return (
    <div>
      <article className="max-w-4xl mx-auto px-4 sm:px-6 pt-12 pb-16">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-neutral-400 hover:text-orange-400 text-sm font-semibold mb-8 transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
          <span>العودة إلى المدونة</span>
        </Link>

        <div className="flex flex-wrap items-center gap-3 text-xs mb-5">
          <span className="bg-orange-500/15 text-orange-400 border border-orange-500/30 font-bold px-3.5 py-1 rounded-full">
            {article.category}
          </span>
          <span className="flex items-center gap-1 text-neutral-400">
            <Clock className="w-3.5 h-3.5" />
            {article.readTime}
          </span>
          <span className="flex items-center gap-1 text-neutral-400">
            <Calendar className="w-3.5 h-3.5" />
            {article.date}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight mb-8">
          {article.title}
        </h1>

        <div className="flex items-center justify-between py-4 border-y border-white/10 mb-8">
          <div className="flex items-center gap-3">
            <img
              src={article.author.avatar}
              alt={article.author.name}
              className="w-11 h-11 rounded-full object-cover border border-white/10"
            />
            <div>
              <p className="text-sm font-bold text-white">{article.author.name}</p>
              <p className="text-xs text-neutral-400">{article.author.role}</p>
            </div>
          </div>

          <button
            onClick={() => navigator.clipboard?.writeText(window.location.href)}
            className="inline-flex items-center gap-2 bg-[#1a1a1a] hover:bg-white/10 border border-white/10 text-neutral-300 text-xs font-semibold px-4 py-2 rounded-full transition-colors"
          >
            <Share2 className="w-3.5 h-3.5 text-orange-500" />
            <span>نسخ رابط المقال</span>
          </button>
        </div>

        <div className="rounded-3xl overflow-hidden mb-10 border border-white/10">
          <img
            src={article.image}
            alt={article.title}
            className="w-full max-h-[480px] object-cover"
          />
        </div>

        <div className="space-y-6 text-neutral-300 text-base sm:text-lg leading-loose">
          <p className="text-white font-semibold text-lg sm:text-xl leading-relaxed">
            {article.excerpt}
          </p>
          {article.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {relatedArticles.length > 0 && (
          <div className="mt-16 pt-12 border-t border-white/10">
            <h3 className="text-2xl font-extrabold text-white mb-6">مقالات ذات صلة</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/article/${rel.id}`}
                  className="bg-[#161616] border border-white/10 hover:border-orange-500/40 rounded-2xl p-4 flex items-center gap-4 transition-all group"
                >
                  <img
                    src={rel.image}
                    alt={rel.title}
                    className="w-20 h-20 rounded-xl object-cover shrink-0"
                  />
                  <div>
                    <span className="text-xs text-orange-400 font-semibold">{rel.category}</span>
                    <h4 className="text-sm font-bold text-white group-hover:text-orange-400 transition-colors line-clamp-2 mt-1">
                      {rel.title}
                    </h4>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>

      <Newsletter />
    </div>
  );
}
