
import React, { useState } from 'react';
import { User, Lock, Languages, Moon, Save, ShieldCheck, AlertCircle, Eye, EyeOff, Calendar } from 'lucide-react';
import { UserSettings } from '../types';

interface SettingsProps {
  settings: UserSettings;
  onUpdate: (s: UserSettings) => void;
}

const Settings: React.FC<SettingsProps> = ({ settings, onUpdate }) => {
  const [localSettings, setLocalSettings] = useState({
    username: '',
    newPassword: '',
    language: settings.language,
    darkMode: settings.darkMode,
    hijriOffset: settings.hijriOffset || 0
  });
  
  const [currentPasswordInput, setCurrentPasswordInput] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [showNewPass, setShowNewPass] = useState(false);
  const [showCurrPass, setShowCurrPass] = useState(false);

  const isChangingCredentials = localSettings.username.trim() !== '' || localSettings.newPassword.trim() !== '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // التحقق من كلمة المرور فقط إذا كان هناك تغيير في بيانات الدخول
    if (isChangingCredentials) {
      if (!currentPasswordInput) {
        setError('يرجى إدخال كلمة المرور الحالية لتأكيد تغيير بيانات الحساب.');
        return;
      }
      if (currentPasswordInput !== settings.password) {
        setError('كلمة المرور الحالية غير صحيحة. لا يمكن تغيير بيانات الدخول.');
        return;
      }
    }

    onUpdate({
      ...settings,
      username: localSettings.username.trim() || settings.username,
      password: localSettings.newPassword.trim() || settings.password,
      language: localSettings.language,
      darkMode: localSettings.darkMode,
      hijriOffset: localSettings.hijriOffset
    });
    
    setSuccess(true);
    setCurrentPasswordInput('');
    setLocalSettings(prev => ({ ...prev, newPassword: '', username: '' }));
    setTimeout(() => setSuccess(false), 3000);
  };

  const inputClass = "w-full px-4 py-3 bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all dark:text-white font-medium";
  const labelClass = "block text-sm font-bold text-stone-700 dark:text-slate-300 mb-1.5 flex items-center gap-2";

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in zoom-in-95 duration-500">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold font-amiri text-stone-800 dark:text-white">إعدادات النظام</h2>
        <p className="text-stone-500 dark:text-slate-400">تخصيص الحساب وتفضيلات التطبيق</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-stone-100 dark:border-slate-700 space-y-8">
        
        {success && (
          <div className="p-4 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-xl border border-emerald-100 dark:border-emerald-800 flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
            <ShieldCheck size={20} />
            <span className="font-bold text-sm">تم حفظ التغييرات بنجاح</span>
          </div>
        )}

        {error && (
          <div className="p-4 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-xl border border-red-100 dark:border-red-800 flex items-center gap-3 animate-in shake">
            <AlertCircle size={20} />
            <span className="font-bold text-sm">{error}</span>
          </div>
        )}

        {/* Security Section */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 pb-2 border-b border-stone-100 dark:border-slate-700">
            <Lock size={20} className="text-emerald-600" />
            <h3 className="font-bold text-stone-800 dark:text-white font-amiri text-lg">أمان الحساب</h3>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            <div className="space-y-1">
              <label className={labelClass}><User size={16} /> اسم المستخدم الجديد</label>
              <input 
                type="text" 
                className={inputClass} 
                placeholder="اتركه فارغاً للاحتفاظ بالقديم"
                value={localSettings.username} 
                onChange={e => setLocalSettings({ ...localSettings, username: e.target.value })} 
              />
            </div>
            <div className="space-y-1">
              <label className={labelClass}><Lock size={16} /> كلمة المرور الجديدة</label>
              <div className="relative">
                <input 
                  type={showNewPass ? "text" : "password"} 
                  className={inputClass} 
                  placeholder="اتركها فارغة للاحتفاظ بالقديمة"
                  value={localSettings.newPassword} 
                  onChange={e => setLocalSettings({ ...localSettings, newPassword: e.target.value })} 
                />
                <button type="button" onClick={() => setShowNewPass(!showNewPass)} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-emerald-600">
                  {showNewPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Calendar Adjustment Section */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 pb-2 border-b border-stone-100 dark:border-slate-700">
            <Calendar size={20} className="text-amber-600" />
            <h3 className="font-bold text-stone-800 dark:text-white font-amiri text-lg">ضبط التاريخ الهجري</h3>
          </div>
          <div className="p-5 bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30 rounded-2xl">
            <p className="text-xs text-amber-800 dark:text-amber-400 mb-4 font-bold">يمكنك تعديل التاريخ الهجري بزيادة أو نقصان أيام ليتوافق مع الرؤية الشرعية.</p>
            <div className="flex items-center gap-4">
              <button 
                type="button" 
                onClick={() => setLocalSettings(prev => ({ ...prev, hijriOffset: prev.hijriOffset - 1 }))}
                className="w-10 h-10 bg-white dark:bg-slate-700 border border-stone-200 dark:border-slate-600 rounded-full flex items-center justify-center font-bold text-xl shadow-sm hover:bg-stone-100 transition-colors"
              > - </button>
              <div className="flex-1 text-center bg-white dark:bg-slate-900 py-2.5 rounded-xl border-2 border-amber-200 dark:border-amber-800">
                 <span className="text-lg font-black dark:text-white">
                    {localSettings.hijriOffset > 0 ? `+${localSettings.hijriOffset}` : localSettings.hijriOffset} يوم
                 </span>
              </div>
              <button 
                type="button" 
                onClick={() => setLocalSettings(prev => ({ ...prev, hijriOffset: prev.hijriOffset + 1 }))}
                className="w-10 h-10 bg-white dark:bg-slate-700 border border-stone-200 dark:border-slate-600 rounded-full flex items-center justify-center font-bold text-xl shadow-sm hover:bg-stone-100 transition-colors"
              > + </button>
            </div>
          </div>
        </div>

        {/* Global Settings */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 pb-2 border-b border-stone-100 dark:border-slate-700">
            <Languages size={20} className="text-emerald-600" />
            <h3 className="font-bold text-stone-800 dark:text-white font-amiri text-lg">التفضيلات واللغة</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select className={inputClass} value={localSettings.language} onChange={e => setLocalSettings({ ...localSettings, language: e.target.value as any })}>
              <option value="ar">العربية</option>
              <option value="fr">Français</option>
              <option value="en">English</option>
            </select>
            <button
              type="button"
              onClick={() => setLocalSettings({ ...localSettings, darkMode: !localSettings.darkMode })}
              className={`flex items-center justify-between px-4 py-3 rounded-xl border transition-all ${localSettings.darkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-stone-50 border-stone-200 text-stone-700'}`}
            >
              <span className="font-bold text-sm">الوضع الليلي</span>
              <div className={`w-10 h-5 rounded-full relative transition-colors ${localSettings.darkMode ? 'bg-emerald-600' : 'bg-stone-300'}`}>
                <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${localSettings.darkMode ? 'left-1' : 'left-6'}`}></div>
              </div>
            </button>
          </div>
        </div>

        {isChangingCredentials && (
          <div className="pt-4 border-t border-stone-100 dark:border-slate-700 animate-in slide-in-from-bottom-2">
             <label className={labelClass}><ShieldCheck size={16} /> تأكيد بكلمة المرور الحالية</label>
             <div className="relative">
               <input 
                 type={showCurrPass ? "text" : "password"} 
                 className={`${inputClass} ring-2 ring-emerald-500/10 border-emerald-300 shadow-sm`}
                 placeholder="أدخل كلمة المرور الحالية لتأكيد تغيير الحساب"
                 value={currentPasswordInput} 
                 onChange={e => setCurrentPasswordInput(e.target.value)} 
                 required={isChangingCredentials}
               />
               <button type="button" onClick={() => setShowCurrPass(!showCurrPass)} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400">
                  {showCurrPass ? <EyeOff size={18} /> : <Eye size={18} />}
               </button>
             </div>
             <p className="mt-2 text-[10px] font-bold text-emerald-600">هذا الحقل مطلوب فقط عند تغيير اسم المستخدم أو كلمة المرور الجديدة.</p>
          </div>
        )}

        <div className="flex justify-end pt-4">
          <button type="submit" className="flex items-center gap-2 px-10 py-4 bg-emerald-700 text-white font-bold rounded-2xl shadow-xl shadow-emerald-700/20 hover:bg-emerald-800 transition-all active:scale-95">
            <Save size={20} />
            <span>حفظ الإعدادات</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default Settings;
