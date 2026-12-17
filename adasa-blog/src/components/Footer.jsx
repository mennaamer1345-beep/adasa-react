import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Youtube, Linkedin, Github, Twitter, Heart } from 'lucide-react';

export default function Footer() {
  const [footerEmail, setFooterEmail] = useState('');
  const [done, setDone] = useState(false);

  const handleFooterSubmit = (e) => {
    e.preventDefault();
    if (footerEmail.trim()) {
      setDone(true);
      setFooterEmail('');
    }
  };

  return (
    <footer className="bg-[#0d0d0d] border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-b border-white/10">
          
          {/* العمود 1: عدسة */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center text-white font-extrabold text-lg">
                ع
              </div>
              <span className="text-xl font-extrabold text-white">عدسة</span>
            </Link>
            <p className="text-neutral-400 text-sm leading-relaxed mb-6">
              مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.
            </p>
            <div className="flex items-center gap-2.5">
              <a href="#twitter" aria-label="X" className="w-9 h-9 rounded-lg bg-[#181818] border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:border-orange-500 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#github" aria-label="GitHub" className="w-9 h-9 rounded-lg bg-[#181818] border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:border-orange-500 transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href="#linkedin" aria-label="LinkedIn" className="w-9 h-9 rounded-lg bg-[#181818] border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:border-orange-500 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#youtube" aria-label="YouTube" className="w-9 h-9 rounded-lg bg-[#181818] border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:border-orange-500 transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* العمود 2: استكشف */}
          <div>
            <h3 className="text-white font-bold text-base mb-5 flex items-center gap-2">
              <span className="w-4 h-0.5 bg-orange-500 inline-block"></span>
              استكشف
            </h3>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li>
                <Link to="/" className="hover:text-orange-400 transition-colors">الرئيسية</Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-orange-400 transition-colors">المدونة</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-orange-400 transition-colors">من نحن</Link>
              </li>
            </ul>
          </div>

          {/* العمود 3: التصنيفات */}
          <div>
            <h3 className="text-white font-bold text-base mb-5 flex items-center gap-2">
              <span className="w-4 h-0.5 bg-orange-500 inline-block"></span>
              التصنيفات
            </h3>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li>
                <Link to="/blog?category=إضاءة" className="hover:text-orange-400 transition-colors">إضاءة</Link>
              </li>
              <li>
                <Link to="/blog?category=بورتريه" className="hover:text-orange-400 transition-colors">بورتريه</Link>
              </li>
              <li>
                <Link to="/blog?category=مناظر طبيعية" className="hover:text-orange-400 transition-colors">مناظر طبيعية</Link>
              </li>
              <li>
                <Link to="/blog?category=تقنيات" className="hover:text-orange-400 transition-colors">تقنيات</Link>
              </li>
            </ul>
          </div>

          {/* العمود 4: ابقى على اطلاع */}
          <div>
            <h3 className="text-white font-bold text-base mb-5 flex items-center gap-2">
              <span className="w-4 h-0.5 bg-orange-500 inline-block"></span>
              ابقى على اطلاع
            </h3>
            <p className="text-neutral-400 text-sm mb-4">
              اشترك للحصول على أحدث المقالات والتحديثات.
            </p>
            {done ? (
              <p className="text-emerald-400 text-xs font-semibold py-2">تم الاشتراك بنجاح!</p>
            ) : (
              <form onSubmit={handleFooterSubmit} className="space-y-3">
                <input
                  type="email"
                  required
                  value={footerEmail}
                  onChange={(e) => setFooterEmail(e.target.value)}
                  placeholder="أدخل بريدك الإلكتروني"
                  className="w-full bg-[#161616] border border-white/10 focus:border-orange-500 rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm py-3 rounded-full transition-colors"
                >
                  اشترك
                </button>
              </form>
            )}
          </div>
        </div>

        {/* الشريط السفلي */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p className="flex items-center gap-1">
            © 2026 عدسة. صنع بكل <Heart className="w-3.5 h-3.5 text-orange-500 fill-orange-500 inline" /> جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-neutral-300 transition-colors">سياسة الخصوصية</Link>
            <Link to="/terms" className="hover:text-neutral-300 transition-colors">شروط الخدمة</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
