
import React, { useState, useEffect } from 'react';
import { 
  Users, 
  UserPlus, 
  LayoutDashboard, 
  Settings as SettingsIcon, 
  LogOut, 
  Moon, 
  Sun, 
  Menu, 
  X,
  Calendar,
  Clock,
  Home,
  Info
} from 'lucide-react';
import { Pilgrim, UserSettings } from './types';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import PilgrimList from './components/PilgrimList';
import PilgrimForm from './components/PilgrimForm';
import HousingList from './components/HousingList';
import Settings from './components/Settings';
import About from './components/About';
import { getHijriDate, getGregorianDate, calculateHajjCountdown, translations } from './utils';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'list' | 'add' | 'housing' | 'settings' | 'about'>('dashboard');
  const [pilgrims, setPilgrims] = useState<Pilgrim[]>([]);
  const [settings, setSettings] = useState<UserSettings>({
    username: 'admin',
    password: '123',
    language: 'ar',
    darkMode: false,
    hijriOffset: 0
  });
  const [editingPilgrim, setEditingPilgrim] = useState<Pilgrim | null>(null);
  const [printingPilgrim, setPrintingPilgrim] = useState<Pilgrim | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const t = translations[settings.language];

  useEffect(() => {
    try {
      const savedPilgrims = localStorage.getItem('hajj_pilgrims');
      if (savedPilgrims) {
        const parsed = JSON.parse(savedPilgrims);
        if (Array.isArray(parsed)) setPilgrims(parsed);
      }
      const savedSettings = localStorage.getItem('hajj_settings');
      if (savedSettings) {
        const parsed = JSON.parse(savedSettings);
        if (parsed && typeof parsed === 'object') {
          setSettings({
            ...settings,
            ...parsed,
            password: parsed.password || '123',
            hijriOffset: parsed.hijriOffset || 0
          });
        }
      }
      const auth = sessionStorage.getItem('hajj_auth');
      if (auth === 'true') setIsAuthenticated(true);
    } catch (e) {
      console.error("Error loading data:", e);
    }
  }, []);

  useEffect(() => {
    if (printingPilgrim) {
      const handleAfterPrint = () => {
        setPrintingPilgrim(null);
        window.removeEventListener('afterprint', handleAfterPrint);
      };
      window.addEventListener('afterprint', handleAfterPrint);
      
      const timer = setTimeout(() => {
        window.print();
      }, 500);
      return () => {
        clearTimeout(timer);
        window.removeEventListener('afterprint', handleAfterPrint);
      };
    }
  }, [printingPilgrim]);

  useEffect(() => {
    localStorage.setItem('hajj_pilgrims', JSON.stringify(pilgrims));
  }, [pilgrims]);

  useEffect(() => {
    localStorage.setItem('hajj_settings', JSON.stringify(settings));
    document.documentElement.dir = settings.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = settings.language;
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings]);

  const handleLogin = (user: string, pass: string) => {
    if (user === settings.username && pass === settings.password) {
      setIsAuthenticated(true);
      sessionStorage.setItem('hajj_auth', 'true');
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('hajj_auth');
  };

  const addPilgrim = (pilgrim: Pilgrim) => {
    if (editingPilgrim) {
      setPilgrims(prev => prev.map(p => p.id === editingPilgrim.id ? pilgrim : p));
      setEditingPilgrim(null);
    } else {
      setPilgrims(prev => [...prev, pilgrim]);
    }
    setActiveTab('list');
  };

  const deletePilgrim = (id: string) => {
    const msg = settings.language === 'ar' ? 'هل أنت متأكد من حذف هذا الحاج بشكل نهائي؟' : 'Are you sure you want to delete?';
    if (window.confirm(msg)) {
      setPilgrims(prev => prev.filter(p => p.id !== id));
    }
  };

  const editPilgrim = (pilgrim: Pilgrim) => {
    setEditingPilgrim(pilgrim);
    setActiveTab('add');
  };

  const handlePrintPilgrim = (pilgrim: Pilgrim) => {
    setPrintingPilgrim(pilgrim);
  };

  const getNextRT = () => {
    if (pilgrims.length === 0) return "1";
    const rts = pilgrims.map(p => parseInt(p.rt)).filter(n => !isNaN(n));
    if (rts.length === 0) return "1";
    return (Math.max(...rts) + 1).toString();
  };

  const countdown = calculateHajjCountdown();

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className={`min-h-screen ${settings.darkMode ? 'dark bg-slate-950 text-white' : 'bg-stone-50 text-slate-900'} font-tajawal relative transition-colors duration-500`}>
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-[40] lg:hidden no-print" onClick={() => setIsSidebarOpen(false)}></div>
      )}

      {printingPilgrim && (
        <div className="fixed inset-0 z-[9999] bg-white print:block hidden overflow-auto">
          <PilgrimForm 
            onSave={() => {}} 
            initialData={printingPilgrim} 
            onCancel={() => setPrintingPilgrim(null)} 
            isPrintOnly={true} 
            nextRT={""}
          />
        </div>
      )}

      <header className={`sticky top-0 z-[45] ${settings.darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-stone-200'} border-b shadow-sm no-print transition-colors duration-500`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo Section */}
            <div className="flex items-center gap-2 sm:gap-4 shrink-0">
              <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 rounded-md lg:hidden hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors">
                {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
              <div className="flex flex-col">
                <h1 className="text-lg sm:text-xl font-bold text-emerald-700 dark:text-emerald-400 font-amiri leading-tight">{t.appTitle}</h1>
                <span className="text-[10px] sm:text-xs text-stone-500 dark:text-slate-500 font-bold">{t.moderator}</span>
              </div>
            </div>

            {/* Desktop Stats (Middle) */}
            <div className="hidden lg:flex items-center gap-10">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-3">
                  <div className="flex flex-col items-end">
                    <span className="text-sm sm:text-base font-black text-stone-800 dark:text-white leading-tight">
                      {getHijriDate(settings.hijriOffset)}
                    </span>
                    <span className="text-[11px] sm:text-[13px] font-bold text-stone-400 dark:text-slate-600">
                      {getGregorianDate()}
                    </span>
                  </div>
                  <div className="p-2.5 bg-amber-50 dark:bg-amber-900/20 rounded-2xl border border-amber-100 dark:border-amber-900/30 shadow-sm">
                    <Calendar size={24} className="text-amber-600" />
                  </div>
                </div>

                <div className="h-10 w-[1px] bg-stone-200 dark:bg-slate-800 mx-1 opacity-60"></div>

                <div className="flex flex-col items-end">
                  <span className="text-[11px] sm:text-[12px] text-stone-400 dark:text-slate-500 font-bold mb-0.5">{t.remainingTime}</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-base sm:text-xl font-black text-stone-700 dark:text-white">{countdown.months}</span>
                    <span className="text-[11px] sm:text-[13px] font-black text-stone-700 dark:text-white">{t.months}</span>
                    <span className="text-sm font-bold text-stone-400 mx-0.5">&</span>
                    <span className="text-base sm:text-xl font-black text-emerald-600 dark:text-emerald-400">{countdown.days}</span>
                    <span className="text-[11px] sm:text-[13px] font-black text-emerald-600 dark:text-emerald-400">{t.days}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-1 sm:gap-3 shrink-0">
              <button onClick={() => setSettings(s => ({ ...s, darkMode: !s.darkMode }))} className="p-2.5 rounded-full hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors">
                {settings.darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-slate-600" />}
              </button>
              <button onClick={handleLogout} className="p-2.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors">
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Header Bottom Row (Date & Countdown for Phones) */}
        <div className="lg:hidden bg-stone-50/80 dark:bg-slate-950/80 backdrop-blur-md border-t border-stone-100 dark:border-slate-800 px-4 py-2.5 flex justify-between items-center transition-colors duration-500 overflow-hidden">
          <div className="flex items-center gap-2">
            <Calendar size={14} className="text-amber-600 shrink-0" />
            <div className="flex flex-col">
               <span className="text-[11px] font-black leading-none dark:text-white">{getHijriDate(settings.hijriOffset)}</span>
               <span className="text-[9px] font-bold text-stone-400 dark:text-slate-500">{getGregorianDate()}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-emerald-50 dark:bg-emerald-900/20 px-3 py-1.5 rounded-xl border border-emerald-100 dark:border-emerald-900/30">
            <Clock size={14} className="text-emerald-600 shrink-0" />
            <div className="flex items-center gap-1">
               <span className="text-[11px] font-black dark:text-emerald-300">{countdown.months} {t.months}</span>
               <span className="text-[11px] font-bold text-stone-400">&</span>
               <span className="text-[11px] font-black text-emerald-600 dark:text-emerald-400">{countdown.days} {t.days}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto flex">
        <aside className={`fixed lg:sticky top-[80px] lg:top-[80px] h-[calc(100vh-80px)] ${settings.language === 'ar' ? 'right-0 border-l' : 'left-0 border-r'} z-[40] w-64 transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : (settings.language === 'ar' ? 'translate-x-full' : '-translate-x-full') + ' lg:translate-x-0'} ${settings.darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-stone-200'} shadow-xl lg:shadow-none no-print flex flex-col transition-colors duration-500`}>
          <nav className="p-4 space-y-2 flex-1">
            <button onClick={() => { setActiveTab('dashboard'); setIsSidebarOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'dashboard' ? 'bg-emerald-700 text-white shadow-lg shadow-emerald-700/20' : 'hover:bg-emerald-50 dark:hover:bg-slate-800'}`}>
              <LayoutDashboard size={20} />
              <span className="font-bold">{t.dashboard}</span>
            </button>
            <button onClick={() => { setActiveTab('list'); setIsSidebarOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'list' ? 'bg-emerald-700 text-white shadow-lg shadow-emerald-700/20' : 'hover:bg-emerald-50 dark:hover:bg-slate-800'}`}>
              <Users size={20} />
              <span className="font-bold">{t.pilgrimsList}</span>
            </button>
            <button onClick={() => { setActiveTab('add'); setEditingPilgrim(null); setIsSidebarOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'add' ? 'bg-emerald-700 text-white shadow-lg shadow-emerald-700/20' : 'hover:bg-emerald-50 dark:hover:bg-slate-800'}`}>
              <UserPlus size={20} />
              <span className="font-bold">{t.addPilgrim}</span>
            </button>
            <button onClick={() => { setActiveTab('housing'); setIsSidebarOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'housing' ? 'bg-emerald-700 text-white shadow-lg shadow-emerald-700/20' : 'hover:bg-emerald-50 dark:hover:bg-slate-800'}`}>
              <Home size={20} />
              <span className="font-bold">{t.housing}</span>
            </button>
            <div className="pt-4 mt-2 border-t border-stone-100 dark:border-slate-800 space-y-2">
              <button onClick={() => { setActiveTab('settings'); setIsSidebarOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'settings' ? 'bg-emerald-700 text-white shadow-lg shadow-emerald-700/20' : 'hover:bg-emerald-50 dark:hover:bg-slate-800'}`}>
                <SettingsIcon size={20} />
                <span className="font-bold">{t.settings}</span>
              </button>
              <button onClick={() => { setActiveTab('about'); setIsSidebarOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'about' ? 'bg-emerald-700 text-white shadow-lg shadow-emerald-700/20' : 'hover:bg-emerald-50 dark:hover:bg-slate-800'}`}>
                <Info size={20} />
                <span className="font-bold">{t.about}</span>
              </button>
            </div>
          </nav>
        </aside>

        <main className="flex-1 p-3 sm:p-6 lg:p-8 min-h-[calc(100vh-80px)] overflow-x-hidden w-full no-print">
          {activeTab === 'dashboard' && <Dashboard pilgrims={pilgrims} onAddClick={() => setActiveTab('add')} />}
          {activeTab === 'list' && (
            <PilgrimList 
              pilgrims={pilgrims} 
              onDelete={deletePilgrim} 
              onEdit={editPilgrim} 
              onPrint={handlePrintPilgrim} 
            />
          )}
          {activeTab === 'add' && (
            <PilgrimForm 
              onSave={addPilgrim} 
              initialData={editingPilgrim} 
              onCancel={() => { setActiveTab('list'); setEditingPilgrim(null); }} 
              nextRT={getNextRT()}
            />
          )}
          {activeTab === 'housing' && <HousingList pilgrims={pilgrims} />}
          {activeTab === 'settings' && <Settings settings={settings} onUpdate={setSettings} />}
          {activeTab === 'about' && <About settings={settings} />}
        </main>
      </div>

      <footer className="p-4 text-center text-xs text-stone-500 dark:text-slate-600 font-bold no-print border-t border-stone-100 dark:border-slate-800 bg-white dark:bg-slate-950 transition-colors duration-500">
        جميع الحقوق محفوظة لدى المؤطر المرافق عبد الغفور صادق 2026
      </footer>
    </div>
  );
};

export default App;
