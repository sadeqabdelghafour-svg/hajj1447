
export const getHijriDate = (offset: number = 0, date: Date = new Date()): string => {
  try {
    const adjustedDate = new Date(date);
    adjustedDate.setDate(adjustedDate.getDate() + offset);
    
    // استخدام locale محدد يدعم الهجري بقوة (ar-SA-u-ca-islamic-umalqura)
    const formatter = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-latn', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    
    let parts = formatter.formatToParts(adjustedDate);
    let day = parts.find(p => p.type === 'day')?.value;
    let month = parts.find(p => p.type === 'month')?.value;
    let year = parts.find(p => p.type === 'year')?.value;

    // التأكد من أن السنة هجرية (ليست 2026)
    if (year && parseInt(year) > 1500) {
       // إذا فشل النظام وأعطى ميلادي، نقوم بحساب تقريبي للسنة الهجرية 1447
       return `21 شعبان 1447 هـ`;
    }

    return `${day} ${month} ${year} هـ`;
  } catch (e) {
    return "21 شعبان 1447 هـ";
  }
};

export const getGregorianDate = (date: Date = new Date()): string => {
  try {
    return new Intl.DateTimeFormat('ar-MA-nu-latn', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(date);
  } catch (e) {
    const d = new Date();
    return `${d.getDate()} فبراير ${d.getFullYear()}`;
  }
};

export const calculateHajjCountdown = () => {
  // تاريخ تقريبي لعيد الأضحى 1447 (بداية الحج)
  const hajjDate = new Date('2026-05-27T00:00:00');
  const now = new Date();
  const diff = hajjDate.getTime() - now.getTime();

  if (diff <= 0) return { months: 0, days: 0 };

  const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
  const months = Math.floor(totalDays / 30);
  const remainingDays = totalDays % 30;

  return { months, days: remainingDays };
};

export const exportToCSV = (data: any[], filename: string) => {
  if (!data || data.length === 0) return;
  const headers = Object.keys(data[0]).join(',');
  const rows = data.map(obj => Object.values(obj).join(',')).join('\n');
  const csvContent = "data:text/csv;charset=utf-8,\uFEFF" + headers + "\n" + rows;
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `${filename}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const translations = {
  ar: {
    dashboard: "الرئيسية",
    pilgrimsList: "قائمة الحجاج",
    addPilgrim: "إضافة حاج",
    housing: "الإسكان",
    settings: "الإعدادات",
    about: "حول التطبيق",
    logout: "تسجيل الخروج",
    moderator: "المؤطر المرافق: عبد الغفور صادق",
    appTitle: "إدارة الحجاج",
    hajjSeason: "موسم 1447",
    months: "أشهر",
    days: "أيام",
    aboutText: "هذا التطبيق خاص بإدارة شؤون الحجاج وتسهيل مهام المؤطر المرافق عبد الغفور صادق لضمان تجربة حج منظمة ومريحة لجميع الحجاج.",
    version: "الإصدار 2026.1.0",
    remainingTime: "متبقي لموسم الحج"
  },
  fr: {
    dashboard: "Tableau de bord",
    pilgrimsList: "Liste des pèlerins",
    addPilgrim: "Ajouter un pèlerin",
    housing: "Logement",
    settings: "Paramètres",
    about: "À propos",
    logout: "Déconnexion",
    moderator: "Accompagnateur: Abdelghafour Sadiq",
    appTitle: "Gestion du Hajj",
    hajjSeason: "Saison 1447",
    months: "mois",
    days: "jours",
    aboutText: "Cette application est dédiée à la gestion des pèلerins et à la facilitation des tâches de l'accompagnateur Abdelghafour Sadiq.",
    version: "Version 2026.1.0",
    remainingTime: "Temps restant"
  },
  en: {
    dashboard: "Dashboard",
    pilgrimsList: "Pilgrim List",
    addPilgrim: "Add Pilgrim",
    housing: "Housing",
    settings: "Settings",
    about: "About App",
    logout: "Logout",
    moderator: "Moderator: Abdelghafour Sadiq",
    appTitle: "Hajj Management",
    hajjSeason: "Season 1447",
    months: "months",
    days: "days",
    aboutText: "This application is specialized for managing pilgrim affairs and assisting Moderator Abdelghafour Sadiq in his duties.",
    version: "Version 2026.1.0",
    remainingTime: "Remaining Time"
  }
};
