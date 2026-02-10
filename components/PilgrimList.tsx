
import React, { useState } from 'react';
import { Search, Edit2, Trash2, Printer, FileSpreadsheet, FileText } from 'lucide-react';
import { Pilgrim } from '../types';
import { exportToCSV } from '../utils';

interface PilgrimListProps {
  pilgrims: Pilgrim[];
  onDelete: (id: string) => void;
  onEdit: (p: Pilgrim) => void;
  onPrint: (p: Pilgrim) => void;
}

const PilgrimList: React.FC<PilgrimListProps> = ({ pilgrims, onDelete, onEdit, onPrint }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const filteredPilgrims = pilgrims.filter(p => {
    const matchesSearch = p.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         p.cin.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || 
                         (filterType === 'paid' && p.paymentStatus === 'نعم') ||
                         (filterType === 'unpaid' && p.paymentStatus === 'لا');
    return matchesSearch && matchesFilter;
  });

  const handleExportCSV = (e: React.MouseEvent) => {
    e.preventDefault();
    const exportData = filteredPilgrims.map(p => ({
      'ر.ت': p.rt,
      'الاسم الكامل': p.fullName,
      'رقم البطاقة الوطنية': p.cin,
      'رقم الجواز': p.passportNumber,
      'تاريخ الازدياد': p.dob,
      'السن': p.age,
      'الجماعة': p.commune,
      'الملحقة': p.administrativeAnnex,
      'الهاتف': p.phone,
      'الأداء': p.paymentStatus
    }));
    exportToCSV(exportData, `قائمة_الحجاج_${new Date().toLocaleDateString()}`);
  };

  const handlePrintList = () => {
    window.print();
  };

  return (
    <div className="space-y-4 sm:space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold font-amiri text-stone-800 dark:text-white">قائمة الحجاج</h2>
          <p className="text-xs sm:text-sm text-stone-500 dark:text-slate-400">إدارة ومتابعة كافة الملفات المسجلة</p>
        </div>
        <div className="flex w-full sm:w-auto gap-2 no-print overflow-x-auto pb-1 sm:pb-0">
          <button 
            type="button"
            onClick={handlePrintList}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-stone-800 dark:bg-slate-800 text-white rounded-xl hover:bg-stone-900 dark:hover:bg-slate-700 transition-all shadow-md active:scale-95 whitespace-nowrap"
          >
            <Printer size={18} />
            <span className="font-bold text-sm">طباعة القائمة</span>
          </button>
          <button 
            type="button"
            onClick={handlePrintList}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-700 text-white rounded-xl hover:bg-blue-800 transition-all shadow-md active:scale-95 whitespace-nowrap"
          >
            <FileText size={18} />
            <span className="font-bold text-sm">تصدير PDF</span>
          </button>
          <button 
            type="button"
            onClick={handleExportCSV}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-700 text-white rounded-xl hover:bg-emerald-800 transition-all shadow-md active:scale-95 whitespace-nowrap"
          >
            <FileSpreadsheet size={18} />
            <span className="font-bold text-sm">تصدير إكسيل</span>
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-stone-100 dark:border-slate-800 overflow-hidden">
        <div className="p-3 sm:p-4 border-b border-stone-100 dark:border-slate-800 flex flex-col md:flex-row gap-3 sm:gap-4 items-center no-print">
          <div className="relative flex-1 w-full">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
            <input 
              type="text"
              placeholder="البحث بالاسم أو رقم البطاقة..."
              className="w-full pr-10 py-2.5 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all dark:text-white text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select 
            className="w-full md:w-auto px-4 py-2.5 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none dark:text-white text-sm font-bold"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="all">كل الحجاج</option>
            <option value="paid">تم الأداء</option>
            <option value="unpaid">لم يؤد بعد</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse min-w-[800px]">
            <thead className="bg-stone-50 dark:bg-slate-950 text-stone-500 dark:text-slate-400 text-[10px] sm:text-xs uppercase font-bold">
              <tr>
                <th className="px-4 sm:px-6 py-4 border-b border-stone-100 dark:border-slate-800">ر.ت</th>
                <th className="px-4 sm:px-6 py-4 border-b border-stone-100 dark:border-slate-800">الاسم الكامل</th>
                <th className="px-4 sm:px-6 py-4 border-b border-stone-100 dark:border-slate-800">رقم البطاقة</th>
                <th className="px-4 sm:px-6 py-4 border-b border-stone-100 dark:border-slate-800">الجماعة</th>
                <th className="px-4 sm:px-6 py-4 border-b border-stone-100 dark:border-slate-800">الأداء</th>
                <th className="px-4 sm:px-6 py-4 border-b border-stone-100 dark:border-slate-800 text-center no-print">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-slate-800">
              {filteredPilgrims.length > 0 ? filteredPilgrims.map((pilgrim) => (
                <tr key={pilgrim.id} className="hover:bg-stone-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-4 sm:px-6 py-4 font-bold dark:text-white text-sm">{pilgrim.rt}</td>
                  <td className="px-4 sm:px-6 py-4 font-bold dark:text-white text-sm">{pilgrim.fullName}</td>
                  <td className="px-4 sm:px-6 py-4 text-stone-600 dark:text-slate-300 text-sm font-medium">{pilgrim.cin}</td>
                  <td className="px-4 sm:px-6 py-4 text-stone-600 dark:text-slate-300 text-sm">{pilgrim.commune}</td>
                  <td className="px-4 sm:px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black ${pilgrim.paymentStatus === 'نعم' ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300' : 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300'}`}>
                      {pilgrim.paymentStatus === 'نعم' ? 'مؤدى' : 'غير مؤدى'}
                    </span>
                  </td>
                  <td className="px-4 sm:px-6 py-4 no-print text-center">
                    <div className="flex justify-center gap-1.5">
                      <button 
                        type="button"
                        onClick={() => onEdit(pilgrim)} 
                        title="تعديل"
                        className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button 
                        type="button"
                        onClick={() => onPrint(pilgrim)} 
                        title="طباعة الاستمارة"
                        className="p-2 text-stone-600 dark:text-slate-400 hover:bg-stone-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                      >
                        <Printer size={18} />
                      </button>
                      <button 
                        type="button"
                        onClick={() => onDelete(pilgrim.id)} 
                        title="حذف"
                        className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={6} className="px-6 py-16 text-center text-stone-400 dark:text-slate-600 font-bold italic">لا توجد سجلات مطابقة للبحث</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PilgrimList;
