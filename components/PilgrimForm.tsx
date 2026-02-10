
import React, { useState, useEffect } from 'react';
import { Camera, Save, X, Printer, User, Phone, MapPin, CreditCard, Briefcase, BookOpen, Info, MessageSquare, Users, Home, FileText, Building2 } from 'lucide-react';
import { Pilgrim } from '../types';

interface PilgrimFormProps {
  onSave: (p: Pilgrim) => void;
  onCancel: () => void;
  initialData?: Pilgrim | null;
  isPrintOnly?: boolean;
  nextRT: string;
}

const PilgrimForm: React.FC<PilgrimFormProps> = ({ onSave, onCancel, initialData, isPrintOnly = false, nextRT }) => {
  const [formData, setFormData] = useState<Partial<Pilgrim>>({
    rt: nextRT,
    fullName: '',
    cin: '',
    passportNumber: '',
    dob: '',
    age: 0,
    address: '',
    phone: '',
    educationLevel: 'ابتدائي',
    commune: 'المحمدية',
    administrativeAnnex: 'الأولى',
    relativeName: '',
    relativeKinship: '',
    relativePhone: '',
    notes: '',
    paymentStatus: 'لا',
    companionType: 'منفرد',
    communicationStatus: 'تواصل مباشر',
    medinaHotel: '',
    medinaFloor: '',
    medinaRoom: '',
    meccaHotel: '',
    meccaFloor: '',
    meccaRoom: '',
    photo: '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else if (nextRT) {
      setFormData(prev => ({ ...prev, rt: nextRT }));
    }
  }, [initialData, nextRT]);

  const handleDobChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const dobValue = e.target.value;
    let calculatedAge = 0;
    if (dobValue) {
      const birthDate = new Date(dobValue);
      const today = new Date();
      calculatedAge = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        calculatedAge--;
      }
    }
    setFormData(prev => ({ ...prev, dob: dobValue, age: calculatedAge > 0 ? calculatedAge : 0 }));
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, photo: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = initialData?.id || Date.now().toString();
    onSave({ ...formData, id, createdAt: initialData?.createdAt || Date.now() } as Pilgrim);
  };

  const inputClass = `w-full px-4 py-2.5 bg-stone-50 dark:bg-slate-950 border border-stone-200 dark:border-slate-800 rounded-xl outline-none transition-all dark:text-white text-base ${isPrintOnly ? 'border-none bg-transparent py-1' : 'focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500'}`;
  const labelClass = "block text-sm font-semibold text-stone-700 dark:text-slate-300 mb-1 flex items-center gap-2";

  return (
    <div className={`max-w-4xl mx-auto ${isPrintOnly ? 'p-10' : 'pb-20'}`}>
      {!isPrintOnly && (
        <div className="flex justify-between items-center mb-6 no-print">
          <h2 className="text-2xl font-bold font-amiri text-stone-800 dark:text-white">
            {initialData ? 'تعديل بيانات حاج' : 'إضافة حاج جديد'}
          </h2>
          <button 
            type="button" 
            onClick={() => onCancel()} 
            className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors z-[60]"
          >
            <X size={28} />
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className={`${isPrintOnly ? '' : 'bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-xl border border-stone-100 dark:border-slate-800'} space-y-8 relative`}>
        
        <div className={`${isPrintOnly ? 'block' : 'hidden print:block'} mb-10 text-center border-b-2 border-emerald-800 pb-6`}>
            <h1 className="text-3xl font-bold font-amiri text-emerald-800">بطاقة تسجيل حاج</h1>
            <p className="mt-2 text-sm font-bold">المؤطر المرافق: عبد الغفور صادق</p>
            <p className="text-xs mt-1 italic">موسم الحج 1447 هـ</p>
        </div>

        <div className={`flex flex-col items-center sm:absolute sm:top-8 sm:left-8 gap-2 z-10 ${isPrintOnly ? 'sm:relative sm:float-left mb-6' : 'mb-6 sm:mb-0'}`}>
          <div className="w-28 h-36 sm:w-32 sm:h-40 border-2 border-stone-200 dark:border-slate-700 rounded-2xl flex items-center justify-center bg-stone-50 dark:bg-slate-950 overflow-hidden relative shadow-inner">
            {formData.photo ? (
              <img src={formData.photo} alt="صورة الحاج" className="w-full h-full object-cover" />
            ) : (
              <Camera size={32} className="text-stone-300 dark:text-slate-600" />
            )}
            {!isPrintOnly && (
              <input 
                type="file" 
                accept="image/*" 
                onChange={handlePhotoChange}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
            )}
          </div>
          {!isPrintOnly && <span className="text-[10px] font-bold text-stone-400 dark:text-slate-500">صورة الحاج</span>}
        </div>

        <div className={`grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 ${!isPrintOnly ? 'sm:pl-44' : ''}`}>
          <div className="space-y-1">
            <label className={labelClass}><User size={16} className="text-emerald-600" /> ر.ت (تلقائي)</label>
            <input type="text" className={`${inputClass} font-bold bg-stone-100 dark:bg-slate-800 cursor-not-allowed`} value={formData.rt} readOnly />
          </div>
          <div className="space-y-1">
            <label className={labelClass}><User size={16} className="text-emerald-600" /> الاسم الكامل</label>
            <input type="text" className={inputClass} value={formData.fullName} onChange={e => setFormData({ ...formData, fullName: e.target.value })} required readOnly={isPrintOnly} />
          </div>
          <div className="space-y-1">
            <label className={labelClass}><CreditCard size={16} className="text-emerald-600" /> رقم البطاقة الوطنية</label>
            <input type="text" className={inputClass} value={formData.cin} onChange={e => setFormData({ ...formData, cin: e.target.value })} required readOnly={isPrintOnly} />
          </div>
          <div className="space-y-1">
            <label className={labelClass}><CreditCard size={16} className="text-emerald-600" /> رقم الجواز</label>
            <input type="text" className={inputClass} value={formData.passportNumber} onChange={e => setFormData({ ...formData, passportNumber: e.target.value })} required readOnly={isPrintOnly} />
          </div>
          <div className="space-y-1">
            <label className={labelClass}>تاريخ الازدياد</label>
            <input type={isPrintOnly ? "text" : "date"} className={inputClass} value={formData.dob} onChange={handleDobChange} required readOnly={isPrintOnly} />
          </div>
          <div className="space-y-1">
            <label className={labelClass}>السن</label>
            <input type="number" className={`${inputClass} font-bold`} value={formData.age} readOnly />
          </div>
          <div className="space-y-1 sm:col-span-2">
            <label className={labelClass}><MapPin size={16} className="text-emerald-600" /> العنوان</label>
            <input type="text" className={inputClass} value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })} readOnly={isPrintOnly} />
          </div>
          <div className="space-y-1">
            <label className={labelClass}><Phone size={16} className="text-emerald-600" /> الهاتف</label>
            <input type="tel" className={inputClass} value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} readOnly={isPrintOnly} />
          </div>
          <div className="space-y-1">
            <label className={labelClass}><BookOpen size={16} className="text-emerald-600" /> المستوى الدراسي</label>
            {isPrintOnly ? <input type="text" className={inputClass} value={formData.educationLevel} readOnly /> : (
              <select className={inputClass} value={formData.educationLevel} onChange={e => setFormData({ ...formData, educationLevel: e.target.value })}>
                <option value="بدون">بدون</option>
                <option value="ابتدائي">ابتدائي</option>
                <option value="إعدادي">إعدادي</option>
                <option value="ثانوي">ثانوي</option>
                <option value="جامعي">جامعي</option>
              </select>
            )}
          </div>
          
          <div className="space-y-1">
            <label className={labelClass}><Building2 size={16} className="text-emerald-600" /> الجماعة</label>
            {isPrintOnly ? <input type="text" className={inputClass} value={formData.commune} readOnly /> : (
              <select className={inputClass} value={formData.commune} onChange={e => setFormData({ ...formData, commune: e.target.value })}>
                <option value="المحمدية">المحمدية</option>
                <option value="بني يخلف">بني يخلف</option>
                <option value="عين حرودة">عين حرودة</option>
                <option value="الشلالات">الشلالات</option>
                <option value="سيدي موسى المجدوب">سيدي موسى المجدوب</option>
                <option value="سيدي موسى بن علي">سيدي موسى بن علي</option>
              </select>
            )}
          </div>
          <div className="space-y-1">
            <label className={labelClass}><Building2 size={16} className="text-emerald-600" /> الملحقة الإدارية</label>
            {isPrintOnly ? <input type="text" className={inputClass} value={formData.administrativeAnnex} readOnly /> : (
              <select className={inputClass} value={formData.administrativeAnnex} onChange={e => setFormData({ ...formData, administrativeAnnex: e.target.value })}>
                <option value="الأولى">الأولى</option>
                <option value="الثانية">الثانية</option>
                <option value="الثالثة">الثالثة</option>
                <option value="الرابعة">الرابعة</option>
                <option value="الخامسة">الخامسة</option>
                <option value="السادسة">السادسة</option>
                <option value="السابعة">السابعة</option>
              </select>
            )}
          </div>
        </div>

        <div className="border-t border-stone-100 dark:border-slate-800 pt-6">
            <h3 className="text-xl font-bold font-amiri text-emerald-800 dark:text-emerald-400 mb-6 flex items-center gap-2">
              <Home size={22} /> بيانات الإسكان في الديار المقدسة
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-6 bg-blue-50/70 dark:bg-blue-900/20 rounded-2xl border-2 border-blue-200 dark:border-blue-800/50 space-y-4">
                    <h4 className="font-bold text-blue-800 dark:text-blue-300 flex items-center gap-2 border-b border-blue-200 dark:border-blue-800 pb-2">المدينة المنورة</h4>
                    <div className="space-y-3">
                        <input type="text" placeholder="اسم الفندق بالمدينة" className={`${inputClass} border-blue-300 dark:border-blue-800/50`} value={formData.medinaHotel} onChange={e => setFormData({ ...formData, medinaHotel: e.target.value })} readOnly={isPrintOnly} />
                        <div className="grid grid-cols-2 gap-4">
                            <input type="text" placeholder="الطابق" className={`${inputClass} border-blue-300 dark:border-blue-800/50`} value={formData.medinaFloor} onChange={e => setFormData({ ...formData, medinaFloor: e.target.value })} readOnly={isPrintOnly} />
                            <input type="text" placeholder="رقم الغرفة" className={`${inputClass} border-blue-300 dark:border-blue-800/50 font-bold`} value={formData.medinaRoom} onChange={e => setFormData({ ...formData, medinaRoom: e.target.value })} readOnly={isPrintOnly} />
                        </div>
                    </div>
                </div>

                <div className="p-6 bg-emerald-50/70 dark:bg-emerald-900/20 rounded-2xl border-2 border-emerald-200 dark:border-emerald-800/50 space-y-4">
                    <h4 className="font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-2 border-b border-emerald-200 dark:border-emerald-800 pb-2">مكة المكرمة</h4>
                    <div className="space-y-3">
                        <input type="text" placeholder="اسم الفندق بمكة" className={`${inputClass} border-emerald-300 dark:border-emerald-800/50`} value={formData.meccaHotel} onChange={e => setFormData({ ...formData, meccaHotel: e.target.value })} readOnly={isPrintOnly} />
                        <div className="grid grid-cols-2 gap-4">
                            <input type="text" placeholder="الطابق" className={`${inputClass} border-emerald-300 dark:border-emerald-800/50`} value={formData.meccaFloor} onChange={e => setFormData({ ...formData, meccaFloor: e.target.value })} readOnly={isPrintOnly} />
                            <input type="text" placeholder="رقم الغرفة" className={`${inputClass} border-emerald-300 dark:border-emerald-800/50 font-bold`} value={formData.meccaRoom} onChange={e => setFormData({ ...formData, meccaRoom: e.target.value })} readOnly={isPrintOnly} />
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div className="border-t border-stone-100 dark:border-slate-800 pt-6">
            <h3 className="text-lg font-bold font-amiri text-emerald-700 dark:text-emerald-400 mb-4 flex items-center gap-2">
                <Users size={20} /> بيانات الاتصال في حالة الطوارئ
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-1">
                  <label className={labelClass}>اسم القريب</label>
                  <input type="text" className={inputClass} value={formData.relativeName} onChange={e => setFormData({ ...formData, relativeName: e.target.value })} readOnly={isPrintOnly} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>نوع القرابة</label>
                  <input type="text" className={inputClass} value={formData.relativeKinship} onChange={e => setFormData({ ...formData, relativeKinship: e.target.value })} readOnly={isPrintOnly} />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>هاتف القريب</label>
                  <input type="tel" className={inputClass} value={formData.relativePhone} onChange={e => setFormData({ ...formData, relativePhone: e.target.value })} readOnly={isPrintOnly} />
                </div>
            </div>
        </div>

        <div className="border-t border-stone-100 dark:border-slate-800 pt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-1">
            <label className={labelClass}>الأداء</label>
            {isPrintOnly ? <input type="text" className={inputClass} value={formData.paymentStatus} readOnly /> : (
              <select className={inputClass} value={formData.paymentStatus} onChange={e => setFormData({ ...formData, paymentStatus: e.target.value })}>
                <option value="نعم">نعم</option>
                <option value="لا">لا</option>
              </select>
            )}
          </div>
          <div className="space-y-1">
            <label className={labelClass}>نوع الرفيق</label>
            <input type="text" className={inputClass} value={formData.companionType} onChange={e => setFormData({ ...formData, companionType: e.target.value })} readOnly={isPrintOnly} />
          </div>
          <div className="space-y-1">
            <label className={labelClass}>التواصل</label>
            <input type="text" className={inputClass} value={formData.communicationStatus} onChange={e => setFormData({ ...formData, communicationStatus: e.target.value })} readOnly={isPrintOnly} />
          </div>
        </div>

        <div className="space-y-2">
            <label className={labelClass}><Info size={16} className="text-emerald-600" /> ملاحظات عامة (الحالة الصحية، الاستعداد...)</label>
            <textarea className={`${inputClass} h-32 resize-none`} value={formData.notes} onChange={e => setFormData({ ...formData, notes: e.target.value })} readOnly={isPrintOnly}></textarea>
        </div>

        {!isPrintOnly && (
          <div className="flex flex-col sm:flex-row justify-center sm:justify-end gap-3 pt-6 no-print border-t border-stone-100 dark:border-slate-800 relative z-[70]">
            <button
              type="button"
              onClick={() => window.print()}
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-700 text-white font-bold rounded-2xl shadow-lg hover:bg-blue-800 transition-all active:scale-95 cursor-pointer"
            >
              <FileText size={20} />
              <span>تصدير PDF</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-stone-800 dark:bg-slate-800 text-white font-bold rounded-2xl shadow-lg hover:bg-stone-900 dark:hover:bg-slate-700 transition-all active:scale-95 cursor-pointer"
            >
              <Printer size={20} />
              <span>طباعة مباشرة</span>
            </button>
            <button
              type="submit"
              className="flex items-center justify-center gap-2 px-12 py-3.5 bg-emerald-700 text-white font-bold rounded-2xl shadow-xl shadow-emerald-700/20 hover:bg-emerald-800 transition-all active:scale-95 cursor-pointer"
            >
              <Save size={20} />
              <span>حفظ البيانات</span>
            </button>
          </div>
        )}

        <div className={`${isPrintOnly ? 'flex' : 'hidden print:flex'} justify-between items-end mt-20 px-4`}>
            <div className="text-center">
                <p className="text-xs font-bold border-t border-stone-800 pt-2 w-48">إمضاء الحاج</p>
            </div>
            <div className="text-center">
                <p className="text-xs font-bold text-emerald-800 mb-1">المؤطر المرافق: عبد الغفور صادق</p>
                <p className="text-xs font-bold border-t border-stone-800 pt-2 w-48">إمضاء المؤطر</p>
            </div>
        </div>
      </form>
    </div>
  );
};

export default PilgrimForm;
