import { apiRequest } from "./queryClient";

export interface ChatMessage {
  id: string;
  sessionId: string;
  content: string;
  role: 'user' | 'assistant';
  language: string;
  timestamp: Date;
}

export interface WeatherData {
  temperature: number;
  description: string;
  humidity: number;
  windSpeed: number;
  rainfall: number;
  location: string;
}

export interface MarketPrice {
  crop: string;
  price: number;
  unit: string;
  change: number;
  changePercent: string;
  location: string;
  market: string;
  lastUpdated: Date;
}

export interface DiseaseAnalysisResult {
  disease: string;
  confidence: number;
  symptoms: string[];
  treatment: string[];
  prevention: string[];
  severity: 'low' | 'medium' | 'high';
}

// Chat API
export async function sendChatMessage(sessionId: string, content: string, language: string = "en") {
  const response = await apiRequest("POST", "/api/chat", {
    sessionId,
    content,
    language
  });
  return response.json();
}

export async function getChatHistory(sessionId: string): Promise<ChatMessage[]> {
  const response = await apiRequest("GET", `/api/chat/${sessionId}`);
  return response.json();
}

// Voice API
export async function transcribeAudio(audioBlob: Blob): Promise<{ text: string }> {
  const formData = new FormData();
  formData.append("audio", audioBlob, "audio.wav");
  
  const response = await fetch("/api/transcribe", {
    method: "POST",
    body: formData,
  });
  
  if (!response.ok) {
    throw new Error("Failed to transcribe audio");
  }
  
  return response.json();
}

// Disease Analysis API
export async function analyzeDiseaseImage(sessionId: string, imageFile: File): Promise<{
  analysis: any;
  result: DiseaseAnalysisResult;
}> {
  const formData = new FormData();
  formData.append("image", imageFile);
  formData.append("sessionId", sessionId);
  
  const response = await fetch("/api/analyze-disease", {
    method: "POST",
    body: formData,
  });
  
  if (!response.ok) {
    throw new Error("Failed to analyze image");
  }
  
  return response.json();
}

// Weather API
export async function getCurrentWeather(location: string = "Delhi"): Promise<WeatherData> {
  const response = await apiRequest("GET", `/api/weather?location=${encodeURIComponent(location)}`);
  return response.json();
}

export async function getWeatherForecast(location: string = "Delhi") {
  const response = await apiRequest("GET", `/api/weather/forecast?location=${encodeURIComponent(location)}`);
  return response.json();
}

export async function getWeatherAlerts(location: string = "Delhi") {
  const response = await apiRequest("GET", `/api/weather/alerts?location=${encodeURIComponent(location)}`);
  return response.json();
}

export async function dismissWeatherAlert(alertId: string) {
  const response = await apiRequest("POST", `/api/weather/alerts/${alertId}/dismiss`);
  return response.json();
}

// Market API
export async function getMarketPrices(location: string = "Delhi"): Promise<MarketPrice[]> {
  const response = await apiRequest("GET", `/api/market/prices?location=${encodeURIComponent(location)}`);
  return response.json();
}

export async function getMarketTrends(crop: string, location: string = "Delhi") {
  const response = await apiRequest("GET", `/api/market/trends/${encodeURIComponent(crop)}?location=${encodeURIComponent(location)}`);
  return response.json();
}

export async function getSellingRecommendation(crop: string, location: string = "Delhi") {
  const response = await apiRequest("GET", `/api/market/selling-recommendation/${encodeURIComponent(crop)}?location=${encodeURIComponent(location)}`);
  return response.json();
}

// Crop Recommendations API
export async function getCropRecommendations(data: {
  soilType: string;
  season: string;
  location: string;
  farmSize: string;
}) {
  const response = await apiRequest("POST", "/api/crop/recommendations", data);
  return response.json();
}
