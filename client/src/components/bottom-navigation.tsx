import { Link, useLocation } from "wouter";
import { Home, MessageCircle, Camera, TrendingUp, Leaf, CloudRain, Bug, Users } from "lucide-react";
import { useTranslations } from "@/contexts/language-context";

export default function BottomNavigation() {
  const [location] = useLocation();
  const t = useTranslations();

  const navItems = [
    { path: "/", label: t.common.home, icon: Home, testId: "nav-home" },
    { path: "/chat", label: t.common.chat, icon: MessageCircle, testId: "nav-chat" },
    { path: "/camera", label: t.common.scan, icon: Camera, testId: "nav-camera" },
    { path: "/pest-disease", label: t.common.pest, icon: Bug, testId: "nav-pest-disease" },
    { path: "/community", label: t.common.community, icon: Users, testId: "nav-community" },
    { path: "/soil", label: t.common.soil, icon: Leaf, testId: "nav-soil" },
    { path: "/market", label: t.common.market, icon: TrendingUp, testId: "nav-market" },
    { path: "/weather", label: t.common.weather, icon: CloudRain, testId: "nav-weather" }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-2 py-2 shadow-lg z-40 overflow-x-auto">
      <div className="flex items-center justify-around min-w-fit">
        {navItems.map(({ path, label, icon: Icon, testId }) => {
          const isActive = location === path;
          return (
            <Link key={path} href={path}>
              <button 
                data-testid={testId}
                className={`flex flex-col items-center space-y-1 min-h-[44px] px-2 py-1 transition-colors ${
                  isActive 
                    ? "text-primary" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{label}</span>
              </button>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
