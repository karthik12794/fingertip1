import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  UserRole,
  Language,
  ThemeMode,
  FestivalTheme,
  UserProfile,
  SupplierProfile,
  Booking,
  AppNotification,
  SupplierReport,
  WalletTransaction,
  ServiceCategory,
  BookingStage,
} from '../types';
import { INITIAL_SUPPLIERS, INITIAL_COUPONS } from '../data/mockData';
import { translations } from '../utils/i18n';

interface DynamicIslandNotice {
  id: string;
  title: string;
  message: string;
  icon?: string;
}

interface AppContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  festivalTheme: FestivalTheme;
  setFestivalTheme: (ft: FestivalTheme) => void;
  soundEnabled: boolean;
  setSoundEnabled: (s: boolean) => void;
  speakText: (text: string) => void;
  user: UserProfile | null;
  setUser: React.Dispatch<React.SetStateAction<UserProfile | null>>;
  activeSupplier: SupplierProfile | null;
  setActiveSupplier: (sup: SupplierProfile | null) => void;
  suppliers: SupplierProfile[];
  setSuppliers: React.Dispatch<React.SetStateAction<SupplierProfile[]>>;
  selectedCategory: ServiceCategory | 'All';
  setSelectedCategory: (cat: ServiceCategory | 'All') => void;
  selectedState: string;
  setSelectedState: (s: string) => void;
  selectedCity: string;
  setSelectedCity: (c: string) => void;
  locationFetched: boolean;
  setLocationFetched: (f: boolean) => void;
  bookings: Booking[];
  setBookings: React.Dispatch<React.SetStateAction<Booking[]>>;
  favorites: string[]; // supplier IDs
  toggleFavorite: (supId: string) => void;
  recentlyViewed: SupplierProfile[];
  addRecentlyViewed: (sup: SupplierProfile) => void;
  notifications: AppNotification[];
  addNotification: (notif: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) => void;
  markNotificationRead: (id: string) => void;
  clearNotifications: () => void;
  reports: SupplierReport[];
  addReport: (report: Omit<SupplierReport, 'id' | 'status' | 'createdAt'>) => void;
  walletTransactions: WalletTransaction[];
  addWalletTransaction: (tx: Omit<WalletTransaction, 'id' | 'date'>) => void;
  isSubscriptionActive: boolean;
  activateSubscription: (txId: string, amount: number) => void;
  createBooking: (bookingData: Omit<Booking, 'id' | 'createdAt' | 'status'>) => Booking;
  updateBookingStatus: (bookingId: string, status: BookingStage) => void;
  t: (key: string) => string;
  triggerConfetti: () => void;
  banSupplier: (supplierId: string, durationDays: number, reason: string) => void;
  unbanSupplier: (supplierId: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  isEmergencyModalOpen: boolean;
  setIsEmergencyModalOpen: (o: boolean) => void;
  isVoiceSearchOpen: boolean;
  setIsVoiceSearchOpen: (o: boolean) => void;
  isChatOpen: boolean;
  setIsChatOpen: (o: boolean) => void;
  isHelpOpen: boolean;
  setIsHelpOpen: (o: boolean) => void;
  // Features 51-90 Modals & States
  isWheelOpen: boolean;
  setIsWheelOpen: (o: boolean) => void;
  spinWheelReward: (rewardText: string, rewardType: 'wallet' | 'points' | 'coupon') => void;
  redeemPointsForWallet: (points: number) => boolean;
  dynamicIslandNotice: DynamicIslandNotice | null;
  triggerDynamicIsland: (title: string, message: string, icon?: string) => void;
  comparedSuppliers: SupplierProfile[];
  toggleCompareSupplier: (sup: SupplierProfile) => void;
  clearCompare: () => void;
  isComparisonOpen: boolean;
  setIsComparisonOpen: (o: boolean) => void;
  isMapOpen: boolean;
  setIsMapOpen: (o: boolean) => void;
  digitalIdSupplier: SupplierProfile | null;
  setDigitalIdSupplier: (sup: SupplierProfile | null) => void;
  certificateBooking: Booking | null;
  setCertificateBooking: (b: Booking | null) => void;
  isExitAnimationActive: boolean;
  triggerRoleSwitchWithExitAnimation: (targetRole: UserRole) => void;
  weatherAtmosphere: 'sunny' | 'clouds' | 'rain' | 'night';
  setWeatherAtmosphere: (w: 'sunny' | 'clouds' | 'rain' | 'night') => void;
  cursorEffectEnabled: boolean;
  setCursorEffectEnabled: (e: boolean) => void;
  celebrationModalData: { title: string; subtitle: string; icon: string } | null;
  setCelebrationModalData: (data: { title: string; subtitle: string; icon: string } | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<UserRole>('welcome');
  const [language, setLanguage] = useState<Language>('en');
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [festivalTheme, setFestivalTheme] = useState<FestivalTheme>('cyber');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Modals state
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState(false);
  const [isVoiceSearchOpen, setIsVoiceSearchOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  // Features 51-90 Modals & States
  const [isWheelOpen, setIsWheelOpen] = useState(false);
  const [dynamicIslandNotice, setDynamicIslandNotice] = useState<DynamicIslandNotice | null>(null);
  const [comparedSuppliers, setComparedSuppliers] = useState<SupplierProfile[]>([]);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [digitalIdSupplier, setDigitalIdSupplier] = useState<SupplierProfile | null>(null);
  const [certificateBooking, setCertificateBooking] = useState<Booking | null>(null);
  const [isExitAnimationActive, setIsExitAnimationActive] = useState(false);
  const [weatherAtmosphere, setWeatherAtmosphere] = useState<'sunny' | 'clouds' | 'rain' | 'night'>('sunny');
  const [cursorEffectEnabled, setCursorEffectEnabled] = useState<boolean>(true);
  const [celebrationModalData, setCelebrationModalData] = useState<{ title: string; subtitle: string; icon: string } | null>(null);

  // User state
  const [user, setUser] = useState<UserProfile | null>({
    id: 'usr-101',
    name: 'Karthik Kandimalla',
    username: 'karthik',
    phone: '+91 98888 77777',
    dob: '1998-05-14',
    age: 28,
    fatherName: 'Srinivas Rao',
    motherName: 'Laxmi Devi',
    bloodGroup: 'O+',
    hobbies: 'Technology, Cricket, Travel',
    photoUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80',
    referralCode: 'FT24873',
    walletBalance: 2450,
    loyaltyPoints: 350,
    achievements: ['ach-1', 'ach-2'],
    favoriteCities: ['Hyderabad', 'Vijayawada', 'Vizag'],
  });

  const [suppliers, setSuppliers] = useState<SupplierProfile[]>(INITIAL_SUPPLIERS);
  const [activeSupplier, setActiveSupplier] = useState<SupplierProfile | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | 'All'>('All');
  const [selectedState, setSelectedState] = useState<string>('Telangana');
  const [selectedCity, setSelectedCity] = useState<string>('Hyderabad');
  const [locationFetched, setLocationFetched] = useState<boolean>(true);

  const [favorites, setFavorites] = useState<string[]>(['sup-1', 'sup-4']);
  const [recentlyViewed, setRecentlyViewed] = useState<SupplierProfile[]>([INITIAL_SUPPLIERS[0], INITIAL_SUPPLIERS[1]]);
  const [isSubscriptionActive, setIsSubscriptionActive] = useState<boolean>(false);

  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: 'BK-1089',
      userId: 'usr-101',
      userName: 'Karthik Kandimalla',
      userPhone: '+91 98888 77777',
      supplierId: 'sup-1',
      supplierName: 'Rajesh Kumar Sharma',
      supplierPhone: '+91 98765 43210',
      supplierCategory: 'Plumber',
      supplierPhoto: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=400&auto=format&fit=crop&q=80',
      state: 'Telangana',
      city: 'Hyderabad',
      bookingDate: '2026-07-22',
      bookingTime: '10:30 AM',
      amount: 350,
      discount: 50,
      finalAmount: 300,
      status: 'Travelling',
      userAddress: 'Flat 402, Lotus Heights, Jubilee Hills, Hyderabad',
      problemDescription: 'Leaking bathroom pipe needs urgent replacement.',
      createdAt: new Date().toISOString(),
      estimatedArrivalMinutes: 12,
      currentSupplierDistanceKm: 1.5,
      requestedAtTimestamp: Date.now() - 500000,
      supplierResponseTimeRemaining: 1200,
    },
  ]);

  const [notifications, setNotifications] = useState<AppNotification[]>([
    {
      id: 'notif-1',
      title: 'Request Accepted!',
      message: 'Rajesh Kumar Sharma accepted your Plumber request.',
      timestamp: '10 mins ago',
      read: false,
      type: 'acceptance',
      relatedId: 'BK-1089',
    },
    {
      id: 'notif-2',
      title: 'Welcome to FingerTip',
      message: 'Get Flat ₹50 OFF on your first home service with code SAVE50.',
      timestamp: '1 hour ago',
      read: true,
      type: 'system',
    },
  ]);

  const [reports, setReports] = useState<SupplierReport[]>([]);

  const [walletTransactions, setWalletTransactions] = useState<WalletTransaction[]>([
    {
      id: 'tx-1',
      userId: 'usr-101',
      type: 'Credit',
      amount: 500,
      description: 'Referral Bonus Received',
      date: '2026-07-20',
      status: 'Success',
    },
    {
      id: 'tx-2',
      userId: 'usr-101',
      type: 'Payment',
      amount: 300,
      description: 'Plumber Booking #BK-1089',
      date: '2026-07-22',
      status: 'Success',
    },
  ]);

  // Voice synthesis helper
  const speakText = (text: string) => {
    if (!soundEnabled) return;
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.0;
        utterance.pitch = 1.0;
        window.speechSynthesis.speak(utterance);
      }
    } catch {
      // fallback
    }
  };

  // Dynamic island notification trigger
  const triggerDynamicIsland = (title: string, message: string, icon?: string) => {
    setDynamicIslandNotice({ id: `${Date.now()}`, title, message, icon });
    if (soundEnabled) speakText(`${title}. ${message}`);
    setTimeout(() => {
      setDynamicIslandNotice(null);
    }, 4500);
  };

  // Sync theme to body class
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Trigger celebration confetti
  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#EAB308', '#F59E0B', '#FACC15', '#FFFFFF'],
      });
    } catch {
      // fallback safe
    }
  };

  const t = (key: string): string => {
    return translations[language][key] || translations['en'][key] || key;
  };

  const toggleFavorite = (supId: string) => {
    setFavorites((prev) =>
      prev.includes(supId) ? prev.filter((id) => id !== supId) : [...prev, supId]
    );
  };

  const addRecentlyViewed = (sup: SupplierProfile) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((item) => item.id !== sup.id);
      return [sup, ...filtered].slice(0, 8);
    });
  };

  const addNotification = (notif: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) => {
    const newNotif: AppNotification = {
      ...notif,
      id: `notif-${Date.now()}`,
      timestamp: 'Just now',
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
    triggerDynamicIsland(notif.title, notif.message, '🔔');
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const addReport = (report: Omit<SupplierReport, 'id' | 'status' | 'createdAt'>) => {
    const newReport: SupplierReport = {
      ...report,
      id: `rep-${Date.now()}`,
      status: 'Pending',
      createdAt: new Date().toLocaleDateString(),
    };
    setReports((prev) => [newReport, ...prev]);
  };

  const addWalletTransaction = (tx: Omit<WalletTransaction, 'id' | 'date'>) => {
    const newTx: WalletTransaction = {
      ...tx,
      id: `tx-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
    };
    setWalletTransactions((prev) => [newTx, ...prev]);
    if (tx.type === 'Credit' || tx.type === 'Referral') {
      setUser((prev) => prev ? { ...prev, walletBalance: prev.walletBalance + tx.amount } : null);
    } else if (tx.type === 'Withdrawal' || tx.type === 'Payment') {
      setUser((prev) => prev ? { ...prev, walletBalance: Math.max(0, prev.walletBalance - tx.amount) } : null);
    }
  };

  const activateSubscription = (txId: string, amount: number) => {
    setIsSubscriptionActive(true);
    triggerConfetti();
    addNotification({
      title: 'Subscription Activated! ⭐',
      message: `₹${amount} Monthly Premium Plan activated with TXN #${txId}. Enjoy zero service fee!`,
      type: 'payment',
    });
  };

  const spinWheelReward = (rewardText: string, rewardType: 'wallet' | 'points' | 'coupon') => {
    triggerConfetti();
    if (rewardType === 'wallet') {
      const match = rewardText.match(/\d+/);
      const amt = match ? parseInt(match[0], 10) : 20;
      addWalletTransaction({
        userId: user?.id || 'usr-101',
        type: 'Credit',
        amount: amt,
        description: 'Daily Reward Wheel Bonus 🎡',
        status: 'Success',
      });
      triggerDynamicIsland('Daily Wheel Win! 🎡', `₹${amt} added directly to your FingerTip Wallet!`);
    } else if (rewardType === 'points') {
      setUser((prev) => prev ? { ...prev, loyaltyPoints: prev.loyaltyPoints + 100 } : null);
      triggerDynamicIsland('Daily Wheel Win! 🎡', '+100 Loyalty Points credited to your account!');
    } else {
      triggerDynamicIsland('Daily Wheel Win! 🎡', 'Coupon SAVE100 unlocked for your next home service!');
    }
  };

  const redeemPointsForWallet = (pointsToRedeem: number): boolean => {
    if (!user || user.loyaltyPoints < pointsToRedeem) return false;
    const walletCash = Math.floor(pointsToRedeem / 10); // 10 points = 1 Rupee
    setUser((prev) => prev ? { ...prev, loyaltyPoints: prev.loyaltyPoints - pointsToRedeem } : null);
    addWalletTransaction({
      userId: user.id,
      type: 'Credit',
      amount: walletCash,
      description: `Redeemed ${pointsToRedeem} Loyalty Points 🎁`,
      status: 'Success',
    });
    triggerConfetti();
    triggerDynamicIsland('Points Redeemed! 🎁', `Redeemed ${pointsToRedeem} pts for ₹${walletCash} Wallet Cash!`);
    return true;
  };

  const toggleCompareSupplier = (sup: SupplierProfile) => {
    setComparedSuppliers((prev) => {
      const exists = prev.some((s) => s.id === sup.id);
      if (exists) {
        return prev.filter((s) => s.id !== sup.id);
      } else {
        if (prev.length >= 3) {
          triggerDynamicIsland('Comparison Full', 'You can compare up to 3 suppliers at a time.', '⚠️');
          return prev;
        }
        return [...prev, sup];
      }
    });
  };

  const clearCompare = () => setComparedSuppliers([]);

  const createBooking = (bookingData: Omit<Booking, 'id' | 'createdAt' | 'status'>): Booking => {
    const newBooking: Booking = {
      ...bookingData,
      id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      status: 'Requested',
      estimatedArrivalMinutes: 15,
      currentSupplierDistanceKm: 2.0,
      requestedAtTimestamp: Date.now(),
      supplierResponseTimeRemaining: 1800, // 30 minutes countdown timer
    };
    setBookings((prev) => [newBooking, ...prev]);
    triggerConfetti();

    // Reward loyalty points
    setUser((prev) => prev ? { ...prev, loyaltyPoints: prev.loyaltyPoints + 100 } : null);

    addNotification({
      title: 'Booking Requested ⚡',
      message: `Your request for ${bookingData.supplierCategory} (${bookingData.supplierName}) is placed. 30m response timer started!`,
      type: 'request',
      relatedId: newBooking.id,
    });

    // Simulate supplier auto-acceptance after 3.5 seconds
    setTimeout(() => {
      setBookings((prev) =>
        prev.map((b) => (b.id === newBooking.id ? { ...b, status: 'Accepted' } : b))
      );
      addNotification({
        title: 'Supplier Accepted! 🚚',
        message: `${bookingData.supplierName} accepted your request! Response timer stopped.`,
        type: 'acceptance',
        relatedId: newBooking.id,
      });
    }, 3500);

    return newBooking;
  };

  const updateBookingStatus = (bookingId: string, status: BookingStage) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status } : b))
    );
    if (status === 'Completed') {
      triggerConfetti();
      triggerDynamicIsland('Service Completed! 🎉', 'Your service was finished successfully. Thank you!');
    }
  };

  const triggerRoleSwitchWithExitAnimation = (targetRole: UserRole) => {
    setIsExitAnimationActive(true);
    speakText('Transitioning view...');
    setTimeout(() => {
      setRole(targetRole);
      setIsExitAnimationActive(false);
    }, 1200);
  };

  const banSupplier = (supplierId: string, durationDays: number, reason: string) => {
    const banUntil = durationDays === 9999 ? 'Lifetime' : `${durationDays} Days`;
    setSuppliers((prev) =>
      prev.map((s) =>
        s.id === supplierId
          ? { ...s, isBanned: true, banReason: reason, banUntil, status: 'Offline' }
          : s
      )
    );
    addNotification({
      title: 'Supplier Banned',
      message: `Supplier #${supplierId} has been banned for ${banUntil}. Reason: ${reason}`,
      type: 'system',
    });
  };

  const unbanSupplier = (supplierId: string) => {
    setSuppliers((prev) =>
      prev.map((s) =>
        s.id === supplierId
          ? { ...s, isBanned: false, banReason: undefined, banUntil: undefined, status: 'Available' }
          : s
      )
    );
  };

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        language,
        setLanguage,
        theme,
        setTheme,
        festivalTheme,
        setFestivalTheme,
        soundEnabled,
        setSoundEnabled,
        speakText,
        user,
        setUser,
        activeSupplier,
        setActiveSupplier,
        suppliers,
        setSuppliers,
        selectedCategory,
        setSelectedCategory,
        selectedState,
        setSelectedState,
        selectedCity,
        setSelectedCity,
        locationFetched,
        setLocationFetched,
        bookings,
        setBookings,
        favorites,
        toggleFavorite,
        recentlyViewed,
        addRecentlyViewed,
        notifications,
        addNotification,
        markNotificationRead,
        clearNotifications,
        reports,
        addReport,
        walletTransactions,
        addWalletTransaction,
        isSubscriptionActive,
        activateSubscription,
        createBooking,
        updateBookingStatus,
        t,
        triggerConfetti,
        banSupplier,
        unbanSupplier,
        searchQuery,
        setSearchQuery,
        isEmergencyModalOpen,
        setIsEmergencyModalOpen,
        isVoiceSearchOpen,
        setIsVoiceSearchOpen,
        isChatOpen,
        setIsChatOpen,
        isHelpOpen,
        setIsHelpOpen,
        // Features 51-90
        isWheelOpen,
        setIsWheelOpen,
        spinWheelReward,
        redeemPointsForWallet,
        dynamicIslandNotice,
        triggerDynamicIsland,
        comparedSuppliers,
        toggleCompareSupplier,
        clearCompare,
        isComparisonOpen,
        setIsComparisonOpen,
        isMapOpen,
        setIsMapOpen,
        digitalIdSupplier,
        setDigitalIdSupplier,
        certificateBooking,
        setCertificateBooking,
        isExitAnimationActive,
        triggerRoleSwitchWithExitAnimation,
        weatherAtmosphere,
        setWeatherAtmosphere,
        cursorEffectEnabled,
        setCursorEffectEnabled,
        celebrationModalData,
        setCelebrationModalData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
