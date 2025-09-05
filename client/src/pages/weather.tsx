import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Cloud, 
  CloudRain, 
  Sun, 
  Wind, 
  Droplets, 
  Thermometer,
  ArrowLeft,
  AlertTriangle,
  Eye,
  Sunrise,
  Sunset
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getCurrentWeather, getWeatherForecast, getWeatherAlerts } from "@/lib/api";
import { useLocation } from "wouter";
import WeatherAlert from "@/components/weather-alert";

export default function Weather() {
  const [language, setLanguage] = useState("en");
  const [, setLocation] = useLocation();

  const { data: weather, isLoading: weatherLoading } = useQuery({
    queryKey: ["/api/weather"],
    queryFn: () => getCurrentWeather(),
  });

  const { data: forecast = [], isLoading: forecastLoading } = useQuery({
    queryKey: ["/api/weather/forecast"],
    queryFn: () => getWeatherForecast(),
  });

  const { data: alerts = [] } = useQuery({
    queryKey: ["/api/weather/alerts"],
    queryFn: () => getWeatherAlerts(),
  });

  const toggleLanguage = () => {
    setLanguage(prev => prev === "en" ? "hi" : "en");
  };

  const getWeatherIcon = (description: string) => {
    const desc = description.toLowerCase();
    if (desc.includes('rain') || desc.includes('shower')) {
      return <CloudRain className="w-8 h-8 text-chart-3" />;
    }
    if (desc.includes('cloud')) {
      return <Cloud className="w-8 h-8 text-muted-foreground" />;
    }
    if (desc.includes('clear') || desc.includes('sunny')) {
      return <Sun className="w-8 h-8 text-accent" />;
    }
    return <Cloud className="w-8 h-8 text-muted-foreground" />;
  };

  const getDayName = (dateString: string) => {
    const date = new Date(dateString);
    const days = language === "hi" 
      ? ["रवि", "सोम", "मंगल", "बुध", "गुरु", "शुक्र", "शनि"]
      : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return days[date.getDay()];
  };

  const farmingAdvice = [
    {
      condition: "rain",
      advice: language === "hi" 
        ? "फसलों को ढकें और जल निकासी सुनिश्चित करें"
        : "Cover crops and ensure proper drainage"
    },
    {
      condition: "sunny",
      advice: language === "hi"
        ? "सिंचाई के लिए अच्छा समय, दोपहर में छाया प्रदान करें"
        : "Good time for irrigation, provide shade during noon"
    },
    {
      condition: "cloudy",
      advice: language === "hi"
        ? "कीटनाशक छिड़काव के लिए उपयुक्त मौसम"
        : "Suitable weather for pesticide spraying"
    }
  ];

  if (weatherLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground px-4 py-3 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setLocation("/")}
              className="text-primary-foreground hover:bg-primary-foreground/20"
              data-testid="back-to-home"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-lg font-bold">
                {language === "hi" ? "मौसम पूर्वानुमान" : "Weather Forecast"}
              </h1>
              <p className="text-xs opacity-90">
                {language === "hi" ? "कृषि मौसम जानकारी" : "Agricultural Weather Info"}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            onClick={toggleLanguage}
            className="bg-primary-foreground/20 hover:bg-primary-foreground/30 px-3 py-1 rounded-md text-sm font-medium"
            data-testid="language-toggle"
          >
            {language === "hi" ? "हिं" : "EN"}
          </Button>
        </div>
      </header>

      {/* Weather Alerts */}
      {alerts.map((alert) => (
        <WeatherAlert key={alert.id} alert={alert} />
      ))}

      <div className="p-4 space-y-6">
        {/* Current Weather */}
        {weather && (
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                {getWeatherIcon(weather.description)}
                <span>{language === "hi" ? "वर्तमान मौसम" : "Current Weather"}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Main Weather Display */}
                <div className="text-center">
                  <div className="text-4xl font-bold text-foreground mb-2">
                    {weather.temperature}°C
                  </div>
                  <p className="text-lg text-muted-foreground capitalize mb-1">
                    {weather.description}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {weather.location}
                  </p>
                </div>

                {/* Weather Metrics Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-muted/50 rounded-lg p-3 text-center">
                    <Droplets className="w-6 h-6 text-chart-3 mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground">
                      {language === "hi" ? "नमी" : "Humidity"}
                    </p>
                    <p className="font-bold text-foreground">{weather.humidity}%</p>
                  </div>
                  
                  <div className="bg-muted/50 rounded-lg p-3 text-center">
                    <Wind className="w-6 h-6 text-chart-4 mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground">
                      {language === "hi" ? "हवा की गति" : "Wind Speed"}
                    </p>
                    <p className="font-bold text-foreground">{weather.windSpeed} km/h</p>
                  </div>
                  
                  <div className="bg-muted/50 rounded-lg p-3 text-center">
                    <CloudRain className="w-6 h-6 text-chart-2 mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground">
                      {language === "hi" ? "बारिश की संभावना" : "Rain Chance"}
                    </p>
                    <p className="font-bold text-foreground">{weather.rainfall}%</p>
                  </div>
                  
                  <div className="bg-muted/50 rounded-lg p-3 text-center">
                    <Eye className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground">
                      {language === "hi" ? "दृश्यता" : "Visibility"}
                    </p>
                    <p className="font-bold text-foreground">10 km</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* 7-Day Forecast */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>
              {language === "hi" ? "7-दिन का पूर्वानुमान" : "7-Day Forecast"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {forecastLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary" />
              </div>
            ) : (
              <div className="space-y-3">
                {forecast.map((day, index) => (
                  <div 
                    key={index} 
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                    data-testid={`forecast-day-${index}`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 text-center">
                        <p className="text-sm font-medium">
                          {index === 0 
                            ? (language === "hi" ? "आज" : "Today")
                            : getDayName(day.date)
                          }
                        </p>
                      </div>
                      {getWeatherIcon(day.description)}
                      <div>
                        <p className="text-sm capitalize">{day.description}</p>
                        {day.rainfall > 0 && (
                          <p className="text-xs text-chart-3">
                            {language === "hi" ? "बारिश" : "Rain"}: {day.rainfall}mm
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">
                        {day.temperature.max}°
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {day.temperature.min}°
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Farming Advice */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Sunrise className="w-5 h-5 text-accent" />
              <span>
                {language === "hi" ? "कृषि सलाह" : "Farming Advice"}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {farmingAdvice.map((item, index) => (
                <div key={index} className="bg-muted/30 rounded-lg p-3">
                  <p className="text-sm">{item.advice}</p>
                </div>
              ))}
              
              {weather && weather.temperature > 35 && (
                <div className="bg-accent/20 border border-accent rounded-lg p-3">
                  <div className="flex items-start space-x-2">
                    <AlertTriangle className="w-5 h-5 text-accent-foreground flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-accent-foreground">
                        {language === "hi" ? "गर्मी की चेतावनी" : "Heat Warning"}
                      </p>
                      <p className="text-sm text-accent-foreground/80 mt-1">
                        {language === "hi" 
                          ? "अत्यधिक गर्मी। फसलों के लिए अतिरिक्त पानी की व्यवस्था करें।"
                          : "Extreme heat detected. Ensure extra water supply for crops."
                        }
                      </p>
                    </div>
                  </div>
                </div>
              )}
              
              {weather && weather.humidity < 30 && (
                <div className="bg-chart-2/20 border border-chart-2 rounded-lg p-3">
                  <div className="flex items-start space-x-2">
                    <Droplets className="w-5 h-5 text-chart-2 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">
                        {language === "hi" ? "कम नमी" : "Low Humidity"}
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {language === "hi"
                          ? "नमी कम है। सिंचाई पर विचार करें।"
                          : "Low humidity detected. Consider irrigation."
                        }
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Quick Weather Actions */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>
              {language === "hi" ? "त्वरित क्रियाएं" : "Quick Actions"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                className="h-auto p-4 flex flex-col items-center space-y-2"
                data-testid="irrigation-reminder"
              >
                <Droplets className="w-6 h-6 text-chart-3" />
                <span className="text-sm text-center">
                  {language === "hi" ? "सिंचाई अनुस्मारक" : "Irrigation Reminder"}
                </span>
              </Button>
              
              <Button
                variant="outline"
                className="h-auto p-4 flex flex-col items-center space-y-2"
                data-testid="spray-timing"
              >
                <Wind className="w-6 h-6 text-chart-4" />
                <span className="text-sm text-center">
                  {language === "hi" ? "छिड़काव समय" : "Spray Timing"}
                </span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Weather Tips */}
        <Card className="shadow-sm mb-8">
          <CardHeader>
            <CardTitle>
              {language === "hi" ? "मौसम टिप्स" : "Weather Tips"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <p>
                {language === "hi"
                  ? "• मौसम पूर्वानुमान के अनुसार खेती की योजना बनाएं"
                  : "• Plan farming activities according to weather forecasts"
                }
              </p>
              <p>
                {language === "hi"
                  ? "• बारिश से पहले फसलों को सुरक्षित करें"
                  : "• Protect crops before rainfall"
                }
              </p>
              <p>
                {language === "hi"
                  ? "• तेज़ हवा के दिन छिड़काव न करें"
                  : "• Avoid spraying on windy days"
                }
              </p>
              <p>
                {language === "hi"
                  ? "• मौसम अलर्ट को नियमित रूप से चेक करें"
                  : "• Check weather alerts regularly"
                }
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
