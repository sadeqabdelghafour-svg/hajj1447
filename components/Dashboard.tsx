
import React from 'react';
import { Users, UserCheck, UserMinus, Activity, Landmark, ShieldAlert, Heart, UserPlus, ArrowLeft } from 'lucide-react';
import { Pilgrim } from '../types';

interface DashboardProps {
  pilgrims: Pilgrim[];
  onAddClick: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ pilgrims, onAddClick }) => {
  const stats = [
    { 
      title: 'إجمالي الحجاج', 
      value: pilgrims.length, 
      icon: Users, 
      color: 'bg-emerald-500', 
      text: 'حاج/حاجة' 
    },
    { 
      title: 'تم الأداء', 
      value: pilgrims.filter(p => p.paymentStatus === 'نعم').length, 
      icon: UserCheck, 
      color: 'bg-blue-500', 
      text: 'مؤدى عنه' 
    },
    { 
      title: 'لم يؤد بعد', 
      value: pilgrims.filter(p => p.paymentStatus === 'لا').length, 
      icon: UserMinus, 
      color: 'bg-orange-500', 
      text: 'قيد الانتظار' 
    },
    { 
      title: 'حالات طبية', 
      value: pilgrims.filter(p => p.notes.toLowerCase().includes('مرض') || p.notes.toLowerCase().includes('صحة') || p.notes.toLowerCase().includes('دواء')).length, 
      icon: Activity, 
      color: 'bg-rose-500', 
      text: 'حالة طبية' 
    },
    { 
      title: 'كبر السن (+65)', 
      value: pilgrims.filter(p => p.age >= 65).length, 
      icon: ShieldAlert, 
      color: 'bg-purple-600', 
      text: 'بحاجة لعناية خاصة' 
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl sm:text-2xl font-bold font-amiri text-stone-800 dark:text-white">لوحة التحكم</h2>
          <p className="text-xs sm:text-sm text-stone-500 dark:text-slate-400">نظرة عامة وشاملة على وضعية الحجاج المسجلين</p>
        </div>
        <button 
          onClick={onAddClick}
          className="flex items-center gap-2 px-6 py-3 bg-emerald-700 text-white rounded-2xl shadow-lg shadow-emerald-700/20 hover:bg-emerald-800 transition-all hover:-translate-y-1 active:scale-95 group font-bold"
        >
          <UserPlus size={20} className="group-hover:rotate-12 transition-transform" />
          <span>إضافة حاج جديد</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6">
        {stats.map((item, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-800 p-4 sm:p-6 rounded-2xl shadow-sm border border-stone-100 dark:border-slate-700 flex flex-col gap-3 transition-all hover:shadow-md hover:-translate-y-1">
            <div className={`${item.color} w-12 h-12 rounded-xl text-white flex items-center justify-center shadow-lg mb-1`}>
              <item.icon size={24} />
            </div>
            <div>
              <p className="text-[10px] sm:text-xs font-bold text-stone-400 dark:text-slate-500 uppercase tracking-wider">{item.title}</p>
              <div className="flex items-baseline gap-2">
                <h3 className="text-2xl font-black dark:text-white">{item.value}</h3>
                <span className="text-[10px] text-stone-400 font-bold">{item.text}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 pb-10">
        <div className="bg-emerald-800 p-8 sm:p-10 rounded-3xl shadow-xl text-white relative overflow-hidden group min-h-[250px] flex flex-col justify-center">
          <Landmark className="absolute -bottom-10 -left-10 text-white/5 group-hover:scale-110 transition-transform duration-1000 w-64 h-64" />
          <div className="relative z-10 space-y-4">
            <div className="flex items-center gap-3">
               <div className="w-10 h-1 rounded-full bg-emerald-400"></div>
               <h3 className="text-2xl sm:text-3xl font-amiri font-bold">تذكير روحي</h3>
            </div>
            <p className="text-lg sm:text-xl text-emerald-100 leading-relaxed italic font-amiri">
              "الحج عرفة.. لبيك اللهم لبيك، لبيك لا شريك لك لبيك. إن الحمد والنعمة لك والملك، لا شريك لك."
            </p>
            <div className="pt-6 border-t border-white/20">
              <p className="text-sm text-emerald-200 font-medium">الاستعداد النفسي والبدني هو مفتاح حج مبرور بإذن الله.</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-stone-100 dark:border-slate-700 flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-rose-100 dark:bg-rose-900/30 p-3 rounded-2xl text-rose-600">
              <Heart size={28} fill="currentColor" />
            </div>
            <h3 className="text-xl font-bold font-amiri dark:text-white">توجيهات للمؤطر</h3>
          </div>
          <ul className="space-y-4 text-sm sm:text-base text-stone-600 dark:text-slate-300">
            <li className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2 shrink-0"></div>
              <span>متابعة خاصة للحجاج الذين تتجاوز أعمارهم 65 سنة بشكل دوري.</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2 shrink-0"></div>
              <span>التأكد من توفر جميع الأدوية الضرورية للحالات الطبية المسجلة.</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2 shrink-0"></div>
              <span>التواصل المباشر مع الحجاج لتعزيز الجانب النفسي والصبر.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
