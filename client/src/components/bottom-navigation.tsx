import { Link, useLocation } from "wouter";
import { Home, MessageCircle, Camera, TrendingUp, User } from "lucide-react";

export default function BottomNavigation() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", label: "Home", icon: Home, testId: "nav-home" },
    { path: "/chat", label: "Chat", icon: MessageCircle, testId: "nav-chat" },
    { path: "/camera", label: "Scan", icon: Camera, testId: "nav-camera" },
    { path: "/market", label: "Market", icon: TrendingUp, testId: "nav-market" },
    { path: "/weather", label: "Weather", icon: User, testId: "nav-weather" }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-4 py-2 shadow-lg z-40">
      <div className="flex items-center justify-around">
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
