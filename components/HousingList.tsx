
import React, { useState } from 'react';
import { Home, Search, FileSpreadsheet, Printer } from 'lucide-react';
import { Pilgrim } from '../types';
import { exportToCSV } from '../utils';

interface HousingListProps {
  pilgrims: Pilgrim[];
}

const HousingList: React.FC<HousingListProps> = ({ pilgrims }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = pilgrims.filter(p => 
    p.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (p.medinaHotel || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (p.meccaHotel || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleExport = () => {
    const data = filtered.map(p => ({
      'الاسم الكامل': p.fullName,
      'فندق المدينة': p.medinaHotel,
      'طابق المدينة': p.medinaFloor,
      'غرفة المدينة': p.medinaRoom,
      'فندق مكة': p.meccaHotel,
      'طابق مكة': p.meccaFloor,
      'غرفة مكة': p.meccaRoom,
    }));
    exportToCSV(data, `توزيع_الإسكان_${new Date().toLocaleDateString()}`);
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold font-amiri text-stone-800 dark:text-white">الإسكان</h2>
          <p className="text-xs sm:text-sm text-stone-500 dark:text-slate-400">توزيع الحجاج على الفنادق في مكة والمدينة</p>
        </div>
        <div className="flex w-full sm:w-auto gap-2 no-print">
          <button onClick={() => window.print()} className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-stone-800 text-white rounded-xl hover:bg-stone-900 transition-shadow shadow-md">
            <Printer size={18} />
            <span>طباعة</span>
          </button>
          <button onClick={handleExport} className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-emerald-700 text-white rounded-xl hover:bg-emerald-800 transition-shadow shadow-md">
            <FileSpreadsheet size={18} />
            <span>تصدير إكسيل</span>
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-stone-100 dark:border-slate-700 overflow-hidden">
        <div className="p-4 border-b border-stone-100 dark:border-slate-700 no-print">
          <div className="relative w-full max-w-md">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
            <input 
              type="text"
              placeholder="بحث بالاسم أو الفندق..."
              className="w-full pr-10 py-2.5 bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all dark:text-white text-sm font-medium"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <div className="hidden print:block p-8 text-center border-b-2 border-emerald-800 mb-6">
              <h1 className="text-3xl font-bold font-amiri text-emerald-800">توزيع إسكان الحجاج</h1>
              <p className="mt-2 text-sm font-bold">المؤطر المرافق: عبد الغفور صادق</p>
          </div>

          <table className="w-full text-right border-collapse">
            <thead className="bg-stone-50 dark:bg-slate-900 text-stone-500 dark:text-slate-400 text-xs font-bold uppercase">
              <tr>
                <th rowSpan={2} className="px-6 py-4 border-b border-l border-stone-100 dark:border-slate-700">الاسم الكامل</th>
                <th colSpan={3} className="px-6 py-2 border-b border-l border-stone-100 dark:border-slate-700 text-center bg-blue-50/50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300">المدينة المنورة</th>
                <th colSpan={3} className="px-6 py-2 border-b border-stone-100 dark:border-slate-700 text-center bg-emerald-50/50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300">مكة المكرمة</th>
              </tr>
              <tr>
                <th className="px-4 py-3 border-b border-l border-stone-100 dark:border-slate-700">الفندق</th>
                <th className="px-4 py-3 border-b border-l border-stone-100 dark:border-slate-700">ط</th>
                <th className="px-4 py-3 border-b border-l border-stone-100 dark:border-slate-700">غ</th>
                <th className="px-4 py-3 border-b border-l border-stone-100 dark:border-slate-700">الفندق</th>
                <th className="px-4 py-3 border-b border-l border-stone-100 dark:border-slate-700">ط</th>
                <th className="px-4 py-3 border-b border-stone-100 dark:border-slate-700">غ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-slate-700 font-medium">
              {filtered.map(p => (
                <tr key={p.id} className="hover:bg-stone-50 dark:hover:bg-slate-700/50 transition-colors">
                  <td className="px-6 py-4 dark:text-white font-bold">{p.fullName}</td>
                  <td className="px-4 py-4 text-sm text-stone-600 dark:text-slate-300 border-l border-stone-100 dark:border-slate-700">{p.medinaHotel || '---'}</td>
                  <td className="px-4 py-4 text-sm text-stone-600 dark:text-slate-300 border-l border-stone-100 dark:border-slate-700">{p.medinaFloor || '--'}</td>
                  <td className="px-4 py-4 text-sm text-stone-600 dark:text-slate-300 border-l border-stone-100 dark:border-slate-700 font-bold">{p.medinaRoom || '--'}</td>
                  <td className="px-4 py-4 text-sm text-stone-600 dark:text-slate-300 border-l border-stone-100 dark:border-slate-700">{p.meccaHotel || '---'}</td>
                  <td className="px-4 py-4 text-sm text-stone-600 dark:text-slate-300 border-l border-stone-100 dark:border-slate-700">{p.meccaFloor || '--'}</td>
                  <td className="px-4 py-4 text-sm text-stone-600 dark:text-slate-300 font-bold">{p.meccaRoom || '--'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          
          <div className="hidden print:block p-4 text-[10px] text-stone-400 text-center mt-10 border-t">
            جميع الحقوق محفوظة لدى المؤطر المرافق عبد الغفور صادق 2026
          </div>
        </div>
      </div>
    </div>
  );
};

export default HousingList;
