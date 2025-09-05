export interface WeatherData {
  temperature: number;
  description: string;
  humidity: number;
  windSpeed: number;
  rainfall: number;
  location: string;
}

export interface WeatherForecast {
  date: string;
  temperature: { min: number; max: number };
  description: string;
  rainfall: number;
}

export interface WeatherAlert {
  type: string;
  severity: 'low' | 'medium' | 'high';
  title: string;
  description: string;
  validUntil: Date;
}

export async function getCurrentWeather(location: string = "Delhi"): Promise<WeatherData> {
  try {
    // Using OpenWeatherMap API
    const apiKey = process.env.WEATHER_API_KEY || process.env.OPENWEATHER_API_KEY || "default_key";
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(location)}&appid=${apiKey}&units=metric`
    );
    
    if (!response.ok) {
      throw new Error(`Weather API error: ${response.status}`);
    }
    
    const data = await response.json();
    
    return {
      temperature: Math.round(data.main.temp),
      description: data.weather[0].description,
      humidity: data.main.humidity,
      windSpeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
      rainfall: data.rain?.['1h'] || 0,
      location: data.name
    };
  } catch (error) {
    console.error("Weather API error:", error);
    // Fallback weather data for development
    return {
      temperature: 28,
      description: "Partly Cloudy",
      humidity: 65,
      windSpeed: 12,
      rainfall: 0,
      location: location
    };
  }
}

export async function getWeatherForecast(location: string = "Delhi"): Promise<WeatherForecast[]> {
  try {
    const apiKey = process.env.WEATHER_API_KEY || process.env.OPENWEATHER_API_KEY || "default_key";
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(location)}&appid=${apiKey}&units=metric`
    );
    
    if (!response.ok) {
      throw new Error(`Weather forecast API error: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Group by day and get daily forecasts
    const dailyForecasts: WeatherForecast[] = [];
    const processedDates = new Set<string>();
    
    for (const item of data.list.slice(0, 35)) { // 5 days * 7 intervals
      const date = new Date(item.dt * 1000).toISOString().split('T')[0];
      
      if (!processedDates.has(date)) {
        processedDates.add(date);
        dailyForecasts.push({
          date,
          temperature: {
            min: Math.round(item.main.temp_min),
            max: Math.round(item.main.temp_max)
          },
          description: item.weather[0].description,
          rainfall: item.rain?.['3h'] || 0
        });
      }
    }
    
    return dailyForecasts.slice(0, 7); // Return 7 days
  } catch (error) {
    console.error("Weather forecast API error:", error);
    // Fallback forecast data
    return [
      {
        date: new Date().toISOString().split('T')[0],
        temperature: { min: 22, max: 32 },
        description: "Partly cloudy",
        rainfall: 0.2
      }
    ];
  }
}

export async function getWeatherAlerts(location: string = "Delhi"): Promise<WeatherAlert[]> {
  try {
    const weather = await getCurrentWeather(location);
    const forecast = await getWeatherForecast(location);
    
    const alerts: WeatherAlert[] = [];
    
    // Check for heavy rain alert
    const heavyRainForecast = forecast.find(f => f.rainfall > 10);
    if (heavyRainForecast) {
      alerts.push({
        type: "heavy_rain",
        severity: "high",
        title: "Heavy Rain Expected",
        description: "Cover your crops. Heavy rain expected in the next 24 hours.",
        validUntil: new Date(Date.now() + 24 * 60 * 60 * 1000)
      });
    }
    
    // Check for extreme temperature
    if (weather.temperature > 40) {
      alerts.push({
        type: "heat_wave",
        severity: "high",
        title: "Heat Wave Warning",
        description: "Extreme heat detected. Ensure adequate water supply for crops.",
        validUntil: new Date(Date.now() + 12 * 60 * 60 * 1000)
      });
    }
    
    // Check for low humidity
    if (weather.humidity < 30) {
      alerts.push({
        type: "low_humidity",
        severity: "medium",
        title: "Low Humidity Alert",
        description: "Low humidity may stress crops. Consider irrigation.",
        validUntil: new Date(Date.now() + 8 * 60 * 60 * 1000)
      });
    }
    
    return alerts;
  } catch (error) {
    console.error("Weather alerts error:", error);
    return [];
  }
}
