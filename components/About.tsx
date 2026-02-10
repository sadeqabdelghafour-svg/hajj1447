
import React from 'react';
import { Landmark, ShieldCheck, Heart, Award, Calendar } from 'lucide-react';
import { UserSettings } from '../types';
import { translations } from '../utils';

interface AboutProps {
  settings: UserSettings;
}

const About: React.FC<AboutProps> = ({ settings }) => {
  const t = translations[settings.language];

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in zoom-in duration-500">
      <div className="text-center space-y-4">
        <div className="bg-emerald-100 dark:bg-emerald-900/30 w-24 h-24 rounded-full flex items-center justify-center mx-auto shadow-inner border-2 border-emerald-200 dark:border-emerald-800">
          <Landmark size={48} className="text-emerald-700 dark:text-emerald-400" />
        </div>
        <h2 className="text-3xl font-bold font-amiri text-stone-800 dark:text-white">{t.appTitle}</h2>
        <div className="inline-block px-4 py-1 bg-emerald-700 text-white rounded-full text-xs font-bold uppercase tracking-widest">
          {t.version}
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] shadow-xl border border-stone-100 dark:border-slate-700 overflow-hidden">
        <div className="p-8 sm:p-12 space-y-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-3">
              <ShieldCheck size={24} />
              رسالة النظام
            </h3>
            <p className="text-lg text-stone-600 dark:text-slate-300 leading-relaxed font-tajawal">
              {t.aboutText}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-stone-50 dark:bg-slate-900 rounded-3xl space-y-3 border border-stone-100 dark:border-slate-700">
              <Heart className="text-rose-500" size={32} />
              <h4 className="font-bold dark:text-white">خدمة ضيوف الرحمن</h4>
              <p className="text-sm text-stone-500 dark:text-slate-400">تسهيل الإجراءات الإدارية لضمان التفرغ الكامل للعبادة والجانب الروحي.</p>
            </div>
            <div className="p-6 bg-stone-50 dark:bg-slate-900 rounded-3xl space-y-3 border border-stone-100 dark:border-slate-700">
              <Award className="text-amber-500" size={32} />
              <h4 className="font-bold dark:text-white">إشراف المؤطر</h4>
              <p className="text-sm text-stone-500 dark:text-slate-400">تحت الإشراف المباشر للمؤطر المرافق عبد الغفور صادق لتقديم أفضل رعاية.</p>
            </div>
          </div>

          <div className="pt-8 border-t border-stone-100 dark:border-slate-700 text-center">
            <div className="flex items-center justify-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold">
              <Calendar size={18} />
              <span>موسم الحج 1447 هـ - 2026 م</span>
            </div>
            <p className="text-xs text-stone-400 mt-4">
              جميع الحقوق محفوظة لدى المؤطر المرافق عبد الغفور صادق © 2026
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
