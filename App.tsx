import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { WelcomeIntro } from './components/intro/WelcomeIntro';
import { RoleSelection } from './components/role/RoleSelection';
import { Header } from './components/common/Header';
import { UserDashboard } from './components/user/UserDashboard';
import { SupplierDashboard } from './components/supplier/SupplierDashboard';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { UserAuthModal } from './components/auth/UserAuthModal';
import { AdminLoginModal } from './components/auth/AdminLoginModal';
import { SupplierLoginModal } from './components/auth/SupplierLoginModal';
import { UserProfileModal } from './components/user/UserProfileModal';
import { SubscriptionModal } from './components/user/SubscriptionModal';
import { NotificationDrawer } from './components/common/NotificationDrawer';
import { VoiceSearchModal } from './components/common/VoiceSearchModal';
import { CustomerChatModal } from './components/common/CustomerChatModal';
import { HelpCenterModal } from './components/common/HelpCenterModal';
import { DynamicIsland } from './components/common/DynamicIsland';
import { DailyRewardWheelModal } from './components/common/DailyRewardWheelModal';
import { FakeLiveActivityTicker } from './components/common/FakeLiveActivityTicker';
import { AnimatedWeatherBackground } from './components/common/AnimatedWeatherBackground';
import { ServiceComparisonModal } from './components/common/ServiceComparisonModal';
import { DigitalIdCardModal } from './components/common/DigitalIdCardModal';
import { ServiceCompletionCertificateModal } from './components/common/ServiceCompletionCertificateModal';
import { InteractiveIndiaMapModal } from './components/common/InteractiveIndiaMapModal';
import { CelebrationModal } from './components/common/CelebrationModal';
import { ExitDoorAnimationOverlay } from './components/common/ExitDoorAnimationOverlay';
import { AnimatedFooter } from './components/common/AnimatedFooter';
import { GrandCelebrationModal } from './components/common/GrandCelebrationModal';
import { AppTourModal } from './components/common/AppTourModal';
import { SupportAndSettingsModal } from './components/common/SupportAndSettingsModal';
import { ServiceGalleryModal } from './components/common/ServiceGalleryModal';

const AppContent: React.FC = () => {
  const { role } = useApp();

  // Modals state
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAdminAuthModalOpen, setIsAdminAuthModalOpen] = useState(false);
  const [isSupplierAuthModalOpen, setIsSupplierAuthModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  const [isNotificationDrawerOpen, setIsNotificationDrawerOpen] = useState(false);

  // New Modals (Features 220, 250, 216, 229)
  const [isGrandCelebrationOpen, setIsGrandCelebrationOpen] = useState(false);
  const [isAppTourOpen, setIsAppTourOpen] = useState(false);
  const [isSupportSettingsOpen, setIsSupportSettingsOpen] = useState(false);
  const [isServiceGalleryOpen, setIsServiceGalleryOpen] = useState(false);

  // Feature 236: Top Scroll Progress Bar
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (role === 'welcome') {
    return <WelcomeIntro />;
  }

  if (role === 'role_select') {
    return <RoleSelection />;
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans selection:bg-amber-500 selection:text-black relative">
      {/* FEATURE 236: TOP SCROLL PROGRESS BAR */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-neutral-900 z-50 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-300 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Background Particles & Atmosphere */}
      <AnimatedWeatherBackground />

      {/* Top Floating Dynamic Island */}
      <DynamicIsland />

      {/* Exit Door Close Overlay */}
      <ExitDoorAnimationOverlay />

      {/* Corner Live Activity Bubble Ticker */}
      <FakeLiveActivityTicker />

      {/* Header Bar */}
      <Header
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        onOpenNotifications={() => setIsNotificationDrawerOpen(true)}
      />

      {/* Floating Action Trigger Bar for New Modal Features (216, 220, 229, 250) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-2">
        <button
          onClick={() => setIsGrandCelebrationOpen(true)}
          className="p-3.5 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-black text-xs shadow-2xl shadow-amber-500/50 hover:scale-110 transition cursor-pointer flex items-center gap-1.5 border-2 border-white"
          title="100th Booking Grand Celebration (Feature 250)"
        >
          <span>🏆</span>
          <span className="hidden sm:inline font-extrabold uppercase tracking-wider text-[10px]">100th Milestone</span>
        </button>

        <button
          onClick={() => setIsAppTourOpen(true)}
          className="p-3 rounded-full bg-neutral-900 border border-amber-500/40 text-amber-300 text-xs shadow-xl hover:scale-110 transition cursor-pointer flex items-center justify-center"
          title="Interactive App Tour (Feature 220)"
        >
          <span>🎓 Tour</span>
        </button>

        <button
          onClick={() => setIsSupportSettingsOpen(true)}
          className="p-3 rounded-full bg-neutral-900 border border-neutral-700 text-white text-xs shadow-xl hover:scale-110 transition cursor-pointer flex items-center justify-center"
          title="Help & Support (Feature 216)"
        >
          <span>💬 Support</span>
        </button>
      </div>

      {/* Main View Area */}
      <main className="flex-1 pb-8 relative z-10">
        {role === 'user' && (
          <UserDashboard onOpenSubscription={() => setIsSubscriptionModalOpen(true)} />
        )}
        {role === 'supplier' && <SupplierDashboard />}
        {role === 'admin' && <AdminDashboard />}
      </main>

      {/* Animated Footer */}
      <AnimatedFooter />

      {/* Shared Modals */}
      <DailyRewardWheelModal />
      <ServiceComparisonModal />
      <DigitalIdCardModal />
      <ServiceCompletionCertificateModal />
      <InteractiveIndiaMapModal />
      <CelebrationModal />

      {/* Features 220, 250, 216, 229 Modals */}
      <GrandCelebrationModal
        isOpen={isGrandCelebrationOpen}
        onClose={() => setIsGrandCelebrationOpen(false)}
      />
      <AppTourModal
        isOpen={isAppTourOpen}
        onClose={() => setIsAppTourOpen(false)}
      />
      <SupportAndSettingsModal
        isOpen={isSupportSettingsOpen}
        onClose={() => setIsSupportSettingsOpen(false)}
      />
      <ServiceGalleryModal
        isOpen={isServiceGalleryOpen}
        onClose={() => setIsServiceGalleryOpen(false)}
      />

      <UserAuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccessLogin={() => setIsAuthModalOpen(false)}
      />

      <AdminLoginModal
        isOpen={isAdminAuthModalOpen}
        onClose={() => setIsAdminAuthModalOpen(false)}
        onSuccess={() => setIsAdminAuthModalOpen(false)}
      />

      <SupplierLoginModal
        isOpen={isSupplierAuthModalOpen}
        onClose={() => setIsSupplierAuthModalOpen(false)}
        onSuccess={() => setIsSupplierAuthModalOpen(false)}
      />

      <UserProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
      />

      <SubscriptionModal
        isOpen={isSubscriptionModalOpen}
        onClose={() => setIsSubscriptionModalOpen(false)}
      />

      <NotificationDrawer
        isOpen={isNotificationDrawerOpen}
        onClose={() => setIsNotificationDrawerOpen(false)}
      />

      <VoiceSearchModal />
      <CustomerChatModal />
      <HelpCenterModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

