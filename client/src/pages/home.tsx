import { useState } from "react";
import { Mic, Camera, TrendingUp, Cloud, Sprout, Bug, Leaf, Sun, CloudRain, User, Award, ChevronRight } from "lucide-react";
import farmerHeroImage from "@/assets/farmer-hero.png";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { getCurrentWeather, getWeatherAlerts, getMarketPrices, getWeatherForecast } from "@/lib/api";
import WeatherAlert from "@/components/weather-alert";
import VoiceChatModal from "@/components/voice-chat-modal";
import CameraModal from "@/components/camera-modal";
import LanguageSwitcher from "@/components/language-switcher";
import { useLanguage } from "@/contexts/language-context";
import { useLocation } from "wouter";

export default function Home() {
  const [isVoiceChatOpen, setIsVoiceChatOpen] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [sessionId] = useState(() => localStorage.getItem("krishimitra_session") || "");
  const [, setLocation] = useLocation();
  const { language, setLanguage, t } = useLanguage();
  
  const toggleLanguage = () => {
    setLanguage(language === 'hi' ? 'en' : 'hi');
  };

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

  const quickActions = [
    {
      icon: Mic,
      title: t.chat.voiceInput,
      subtitle: t.home.askExpert,
      color: "text-primary",
      action: () => setIsVoiceChatOpen(true),
      testId: "quick-action-voice"
    },
    {
      icon: Camera,
      title: t.home.scanCrop,
      subtitle: t.pestDisease.detectIssues, 
      color: "text-chart-2",
      action: () => setIsCameraOpen(true),
      testId: "quick-action-camera"
    },
    {
      icon: TrendingUp,
      title: t.market.currentPrices,
      subtitle: t.home.viewMarket,
      color: "text-chart-3",
      action: () => setLocation("/market"),
      testId: "quick-action-market"
    },
    {
      icon: Cloud,
      title: t.weather.forecast,
      subtitle: t.weather.thisWeek,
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
    <div className="min-h-screen bg-white">
      {/* Modern Hero Section */}
      <section className="relative overflow-hidden bg-white">
        {/* Hero Image Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.3) 100%), url(${farmerHeroImage})`,
            backgroundPosition: '50% 20%'
          }}
        />
        
        <div className="relative z-10 px-6 py-12">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-[#A7F432] rounded-xl flex items-center justify-center">
                <Sprout className="w-6 h-6 text-black" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">KrishiMitra</h1>
                <p className="text-sm text-white/80">
                  {language === "hi" ? "स्मार्ट फसल सलाहकार" : "Smart Crop Advisory"}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              onClick={toggleLanguage}
              className="bg-[#A7F432] hover:bg-[#A7F432]/90 text-black font-medium px-4 py-2 rounded-xl"
              data-testid="language-toggle"
            >
              {language === "hi" ? "हिं" : "EN"}
            </Button>
          </div>

          {/* Welcome Message */}
          <div className="mb-8">
            <h2 className="text-lg font-medium text-white/90 mb-2">
              {language === "hi" ? "नमस्कार, किसान भाई" : "Good morning, Farmer"}
            </h2>
            <h3 className="text-3xl font-bold text-white mb-4">
              {language === "hi" ? "आज के भाव और मौसम" : "Today's Prices & Weather"}
            </h3>
            <p className="text-white/80 text-base leading-relaxed mb-6">
              {language === "hi" 
                ? "फसल बेचने से पहले मंडी भाव देखना जरूरी है। यह ऐप आपकी मदद करेगा।" 
                : "Check market rates before selling your crops. This app will help you make smart decisions."}
            </p>
            
            {/* Primary CTA Button */}
            <Button 
              className="bg-[#A7F432] hover:bg-[#A7F432]/90 text-black font-bold px-8 py-3 rounded-xl text-lg shadow-lg"
              onClick={() => setLocation("/market")}
              data-testid="view-prices-cta"
            >
              {language === "hi" ? "मंडी भाव देखें" : "View Market Prices"}
              <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
        
        {/* Decorative overlay gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* Weather Alerts */}
      {alerts.map((alert: any) => (
        <WeatherAlert key={alert.id} alert={alert} />
      ))}

      {/* Today's Weather */}
      <section className="px-6 mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-black">
            {language === "hi" ? "आज का मौसम" : "Today's Weather"}
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLocation("/weather")}
            className="text-[#A7F432] font-medium hover:text-[#A7F432]/80"
          >
            {language === "hi" ? "सभी देखें" : "See all"}
          </Button>
        </div>
        
        <Card className="bg-white rounded-2xl shadow-sm border-0 overflow-hidden">
          <CardContent className="p-0">
            {weather && (
              <div className="p-6 bg-gradient-to-br from-[#A7F432]/10 to-[#A7F432]/5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-[#A7F432]/20 rounded-2xl flex items-center justify-center">
                      {getWeatherIcon(weather.description)}
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-black">{weather.temperature}°C</p>
                      <p className="text-base text-gray-600 capitalize">{weather.description}</p>
                    </div>
                  </div>
                  <div className="text-right space-y-1">
                    <div className="text-sm text-gray-600">
                      <p>{language === "hi" ? "नमी" : "Humidity"}: <span className="font-medium text-black">{weather.humidity}%</span></p>
                      <p>{language === "hi" ? "हवा" : "Wind"}: <span className="font-medium text-black">{weather.windSpeed} km/h</span></p>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {/* Weather Timeline */}
            <div className="p-4 border-t border-gray-100">
              <div className="flex justify-between overflow-x-auto space-x-4">
                {forecast.slice(0, 5).map((day: any, index: number) => {
                  const hours = ['8 AM', '11 AM', '2 PM', '5 PM', '8 PM'];
                  const temps = [28, 31, 29, 26, 24];
                  return (
                    <div key={index} className="flex flex-col items-center space-y-2 min-w-[60px]">
                      <p className="text-xs text-gray-500 font-medium">{hours[index] || '8 AM'}</p>
                      <div className="w-8 h-8 flex items-center justify-center">
                        {getWeatherIcon(day.description)}
                      </div>
                      <p className="font-bold text-sm text-black">{temps[index] || day.temperature.max}°</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Market Prices */}
      <section className="px-6 mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-black">
            {language === "hi" ? "मंडी भाव" : "Market Prices"}
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLocation("/market")}
            className="text-[#A7F432] font-medium hover:text-[#A7F432]/80"
            data-testid="view-all-prices"
          >
            {language === "hi" ? "सभी देखें" : "See all"}
          </Button>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {marketPrices.slice(0, 4).map((price, index) => (
            <Card key={index} className="bg-white rounded-2xl shadow-sm border-0 p-5">
              <CardContent className="p-0">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-[#A7F432]/20 rounded-xl flex items-center justify-center">
                    <Sprout className="w-5 h-5 text-[#A7F432]" />
                  </div>
                  <p className="font-semibold text-base text-black">{price.crop}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold text-black">₹{price.price.toLocaleString()}</p>
                  <p className={`text-sm font-medium ${
                    price.change > 0 ? 'text-green-600' : price.change < 0 ? 'text-red-500' : 'text-gray-500'
                  }`}>
                    {price.changePercent}
                  </p>
                  <p className="text-xs text-gray-500">{price.unit}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Community Tips */}
      <section className="px-6 mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-black">
            {language === "hi" ? "किसान टिप्स" : "Farmer Tips"}
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLocation("/community")}
            className="text-[#A7F432] font-medium hover:text-[#A7F432]/80"
          >
            {language === "hi" ? "सभी देखें" : "See all"}
          </Button>
        </div>
        
        <div className="space-y-4">
          {communityTips.map((tip, index) => (
            <Card key={index} className="bg-white rounded-2xl shadow-sm border-0">
              <CardContent className="p-5">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#A7F432]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-lg font-bold text-[#A7F432]">{tip.avatar}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <p className="font-bold text-base text-black">{tip.name}</p>
                      <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                      <p className="text-sm text-gray-500">{tip.location}</p>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed">{tip.tip}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Government Schemes */}
      <section className="px-6 mt-8">
        <h2 className="text-xl font-bold mb-4 text-black">
          {language === "hi" ? "सरकारी योजनाएं" : "Government Schemes"}
        </h2>
        
        <div className="space-y-4">
          <Card className="bg-[#A7F432]/5 rounded-2xl border-0">
            <CardContent className="p-5">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-[#A7F432]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-lg font-bold text-[#A7F432]">₹</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <p className="font-bold text-lg text-black">PM-KISAN</p>
                    <div className="bg-[#A7F432]/20 text-[#A7F432] text-xs px-3 py-1 rounded-lg font-medium">
                      {language === "hi" ? "सिधी सहायता" : "Direct Help"}
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 mb-3">
                    {language === "hi" 
                      ? "हर साल ₹6,000 सिधे आपके खाते में"
                      : "₹6,000 directly to your account every year"}
                  </p>
                  <Button variant="ghost" size="sm" className="p-0 h-auto text-[#A7F432] text-sm font-medium hover:text-[#A7F432]/80">
                    {language === "hi" ? "और जानें" : "Learn more"} →
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Quick Actions Grid */}
      <section className="px-6 mt-8">
        <h2 className="text-xl font-bold mb-4 text-black">
          {language === "hi" ? "क्या करना चाहते हैं?" : "What would you like to do?"}
        </h2>
        <div className="grid grid-cols-2 gap-4 mb-8">
          {quickActions.map(({ icon: Icon, title, subtitle, color, action, testId }) => (
            <Button
              key={testId}
              variant="outline"
              onClick={action}
              className="bg-white hover:bg-gray-50 border-0 rounded-2xl p-6 h-auto flex flex-col items-center text-center transition-all shadow-sm hover:shadow-md"
              data-testid={testId}
            >
              <div className="w-12 h-12 bg-[#A7F432]/20 rounded-xl flex items-center justify-center mb-3">
                <Icon className="w-6 h-6 text-[#A7F432]" />
              </div>
              <p className="font-bold text-sm text-black mb-1">{title}</p>
              <p className="text-xs text-gray-600">{subtitle}</p>
            </Button>
          ))}
        </div>
      </section>

      {/* Testimonial */}
      <section className="px-6 mt-8 mb-24">
        <h2 className="text-xl font-bold mb-4 text-black">
          {language === "hi" ? "किसान क्या कहते हैं" : "What Farmers Say"}
        </h2>
        
        <Card className="bg-white rounded-2xl shadow-sm border-0 mb-6">
          <CardContent className="p-6 text-center">
            <div className="mb-4">
              <div className="w-16 h-16 bg-[#A7F432]/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-xl font-bold text-[#A7F432]">{language === "hi" ? "अ" : "A"}</span>
              </div>
              <p className="font-bold text-lg text-black">
                {language === "hi" ? "अरुण कुमार" : "Arun Kumar"}
              </p>
              <p className="text-sm text-gray-500">
                {language === "hi" ? "बिहार" : "Bihar"}
              </p>
            </div>
            <p className="text-base text-gray-700 leading-relaxed italic">
              {language === "hi" 
                ? "\"इस ऐप से बहुत फायदा हुआ है। अब सही वक्त पर फसल बेचता हूं।\"" 
                : "\"This app is amazing! Now I always know the best time to sell my crops and get good prices.\""}
            </p>
          </CardContent>
        </Card>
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
