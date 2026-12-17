import React, { useState } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-[#171717] border border-white/10 rounded-3xl p-8 sm:p-14 text-center shadow-2xl relative overflow-hidden">
        <div className="w-14 h-14 rounded-2xl bg-orange-500 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-orange-500/30">
          <Mail className="w-7 h-7 text-white" />
        </div>

        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
          اشترك في <span className="text-orange-500">نشرتنا الإخبارية</span>
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base max-w-xl mx-auto mb-8">
          احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني
        </p>

        {subscribed ? (
          <div className="inline-flex items-center gap-2 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 px-6 py-3.5 rounded-xl font-semibold text-sm mb-6">
            <CheckCircle2 className="w-5 h-5" />
            <span>تم اشتراكك بنجاح! شكراً لانضمامك إلى مجتمع عدسة.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-lg mx-auto mb-6">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="أدخل بريدك الإلكتروني"
              className="w-full sm:flex-1 bg-[#111111] border border-white/10 focus:border-orange-500 rounded-xl px-4 py-3.5 text-sm text-white placeholder-neutral-500 focus:outline-none transition-colors"
            />
            <button
              type="submit"
              className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-7 py-3.5 rounded-xl transition-all shadow-lg shadow-orange-500/25 shrink-0"
            >
              اشترك الآن
            </button>
          </form>
        )}

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-neutral-400">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2 space-x-reverse">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80"
                alt="مصور"
                className="w-6 h-6 rounded-full border-2 border-[#171717] object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80"
                alt="مصورة"
                className="w-6 h-6 rounded-full border-2 border-[#171717] object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80"
                alt="مصور"
                className="w-6 h-6 rounded-full border-2 border-[#171717] object-cover"
              />
            </div>
            <span>انضم لـ <strong className="text-white">+10,000</strong> مصور</span>
          </div>
          <span>•</span>
          <span>بدون إزعاج</span>
          <span>•</span>
          <span>إلغاء الاشتراك في أي وقت</span>
        </div>
      </div>
    </section>
  );
}
