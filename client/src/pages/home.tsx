import { useState } from "react";
import { Mic, Camera, TrendingUp, Cloud, Sprout, Bug, Leaf, Sun, CloudRain, User, Award, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { getCurrentWeather, getWeatherAlerts, getMarketPrices, getWeatherForecast } from "@/lib/api";
import WeatherAlert from "@/components/weather-alert";
import VoiceChatModal from "@/components/voice-chat-modal";
import CameraModal from "@/components/camera-modal";
import { useLocation } from "wouter";

export default function Home() {
  const [isVoiceChatOpen, setIsVoiceChatOpen] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [language, setLanguage] = useState("en");
  const [sessionId] = useState(() => localStorage.getItem("krishimitra_session") || "");
  const [, setLocation] = useLocation();

  // Fetch weather data
  const { data: weather } = useQuery({
    queryKey: ["/api/weather"],
    queryFn: () => getCurrentWeather(),
  });

  // Fetch weather alerts
  const { data: alerts = [] } = useQuery({
    queryKey: ["/api/weather/alerts"],
    queryFn: () => getWeatherAlerts(),
  });

  // Fetch market prices
  const { data: marketPrices = [] } = useQuery({
    queryKey: ["/api/market/prices"],
    queryFn: () => getMarketPrices(),
  });

  // Fetch weather forecast for timeline
  const { data: forecast = [] } = useQuery({
    queryKey: ["/api/weather/forecast"],
    queryFn: () => getWeatherForecast(),
  });

  const toggleLanguage = () => {
    setLanguage(prev => prev === "en" ? "hi" : "en");
  };

  const quickActions = [
    {
      icon: Mic,
      title: language === "hi" ? "आवाज़ चैट" : "Voice Chat",
      subtitle: language === "hi" ? "प्रश्न पूछें" : "Ask questions",
      color: "text-primary",
      action: () => setIsVoiceChatOpen(true),
      testId: "quick-action-voice"
    },
    {
      icon: Camera,
      title: language === "hi" ? "फसल स्कैन" : "Scan Crop",
      subtitle: language === "hi" ? "रोग पहचानें" : "Detect diseases", 
      color: "text-chart-2",
      action: () => setIsCameraOpen(true),
      testId: "quick-action-camera"
    },
    {
      icon: TrendingUp,
      title: language === "hi" ? "बाज़ार भाव" : "Market Prices",
      subtitle: language === "hi" ? "वर्तमान दरें" : "Current rates",
      color: "text-chart-3",
      action: () => setLocation("/market"),
      testId: "quick-action-market"
    },
    {
      icon: Cloud,
      title: language === "hi" ? "मौसम" : "Weather",
      subtitle: language === "hi" ? "7-दिन पूर्वानुमान" : "7-day forecast",
      color: "text-chart-4",
      action: () => setLocation("/weather"),
      testId: "quick-action-weather"
    }
  ];

  const recentActivities = [
    {
      icon: Leaf,
      iconColor: "text-primary",
      title: language === "hi" ? "गेहूं उर्वरक सुझाव" : "Wheat Fertilizer Recommendation",
      description: language === "hi" 
        ? "NPK 12:32:16 @ 150kg/एकड़ सुझाव के अनुसार लगाया"
        : "Applied NPK 12:32:16 @ 150kg/acre as recommended",
      timestamp: language === "hi" ? "2 घंटे पहले" : "2 hours ago"
    },
    {
      icon: Bug,
      iconColor: "text-chart-2",
      title: language === "hi" ? "कीट पहचान" : "Pest Detection",
      description: language === "hi"
        ? "टमाटर के पत्तों पर माहू - उपचार सुझाया गया"
        : "Aphids detected on tomato leaves - treatment advised",
      timestamp: language === "hi" ? "5 घंटे पहले" : "5 hours ago"
    }
  ];

  const getWeatherIcon = (desc: string) => {
    const description = desc.toLowerCase();
    if (description.includes('rain')) return <CloudRain className="w-6 h-6 text-blue-500" />;
    if (description.includes('cloud')) return <Cloud className="w-6 h-6 text-gray-500" />;
    return <Sun className="w-6 h-6 text-yellow-500" />;
  };

  const communityTips = [
    {
      name: language === "hi" ? "रवि" : "Ravi",
      location: language === "hi" ? "तौहार" : "Tauhar",
      tip: language === "hi" ? "सोयाबीन में भूरंग देखे तो नीम तेल का छिड़काव करें।" : "For brown planthopper in soybean, spray neem oil.",
      avatar: "र"
    },
    {
      name: language === "hi" ? "सरस्वती" : "Saraswati",
      location: language === "hi" ? "नारसिक" : "Narasik", 
      tip: language === "hi" ? "ख्याल की कटाई सुबह करें, धूप से ना लगाए" : "Harvest wheat in the morning, avoid direct sunlight.",
      avatar: "स"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="hero-gradient relative overflow-hidden px-4 py-8">
        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <Sprout className="w-8 h-8 text-white" />
              <div>
                <h1 className="text-xl font-bold text-white">KrishiMitra</h1>
                <p className="text-xs text-white/80">
                  {language === "hi" ? "स्मार्ट फसल सलाहकार" : "Smart Crop Advisory"}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              onClick={toggleLanguage}
              className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded-md text-sm font-medium text-white border-white/20"
              data-testid="language-toggle"
            >
              {language === "hi" ? "हिं" : "EN"}
            </Button>
          </div>

          {/* Hero Content */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white mb-2">
              {language === "hi" ? "आज के भाव और मौसम देखें" : "Today's Prices & Weather"}
            </h2>
            <p className="text-white/90 text-sm mb-4">
              {language === "hi" 
                ? "फसल बेचने से पहले मादाम देखना ज़रूरी है, उतना ही यह ऐप।" 
                : "Check market rates before selling, this app is just as essential."}
            </p>
            <Button 
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-6"
              onClick={() => setLocation("/market")}
              data-testid="view-prices-cta"
            >
              {language === "hi" ? "देखें अभी" : "View Now"}
              <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
        
        {/* Decorative farmer illustration area */}
        <div className="absolute right-4 top-4 bottom-4 w-32 opacity-20">
          <div className="w-full h-full bg-white/10 rounded-lg flex items-center justify-center">
            <User className="w-16 h-16 text-white" />
          </div>
        </div>
      </section>

      {/* Weather Alerts */}
      {alerts.map((alert: any) => (
        <WeatherAlert key={alert.id} alert={alert} />
      ))}

      {/* Today's Weather Timeline */}
      <section className="px-4 mt-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-foreground">
            {language === "hi" ? "आज का मौसम" : "Today's Weather"}
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLocation("/weather")}
            className="text-primary font-medium"
          >
            {language === "hi" ? "पूरा देखें" : "View Full"}
          </Button>
        </div>
        
        <Card className="shadow-sm overflow-hidden">
          <CardContent className="p-0">
            {weather && (
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-green-50">
                <div className="flex items-center space-x-4">
                  {getWeatherIcon(weather.description)}
                  <div>
                    <p className="text-2xl font-bold text-foreground">{weather.temperature}°C</p>
                    <p className="text-sm text-muted-foreground capitalize">{weather.description}</p>
                  </div>
                </div>
                <div className="text-right text-sm text-muted-foreground">
                  <p>{language === "hi" ? "नमी" : "Humidity"}: {weather.humidity}%</p>
                  <p>{language === "hi" ? "हवा" : "Wind"}: {weather.windSpeed} km/h</p>
                </div>
              </div>
            )}
            
            {/* Weather Timeline */}
            <div className="weather-timeline custom-scroll px-4">
              {forecast.slice(0, 5).map((day: any, index: number) => {
                const hours = ['8 AM', '11 AM', '2 PM', '5 PM', '8 PM'];
                const temps = [28, 31, 29, 26, 24];
                return (
                  <div key={index} className="weather-timeline-item">
                    <p className="text-xs text-muted-foreground mb-2">{hours[index] || '8 AM'}</p>
                    {getWeatherIcon(day.description)}
                    <p className="font-semibold text-sm mt-2">{temps[index] || day.temperature.max}°</p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Market Prices Section */}
      <section className="px-4 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-foreground">
            {language === "hi" ? "आज के मंडी भाव" : "Today's Market Prices"}
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLocation("/market")}
            className="text-primary font-medium"
            data-testid="view-all-prices"
          >
            {language === "hi" ? "सभी देखें" : "View All"}
          </Button>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          {marketPrices.slice(0, 4).map((price, index) => (
            <Card key={index} className="shadow-sm">
              <CardContent className="p-3">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-6 h-6 bg-primary/10 rounded-md flex items-center justify-center">
                    <Sprout className="w-3 h-3 text-primary" />
                  </div>
                  <p className="font-medium text-sm text-foreground">{price.crop}</p>
                </div>
                <p className="text-lg font-bold text-foreground">₹{price.price}</p>
                <p className={`text-xs ${
                  price.change > 0 ? 'price-up' : price.change < 0 ? 'price-down' : 'price-neutral'
                }`}>
                  {price.changePercent}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Community Tips Section */}
      <section className="px-4 mt-6">
        <h2 className="text-lg font-semibold mb-3 text-foreground">
          {language === "hi" ? "समुदायी टिप्स" : "Community Tips"}
        </h2>
        
        <div className="space-y-3">
          {communityTips.map((tip, index) => (
            <Card key={index} className="shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <div className="farmer-avatar">
                    {tip.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <p className="font-medium text-sm text-foreground">{tip.name}</p>
                      <span className="text-xs text-muted-foreground">•</span>
                      <p className="text-xs text-muted-foreground">{tip.location}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">{tip.tip}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Government Schemes Section */}
      <section className="px-4 mt-6">
        <h2 className="text-lg font-semibold mb-3 text-foreground">
          {language === "hi" ? "सरकारी की टिप्स" : "Government Tips"}
        </h2>
        
        <div className="space-y-3">
          <Card className="shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-bold text-accent-foreground">₹</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <p className="font-medium text-sm text-foreground">PM-KISAN</p>
                    <Button size="sm" className="scheme-badge text-xs px-2 py-1 h-auto">
                      {language === "hi" ? "नेमादिक सहायता सीधे खातों" : "Direct financial assistance"}
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {language === "hi" 
                      ? "किसानों को प्रतिवर्ष ₹6000 की वित्तीय सहायता"
                      : "₹6000 annual financial support for farmers"}
                  </p>
                  <Button variant="ghost" size="sm" className="p-0 h-auto text-primary text-xs mt-1">
                    {language === "hi" ? "और पढ़ें" : "Learn more"} →
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Sprout className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <p className="font-medium text-sm text-foreground">
                      {language === "hi" ? "कृषि मित्र जीव" : "Krishi Mitri Jeev"}
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {language === "hi" 
                      ? "मुकुल सीत कान्धे व सलाह।" 
                      : "Free soil testing and advice."}
                  </p>
                  <Button variant="ghost" size="sm" className="p-0 h-auto text-primary text-xs mt-1">
                    {language === "hi" ? "और पढ़ें" : "Learn more"} →
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Bottom Section with Call to Action */}
      <section className="px-4 mt-6 mb-24">
        <h2 className="text-lg font-semibold mb-3 text-foreground">
          {language === "hi" ? "हमारे किसान क्या कहते हैं" : "What Our Farmers Say"}
        </h2>
        
        <Card className="shadow-sm mb-6">
          <CardContent className="p-4 text-center">
            <div className="mb-3">
              <div className="farmer-avatar mx-auto mb-2">
                {language === "hi" ? "अ" : "A"}
              </div>
              <p className="font-medium text-sm text-foreground">
                {language === "hi" ? "अरुण कुमार" : "Arun Kumar"}
              </p>
              <p className="text-xs text-muted-foreground">
                {language === "hi" ? "बिहार" : "Bihar"}
              </p>
            </div>
            <p className="text-sm text-muted-foreground italic">
              {language === "hi" 
                ? "\"इस ऐप से बहुत फायदा हुआ है। अब सही समय पर फसल बेच पाता हूं।\"" 
                : "\"This app has been very helpful. Now I can sell crops at the right time.\""}
            </p>
          </CardContent>
        </Card>

        {/* Quick Actions Grid */}
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map(({ icon: Icon, title, subtitle, color, action, testId }) => (
            <Button
              key={testId}
              variant="outline"
              onClick={action}
              className="bg-card hover:bg-muted border border-border rounded-xl p-4 h-auto flex flex-col items-center text-center transition-colors shadow-sm"
              data-testid={testId}
            >
              <Icon className={`w-6 h-6 ${color} mb-2`} />
              <p className="font-medium text-sm text-foreground">{title}</p>
              <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
            </Button>
          ))}
        </div>
      </section>

      {/* Modals */}
      <VoiceChatModal
        isOpen={isVoiceChatOpen}
        onClose={() => setIsVoiceChatOpen(false)}
        sessionId={sessionId}
      />
      
      <CameraModal
        isOpen={isCameraOpen}
        onClose={() => setIsCameraOpen(false)}
        sessionId={sessionId}
      />
    </div>
  );
}
