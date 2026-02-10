
export interface Pilgrim {
  id: string;
  rt: string; // ر.ت
  fullName: string;
  cin: string;
  passportNumber: string;
  dob: string;
  age: number;
  address: string;
  phone: string;
  educationLevel: string;
  commune: string; // الجماعة
  administrativeAnnex: string; // الملحقة الإدارية
  relativeName: string;
  relativeKinship: string;
  relativePhone: string;
  notes: string;
  paymentStatus: string;
  companionType: string;
  communicationStatus: string;
  // بيانات السكن
  medinaHotel?: string;
  medinaFloor?: string;
  medinaRoom?: string;
  meccaHotel?: string;
  meccaFloor?: string;
  meccaRoom?: string;
  photo?: string; // Base64
  createdAt: number;
}

export interface UserSettings {
  username: string;
  password?: string;
  language: 'ar' | 'fr' | 'en';
  darkMode: boolean;
  hijriOffset: number; // إزاحة التاريخ الهجري بالأيام
}

export interface AppState {
  pilgrims: Pilgrim[];
  settings: UserSettings;
  isAuthenticated: boolean;
}
