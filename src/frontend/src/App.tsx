import { Toaster } from "@/components/ui/sonner";
import { Bell, Home, PlusSquare, Search, User } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import CreatePostModal from "./pages/CreatePostModal";
import ExplorePage from "./pages/ExplorePage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import NotificationsPage from "./pages/NotificationsPage";
import ProfilePage from "./pages/ProfilePage";

type Tab = "home" | "explore" | "create" | "notifications" | "profile";

const NAV_ITEMS: {
  id: Tab;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  ocid: string;
}[] = [
  { id: "home", icon: Home, label: "Home", ocid: "nav.home_link" },
  { id: "explore", icon: Search, label: "Explore", ocid: "nav.explore_link" },
  {
    id: "create",
    icon: PlusSquare,
    label: "Create",
    ocid: "nav.create_button",
  },
  {
    id: "notifications",
    icon: Bell,
    label: "Activity",
    ocid: "nav.notifications_link",
  },
  { id: "profile", icon: User, label: "Profile", ocid: "nav.profile_link" },
];

function AppHeader({ tab }: { tab: Tab }) {
  const titles: Record<Tab, string> = {
    home: "Pixora",
    explore: "Explore",
    create: "Create",
    notifications: "Activity",
    profile: "Profile",
  };

  return (
    <header className="sticky top-0 z-20 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="flex items-center justify-between px-4 h-14">
        <h1 className="font-display font-bold text-xl pixora-gradient-text">
          {titles[tab]}
        </h1>
      </div>
    </header>
  );
}

function BottomNav({
  activeTab,
  onTabChange,
  unreadNotifications,
}: {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
  unreadNotifications: number;
}) {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] nav-bar z-30 safe-area-bottom">
      <div className="flex items-center justify-around px-2 py-2">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const isCreate = item.id === "create";

          return (
            <button
              type="button"
              key={item.id}
              className={`flex flex-col items-center justify-center gap-0.5 min-w-[48px] py-1 transition-all duration-200 ${
                isCreate
                  ? "relative"
                  : isActive
                    ? "text-brand"
                    : "text-muted-foreground hover:text-foreground"
              }`}
              onClick={() => onTabChange(item.id)}
              data-ocid={item.ocid}
              aria-label={item.label}
            >
              {isCreate ? (
                <div className="w-11 h-11 rounded-2xl pixora-gradient flex items-center justify-center shadow-brand">
                  <Icon className="w-5 h-5 text-white" />
                </div>
              ) : (
                <>
                  <div className="relative">
                    <Icon
                      className={`w-6 h-6 transition-all duration-200 ${isActive ? "scale-110" : "scale-100"}`}
                    />
                    {item.id === "notifications" && unreadNotifications > 0 && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand rounded-full text-white text-[9px] flex items-center justify-center font-bold">
                        {unreadNotifications > 9 ? "9+" : unreadNotifications}
                      </span>
                    )}
                  </div>
                  <span
                    className={`text-[10px] leading-none font-medium ${isActive ? "text-brand" : "text-muted-foreground"}`}
                  >
                    {item.label}
                  </span>
                  {isActive && !isCreate && (
                    <motion.div
                      className="absolute bottom-0 w-1 h-1 rounded-full bg-brand"
                      layoutId="activeTabDot"
                    />
                  )}
                </>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default function App() {
  const { identity, isInitializing } = useInternetIdentity();
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [createOpen, setCreateOpen] = useState(false);
  const [theme] = useState<"dark" | "light">("dark");

  // Apply theme
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const handleTabChange = (tab: Tab) => {
    if (tab === "create") {
      setCreateOpen(true);
    } else {
      setActiveTab(tab);
    }
  };

  if (isInitializing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-brand">
            <img
              src="/assets/generated/pixora-logo-transparent.dim_200x200.png"
              alt="Pixora"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-5 h-5 border-2 border-brand/30 border-t-brand rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  if (!identity) {
    return (
      <>
        <LoginPage />
        <Toaster position="top-center" richColors />
      </>
    );
  }

  const pageVariants = {
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
  };

  return (
    <div className="min-h-screen bg-surface-raised flex items-start justify-center">
      {/* App container - mobile width centered on desktop */}
      <div className="relative w-full max-w-[430px] min-h-screen bg-background flex flex-col shadow-2xl overflow-hidden">
        <AppHeader tab={activeTab} />

        {/* Main content */}
        <main className="flex-1 flex flex-col overflow-hidden relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              className="flex-1 flex flex-col absolute inset-0"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.2, ease: "easeInOut" }}
            >
              {activeTab === "home" && <HomePage />}
              {activeTab === "explore" && <ExplorePage />}
              {activeTab === "notifications" && <NotificationsPage />}
              {activeTab === "profile" && <ProfilePage />}
            </motion.div>
          </AnimatePresence>
        </main>

        <BottomNav
          activeTab={activeTab}
          onTabChange={handleTabChange}
          unreadNotifications={2}
        />

        {/* Footer */}
        <div className="hidden" aria-hidden>
          <p>
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>

      {/* Desktop background pattern */}
      <div className="fixed inset-0 -z-10 bg-surface-raised hidden md:block">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 pixora-gradient rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 pixora-gradient rounded-full blur-3xl" />
        </div>
      </div>

      <CreatePostModal open={createOpen} onClose={() => setCreateOpen(false)} />
      <Toaster position="top-center" richColors />
    </div>
  );
}
