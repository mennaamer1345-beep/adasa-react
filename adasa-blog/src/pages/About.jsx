import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, Award, Users, Sparkles, ArrowLeft } from 'lucide-react';
import blogData from '../data/blogData.json';
import Newsletter from '../components/Newsletter';

export default function About() {
  return (
    <div>
      <section className="hero-grid-bg py-20 border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-1.5 bg-[#1e1712] border border-orange-500/30 text-orange-400 text-xs font-semibold px-3.5 py-1 rounded-full mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
            <span>من نحن</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight mb-6">
            شغفنا هو مشاركة <span className="text-orange-500">فن التصوير</span> باللغة العربية
          </h1>
          <p className="text-neutral-400 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            «عدسة» هي منصة عربية متخصصة تهدف إلى تمكين المصورين من مختلف المستويات عبر محتوى تعليمي عملي، مراجعات دقيقة، وإلهام بصري مستمر.
          </p>
        </div>
      </section>

      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-[#161616] border border-white/10 rounded-2xl p-7">
            <div className="w-12 h-12 rounded-xl bg-orange-500/15 flex items-center justify-center mb-5">
              <Camera className="w-6 h-6 text-orange-500" />
            </div>
            <h3 className="text-xl font-extrabold text-white mb-2">محتوى عملي مبسط</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              نركز على الشروحات التطبيقية البعيدة عن التعقيد النظري لتتمكن من تطبيق ما تتعلمه فوراً بكاميرتك أو هاتفك.
            </p>
          </div>

          <div className="bg-[#161616] border border-white/10 rounded-2xl p-7">
            <div className="w-12 h-12 rounded-xl bg-orange-500/15 flex items-center justify-center mb-5">
              <Award className="w-6 h-6 text-orange-500" />
            </div>
            <h3 className="text-xl font-extrabold text-white mb-2">خبرة نخبة المصورين</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              يشارك في كتابة المقالات فريق من المصورين المتخصصين في البورتريه، الإضاءة، المناظر الطبيعية، ومراجعة المعدات.
            </p>
          </div>

          <div className="bg-[#161616] border border-white/10 rounded-2xl p-7">
            <div className="w-12 h-12 rounded-xl bg-orange-500/15 flex items-center justify-center mb-5">
              <Users className="w-6 h-6 text-orange-500" />
            </div>
            <h3 className="text-xl font-extrabold text-white mb-2">مجتمع ملهم</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              أكثر من 10,000 قارئ ومصور يتابعون مقالاتنا ونشرتنا الأسبوعية لتبادل الخبرات وتطوير رؤيتهم الفنية.
            </p>
          </div>
        </div>

        <div className="bg-[#161616] border border-white/10 rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <div className="inline-flex items-center gap-2 text-orange-400 text-xs font-bold mb-2">
              <Sparkles className="w-4 h-4" />
              <span>ابدأ رحلتك الآن</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
              جاهز لتطوير مهاراتك في التصوير؟
            </h2>
            <p className="text-neutral-400 text-sm">
              تصفح أكثر من {blogData.stats[0].number} مقالة متخصصة في مختلف مجالات التصوير الفوتوغرافي.
            </p>
          </div>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-7 py-3.5 rounded-full transition-colors shrink-0"
          >
            <span>تصفح المدونة</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
