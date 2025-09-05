import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/contexts/language-context";
import { useState, useEffect } from "react";
import Home from "@/pages/home";
import Chat from "@/pages/chat";
import Camera from "@/pages/camera";
import Market from "@/pages/market";
import Weather from "@/pages/weather";
import Soil from "@/pages/soil";
import PestDisease from "@/pages/pest-disease";
import Community from "@/pages/community";
import BottomNavigation from "@/components/bottom-navigation";
import FloatingVoiceButton from "@/components/floating-voice-button";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/chat" component={Chat} />
      <Route path="/camera" component={Camera} />
      <Route path="/market" component={Market} />
      <Route path="/weather" component={Weather} />
      <Route path="/soil" component={Soil} />
      <Route path="/pest-disease" component={PestDisease} />
      <Route path="/community" component={Community} />
    </Switch>
  );
}

function App() {
  const [sessionId, setSessionId] = useState<string>("");

  useEffect(() => {
    // Create or retrieve session ID
    let storedSessionId = localStorage.getItem("krishimitra_session");
    if (!storedSessionId) {
      storedSessionId = crypto.randomUUID();
      localStorage.setItem("krishimitra_session", storedSessionId);
    }
    setSessionId(storedSessionId);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <TooltipProvider>
          <div className="min-h-screen bg-background">
            <main className="pb-20">
              <Router />
            </main>
            <BottomNavigation />
            <FloatingVoiceButton sessionId={sessionId} />
            <Toaster />
          </div>
        </TooltipProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
