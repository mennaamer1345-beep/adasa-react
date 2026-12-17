import React from 'react';

export default function Legal({ type }) {
  const isPrivacy = type === 'privacy';
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20">
      <h1 className="text-3xl sm:text-4xl font-black text-white mb-6">
        {isPrivacy ? 'سياسة الخصوصية' : 'شروط الخدمة'}
      </h1>
      <div className="bg-[#161616] border border-white/10 rounded-2xl p-8 space-y-4 text-neutral-300 text-sm sm:text-base leading-relaxed">
        {isPrivacy ? (
          <>
            <p>نحن في مدونة «عدسة» نحترم خصوصيتك ونلتزم بحماية بياناتك الشخصية عند تصفح الموقع أو الاشتراك في النشرة الإخبارية.</p>
            <p>يُستخدم البريد الإلكتروني المسجل في النشرة البريدية فقط لإرسال أحدث المقالات والدروس الفوتوغرافية، ويمكنك إلغاء الاشتراك في أي وقت.</p>
          </>
        ) : (
          <>
            <p>باستخدامك لموقع «عدسة»، فإنك توافق على الالتزام بشروط الاستخدام الموضحة في هذه الصفحة.</p>
            <p>جميع المقالات والمواد التعليمية المنشورة مخصصة للاستخدام الشخصي والتعليمي مع الإشارة إلى المصدر عند الاقتباس.</p>
          </>
        )}
      </div>
    </div>
  );
}
