
import React, { useState } from 'react';
import { Lock, User, Landmark, ShieldCheck } from 'lucide-react';

interface LoginProps {
  onLogin: (user: string, pass: string) => boolean;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onLogin(username, password)) {
      setError('');
    } else {
      setError('اسم المستخدم أو كلمة المرور غير صحيحة');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-4 font-tajawal rtl relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=2000&auto=format&fit=crop" 
          alt="Mecca Background" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>
      </div>

      <div className="max-w-md w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/20 dark:border-slate-800 z-10 animate-in fade-in zoom-in duration-700">
        <div className="bg-emerald-900 p-8 text-center relative overflow-hidden flex flex-col items-center">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 flex items-center justify-center pointer-events-none text-white">
            <Landmark size={200} />
          </div>
          
          {/* Authentic High-Quality Kaaba Image */}
          <div className="w-32 h-32 rounded-2xl overflow-hidden border-4 border-emerald-500/30 mb-4 shadow-2xl relative z-10 bg-black">
             <img 
               src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=500&auto=format&fit=crop" 
               alt="Al-Kaaba Al-Musharrafa" 
               className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700"
             />
          </div>

          <h2 className="text-2xl font-bold text-white font-amiri mb-1 z-10">منصة إدارة الحجاج</h2>
          <p className="text-emerald-200 text-xs font-medium tracking-wide z-10">المؤطر المرافق: عبد الغفور صادق</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 sm:p-10 space-y-5">
          {error && (
            <div className="p-3 bg-red-50 dark:bg-red-900/40 text-red-600 dark:text-red-400 text-xs rounded-xl text-center border border-red-100 dark:border-red-800 font-bold">
              {error}
            </div>
          )}
          
          <div className="space-y-4">
            <div className="group space-y-1">
              <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mr-2 uppercase tracking-widest">اسم المستخدم</label>
              <div className="relative">
                <User className="absolute right-4 top-1/2 -translate-y-1/2 text-emerald-600 dark:text-emerald-500" size={18} />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="أدخل اسم المستخدم"
                  className="w-full pr-12 pl-4 py-3 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all dark:text-white font-medium"
                  required
                />
              </div>
            </div>
            
            <div className="group space-y-1">
              <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mr-2 uppercase tracking-widest">كلمة المرور</label>
              <div className="relative">
                <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-emerald-600 dark:text-emerald-500" size={18} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="أدخل كلمة المرور"
                  className="w-full pr-12 pl-4 py-3 bg-stone-50 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all dark:text-white font-medium"
                  required
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-emerald-800 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-xl shadow-emerald-900/30 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 group mt-2"
          >
            <span>دخول النظام</span>
            <ShieldCheck size={20} className="group-hover:scale-110 transition-transform" />
          </button>
          
          <div className="text-center pt-6 border-t border-stone-100 dark:border-slate-800">
            <p className="text-[10px] text-stone-500 dark:text-slate-400 font-bold leading-relaxed uppercase">
              جميع الحقوق محفوظة <br/> 
              <span className="text-emerald-700 dark:text-emerald-400 tracking-tighter">عبد الغفور صادق © 2026</span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
