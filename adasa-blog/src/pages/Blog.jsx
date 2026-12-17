import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Clock, ArrowLeft } from 'lucide-react';
import blogData from '../data/blogData.json';
import Newsletter from '../components/Newsletter';

export default function Blog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'الكل';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) {
      setSelectedCategory(cat);
    } else {
      setSelectedCategory('الكل');
    }
  }, [searchParams]);

  const handleCategoryChange = (catName) => {
    setSelectedCategory(catName);
    if (catName === 'الكل') {
      setSearchParams({});
    } else {
      setSearchParams({ category: catName });
    }
  };

  const allCategories = ['الكل', ...blogData.categories.map((c) => c.name)];

  const filteredArticles = blogData.articles.filter((article) => {
    const matchesCategory = selectedCategory === 'الكل' || article.category === selectedCategory;
    const matchesSearch =
      article.title.includes(searchTerm) ||
      article.excerpt.includes(searchTerm) ||
      article.author.name.includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      {/* رأس صفحة المدونة */}
      <section className="hero-grid-bg py-16 border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-1.5 bg-[#1e1712] border border-orange-500/30 text-orange-400 text-xs font-semibold px-3.5 py-1 rounded-full mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
            <span>مدونة عدسة</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white mb-4">
            استكشف <span className="text-orange-500">مقالات</span> التصوير
          </h1>
          <p className="text-neutral-400 text-sm sm:text-base max-w-xl mx-auto mb-8">
            دروس عملية، مراجعات معدات، وأسرار الإضاءة والتكوين لمساعدتك على تطوير مستواك الفوتوغرافي.
          </p>

          {/* شريط البحث */}
          <div className="max-w-lg mx-auto relative">
            <Search className="w-5 h-5 text-neutral-400 absolute right-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="ابحث في المقالات..."
              className="w-full bg-[#161616] border border-white/10 focus:border-orange-500 rounded-full pr-12 pl-5 py-3.5 text-sm text-white placeholder-neutral-500 focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* الفلترة وعرض المقالات */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* أزرار التصنيفات */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {allCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/25'
                  : 'bg-[#171717] text-neutral-300 border border-white/10 hover:border-orange-500/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* شبكة المقالات */}
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="bg-[#161616] border border-white/10 hover:border-orange-500/40 rounded-2xl overflow-hidden flex flex-col justify-between transition-all group"
              >
                <div>
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3.5 right-3.5 bg-black/75 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full border border-white/10">
                      {article.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-neutral-400 mb-3">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {article.readTime}
                      </span>
                      <span>•</span>
                      <span>{article.date}</span>
                    </div>

                    <Link to={`/article/${article.id}`}>
                      <h2 className="text-lg font-extrabold text-white group-hover:text-orange-400 transition-colors leading-snug mb-3">
                        {article.title}
                      </h2>
                    </Link>

                    <p className="text-neutral-400 text-sm leading-relaxed line-clamp-2">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={article.author.avatar}
                      alt={article.author.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <span className="text-xs font-semibold text-neutral-300">{article.author.name}</span>
                  </div>

                  <Link
                    to={`/article/${article.id}`}
                    className="inline-flex items-center gap-1 text-orange-500 hover:text-orange-400 text-xs font-bold"
                  >
                    <span>اقرأ المقال</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-[#161616] border border-white/10 rounded-2xl">
            <p className="text-neutral-400 mb-4">لا توجد مقالات مطابقة لخيارات البحث الحالية.</p>
            <button
              onClick={() => {
                setSearchTerm('');
                handleCategoryChange('الكل');
              }}
              className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold px-6 py-2.5 rounded-full"
            >
              إعادة ضبط الفلتر
            </button>
          </div>
        )}
      </section>

      <Newsletter />
    </div>
  );
}
