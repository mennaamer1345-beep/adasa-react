import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Info,
  FileText,
  Users,
  Folder,
  PenTool,
  Clock,
  Star,
  Sun,
  User,
  Mountain,
  Sliders,
  Camera,
  ChevronLeft
} from 'lucide-react';
import blogData from '../data/blogData.json';
import Newsletter from '../components/Newsletter';

export default function Home() {
  const navigate = useNavigate();

  const featuredArticles = blogData.articles.filter((a) => a.featured);
  const latestArticles = blogData.articles.filter((a) => a.latest);

  const renderStatIcon = (iconName) => {
    switch (iconName) {
      case 'article':
        return <FileText className="w-5 h-5 text-orange-500" />;
      case 'users':
        return <Users className="w-5 h-5 text-orange-500" />;
      case 'folder':
        return <Folder className="w-5 h-5 text-orange-500" />;
      case 'pen':
        return <PenTool className="w-5 h-5 text-orange-500" />;
      default:
        return null;
    }
  };

  const renderCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'sun':
        return <Sun className="w-5 h-5 text-orange-500" />;
      case 'user':
        return <User className="w-5 h-5 text-orange-500" />;
      case 'mountain':
        return <Mountain className="w-5 h-5 text-orange-500" />;
      case 'sliders':
        return <Sliders className="w-5 h-5 text-orange-500" />;
      case 'camera':
        return <Camera className="w-5 h-5 text-orange-500" />;
      default:
        return null;
    }
  };

  return (
    <div>
      {/* 1. قسم البداية (Hero Section) */}
      <section className="hero-grid-bg relative overflow-hidden pt-16 pb-20 border-b border-white/5">
        <div className="hero-radial-glow absolute inset-0 pointer-events-none"></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center relative z-10">
          {/* شارة الترحيب */}
          <div className="inline-flex items-center gap-2 bg-[#1e1712] border border-orange-500/30 text-orange-300 text-xs font-semibold px-4 py-1.5 rounded-full mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span>
            <span>مرحباً بك في عدسة</span>
          </div>

          {/* العنوان الرئيسي */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
            اكتشف <span className="text-orange-500">فن</span>
            <br />
            التصوير الفوتوغرافي
          </h1>

          {/* النص الفرعي */}
          <p className="text-neutral-400 text-base sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>

          {/* الأزرار */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
            <button
              onClick={() => navigate('/blog')}
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm sm:text-base px-8 py-3.5 rounded-full transition-all shadow-lg shadow-orange-500/25"
            >
              <span>استكشف المقالات</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate('/about')}
              className="inline-flex items-center gap-2 bg-[#1a1a1a] hover:bg-[#242424] border border-white/15 text-white font-bold text-sm sm:text-base px-8 py-3.5 rounded-full transition-all"
            >
              <Info className="w-4 h-4 text-neutral-300" />
              <span>اعرف المزيد</span>
            </button>
          </div>

          {/* بطاقات الإحصائيات الـ 4 */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {blogData.stats.map((stat) => (
              <div
                key={stat.id}
                className="bg-[#161616]/90 border border-white/10 rounded-2xl p-5 flex flex-col items-center justify-center hover:border-orange-500/40 transition-colors"
              >
                <div className="mb-2.5">{renderStatIcon(stat.icon)}</div>
                <span className="text-2xl sm:text-3xl font-extrabold text-orange-500 mb-1">
                  {stat.number}
                </span>
                <span className="text-xs text-neutral-400 font-medium">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. مقالات مختارة (Featured Articles) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-[#1e1712] border border-orange-500/30 text-orange-400 text-xs font-semibold px-3.5 py-1 rounded-full mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span>
              <span>مميز</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white mb-2">مقالات مختارة</h2>
            <p className="text-neutral-400 text-sm sm:text-base">محتوى منتقى لبدء رحلة تعلمك</p>
          </div>

          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-5 py-2.5 rounded-xl transition-colors self-start sm:self-auto"
          >
            <span>عرض الكل</span>
            <ChevronLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="space-y-8">
          {featuredArticles.map((article) => (
            <article
              key={article.id}
              className="bg-[#161616] border border-white/10 hover:border-orange-500/40 rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-all group"
            >
              {/* الصورة - يمين */}
              <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 right-4 inline-flex items-center gap-1 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                  <Star className="w-3 h-3 fill-white" />
                  <span>مميز</span>
                </span>
              </div>

              {/* المحتوى - يسار */}
              <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs mb-4">
                    <span className="bg-orange-500/15 text-orange-400 border border-orange-500/30 font-bold px-3 py-1 rounded-full">
                      {article.category}
                    </span>
                    <span className="flex items-center gap-1 text-neutral-400">
                      <Clock className="w-3.5 h-3.5" />
                      {article.readTime}
                    </span>
                  </div>

                  <Link to={`/article/${article.id}`}>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white group-hover:text-orange-400 transition-colors leading-snug mb-4">
                      {article.title}
                    </h3>
                  </Link>

                  <p className="text-neutral-400 text-sm sm:text-base leading-relaxed mb-8">
                    {article.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <img
                        src={article.author.avatar}
                        alt={article.author.name}
                        className="w-10 h-10 rounded-full object-cover border border-white/10"
                      />
                      <span className="w-2.5 h-2.5 rounded-full bg-orange-500 border-2 border-[#161616] absolute bottom-0 right-0"></span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{article.author.name}</p>
                      <p className="text-xs text-neutral-400">{article.date}</p>
                    </div>
                  </div>

                  <Link
                    to={`/article/${article.id}`}
                    className="inline-flex items-center gap-1.5 text-orange-500 hover:text-orange-400 font-bold text-sm transition-colors"
                  >
                    <span>اقرأ المقال</span>
                    <ArrowLeft className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. استكشف حسب الموضوع (Categories) */}
      <section className="py-20 bg-[#121212] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-1.5 bg-[#1e1712] border border-orange-500/30 text-orange-400 text-xs font-semibold px-3.5 py-1 rounded-full mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span>
              <span>التصنيفات</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white mb-3">استكشف حسب الموضوع</h2>
            <p className="text-neutral-400 text-sm sm:text-base">اعثر على محتوى مصمم حسب اهتماماتك</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {blogData.categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/blog?category=${encodeURIComponent(cat.name)}`}
                className="bg-[#181818] border border-white/10 hover:border-orange-500/50 rounded-2xl p-6 transition-all group flex flex-col justify-between"
              >
                <div className="w-11 h-11 rounded-xl bg-orange-500/15 border border-orange-500/25 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                  {renderCategoryIcon(cat.icon)}
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-white group-hover:text-orange-400 transition-colors mb-1">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-neutral-400">{cat.count} مقالة</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. أحدث المقالات (Latest Articles) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-[#1e1712] border border-orange-500/30 text-orange-400 text-xs font-semibold px-3.5 py-1 rounded-full mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span>
              <span>الأحدث</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white mb-2">أحدث المقالات</h2>
            <p className="text-neutral-400 text-sm sm:text-base">محتوى جديد طازج من المطبعة</p>
          </div>

          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-orange-500 hover:text-orange-400 font-bold text-sm transition-colors"
          >
            <span>عرض جميع المقالات</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latestArticles.map((article) => (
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
                    <h3 className="text-lg font-extrabold text-white group-hover:text-orange-400 transition-colors leading-snug mb-3">
                      {article.title}
                    </h3>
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
                  className="text-orange-500 hover:text-orange-400 text-xs font-bold inline-flex items-center gap-1"
                >
                  <span>اقرأ المزيد</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. النشرة الإخبارية (Newsletter) */}
      <Newsletter />
    </div>
  );
}
