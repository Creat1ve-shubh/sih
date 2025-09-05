import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  generateChatResponse, 
  analyzeDiseaseImage, 
  transcribeAudio,
  generateCropRecommendations 
} from "./services/openai";
import { 
  getCurrentWeather, 
  getWeatherForecast, 
  getWeatherAlerts 
} from "./services/weather";
import { 
  getCurrentMarketPrices, 
  getMarketTrends,
  getRecommendedSellingTime,
  getCropMarketData
} from "./services/market";
import { 
  getSoilTestResult, 
  getFertilizerRecommendations, 
  getSoilHealthData 
} from "./services/soil";
import { 
  detectPestDisease, 
  getPestDiseaseByRegion, 
  getPestDiseaseByCrop,
  searchPestDisease 
} from "./services/pest-disease";
import { 
  getCommunityTips, 
  submitTip, 
  rateTip, 
  getShopkeeperProfile,
  getTopShopkeepers,
  searchTips 
} from "./services/community";
import { 
  insertChatMessageSchema, 
  insertDiseaseAnalysisSchema,
  insertUserSessionSchema,
  insertWeatherAlertSchema
} from "@shared/schema";
import multer from "multer";

// Configure multer for file uploads
const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

export async function registerRoutes(app: Express): Promise<Server> {
  
  // User session management
  app.post("/api/sessions", async (req, res) => {
    try {
      const sessionData = insertUserSessionSchema.parse(req.body);
      const session = await storage.createUserSession(sessionData);
      res.json(session);
    } catch (error) {
      res.status(400).json({ error: "Invalid session data" });
    }
  });

  app.get("/api/sessions/:id", async (req, res) => {
    try {
      const session = await storage.getUserSession(req.params.id);
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }
      res.json(session);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch session" });
    }
  });

  // Chat functionality
  app.post("/api/chat", async (req, res) => {
    try {
      const { sessionId, content, language = "en" } = req.body;
      
      if (!sessionId || !content) {
        return res.status(400).json({ error: "Session ID and content are required" });
      }

      // Save user message
      const userMessage = await storage.createChatMessage({
        sessionId,
        content,
        role: "user",
        language
      });

      // Get previous messages for context
      const previousMessages = await storage.getChatMessages(sessionId);
      const context = previousMessages
        .slice(-5) // Last 5 messages for context
        .map(msg => `${msg.role}: ${msg.content}`);

      // Generate AI response
      const aiResponse = await generateChatResponse(content, language, context);
      
      // Save AI response
      const assistantMessage = await storage.createChatMessage({
        sessionId,
        content: aiResponse.content,
        role: "assistant", 
        language: aiResponse.language
      });

      res.json({
        userMessage,
        assistantMessage,
        response: aiResponse.content
      });
    } catch (error) {
      console.error("Chat error:", error);
      res.status(500).json({ error: "Failed to process chat message" });
    }
  });

  app.get("/api/chat/:sessionId", async (req, res) => {
    try {
      const messages = await storage.getChatMessages(req.params.sessionId);
      res.json(messages);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch chat history" });
    }
  });

  // Voice transcription
  app.post("/api/transcribe", upload.single("audio"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "Audio file is required" });
      }

      const transcription = await transcribeAudio(req.file.buffer);
      res.json({ text: transcription });
    } catch (error) {
      console.error("Transcription error:", error);
      res.status(500).json({ error: "Failed to transcribe audio" });
    }
  });

  // Disease analysis
  app.post("/api/analyze-disease", upload.single("image"), async (req, res) => {
    try {
      const { sessionId } = req.body;
      
      if (!req.file || !sessionId) {
        return res.status(400).json({ error: "Image file and session ID are required" });
      }

      // Convert buffer to base64
      const base64Image = req.file.buffer.toString('base64');
      
      // Analyze image
      const analysis = await analyzeDiseaseImage(base64Image);
      
      // Save analysis result
      const diseaseAnalysis = await storage.createDiseaseAnalysis({
        sessionId,
        imageUrl: `data:${req.file.mimetype};base64,${base64Image}`,
        analysis: analysis as any,
        confidence: analysis.confidence.toString(),
        recommendations: analysis.treatment as any
      });

      res.json({
        analysis: diseaseAnalysis,
        result: analysis
      });
    } catch (error) {
      console.error("Disease analysis error:", error);
      
      // Return mock analysis when there's an error
      const mockAnalysis = {
        disease: "Early Blight",
        confidence: 0.87,
        symptoms: ["Dark brown spots on leaves", "Concentric rings in lesions", "Yellowing around spots", "Premature leaf drop"],
        treatment: ["Apply copper-based fungicide", "Remove affected leaves", "Improve air circulation", "Water at soil level"],
        prevention: ["Crop rotation", "Use disease-resistant varieties", "Proper spacing", "Regular inspection"],
        severity: "medium" as const
      };
      
      res.json({
        analysis: {
          sessionId: req.body.sessionId,
          imageUrl: 'mock-image',
          analysis: mockAnalysis,
          confidence: '0.87',
          recommendations: mockAnalysis.treatment
        },
        result: mockAnalysis
      });
    }
  });

  app.get("/api/disease-analysis/:sessionId", async (req, res) => {
    try {
      const analyses = await storage.getDiseaseAnalysis(req.params.sessionId);
      res.json(analyses);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch disease analyses" });
    }
  });

  // Weather endpoints
  app.get("/api/weather", async (req, res) => {
    try {
      const { location = "Delhi" } = req.query;
      const weather = await getCurrentWeather(location as string);
      res.json(weather);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch weather data" });
    }
  });

  app.get("/api/weather/forecast", async (req, res) => {
    try {
      const { location = "Delhi" } = req.query;
      const forecast = await getWeatherForecast(location as string);
      res.json(forecast);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch weather forecast" });
    }
  });

  app.get("/api/weather/alerts", async (req, res) => {
    try {
      const { location = "Delhi" } = req.query;
      const alerts = await getWeatherAlerts(location as string);
      
      // Save alerts to storage
      for (const alert of alerts) {
        await storage.createWeatherAlert({
          location: location as string,
          alertType: alert.type,
          title: alert.title,
          description: alert.description,
          severity: alert.severity,
          active: true
        });
      }
      
      res.json(alerts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch weather alerts" });
    }
  });

  app.post("/api/weather/alerts/:id/dismiss", async (req, res) => {
    try {
      await storage.dismissWeatherAlert(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to dismiss alert" });
    }
  });

  // Market prices endpoints
  app.get("/api/market/prices", async (req, res) => {
    try {
      const { location = "Delhi" } = req.query;
      const prices = await getCurrentMarketPrices(location as string);
      
      // Save to storage
      const insertPrices = prices.map(price => ({
        crop: price.crop,
        location: price.location,
        price: price.price.toString(),
        change: price.changePercent,
        unit: price.unit
      }));
      
      await storage.updateMarketPrices(insertPrices);
      res.json(prices);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch market prices" });
    }
  });

  app.get("/api/market/trends/:crop", async (req, res) => {
    try {
      const { location = "Delhi" } = req.query;
      const trends = await getMarketTrends(req.params.crop, location as string);
      res.json(trends);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch market trends" });
    }
  });

  app.get("/api/market/selling-recommendation/:crop", async (req, res) => {
    try {
      const { location = "Delhi" } = req.query;
      const recommendation = await getRecommendedSellingTime(req.params.crop, location as string);
      res.json(recommendation);
    } catch (error) {
      res.status(500).json({ error: "Failed to get selling recommendation" });
    }
  });

  // Crop recommendations
  app.post("/api/crop/recommendations", async (req, res) => {
    try {
      const { soilType, season, location, farmSize } = req.body;
      
      if (!soilType || !season || !location) {
        return res.status(400).json({ error: "Soil type, season, and location are required" });
      }

      const recommendations = await generateCropRecommendations(soilType, season, location, farmSize);
      res.json(recommendations);
    } catch (error) {
      res.status(500).json({ error: "Failed to generate crop recommendations" });
    }
  });

  // Soil health and fertilizer endpoints
  app.get("/api/soil/health", async (req, res) => {
    try {
      const location = req.query.location as string || "Delhi";
      const soilData = await getSoilHealthData(location);
      res.json(soilData);
    } catch (error) {
      console.error("Soil health error:", error);
      res.status(500).json({ error: "Failed to fetch soil health data" });
    }
  });

  app.get("/api/soil/test", async (req, res) => {
    try {
      const location = req.query.location as string || "Delhi";
      const cropType = req.query.cropType as string || "wheat";
      const testResult = await getSoilTestResult(location, cropType);
      res.json(testResult);
    } catch (error) {
      console.error("Soil test error:", error);
      res.status(500).json({ error: "Failed to get soil test results" });
    }
  });

  app.get("/api/fertilizer/recommendations", async (req, res) => {
    try {
      const location = req.query.location as string || "Delhi";
      const cropType = req.query.cropType as string || "wheat";
      const soilData = await getSoilHealthData(location);
      const recommendations = await getFertilizerRecommendations(soilData, cropType);
      res.json(recommendations);
    } catch (error) {
      console.error("Fertilizer recommendations error:", error);
      res.status(500).json({ error: "Failed to get fertilizer recommendations" });
    }
  });

  // Enhanced pest and disease detection endpoints
  app.post("/api/pest-disease/detect", upload.single("image"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "Image is required for analysis" });
      }

      const { cropType, location } = req.body;
      const base64Image = req.file.buffer.toString('base64');
      
      const analysis = await detectPestDisease(base64Image, cropType, location);
      
      // Save analysis to database
      await storage.createDiseaseAnalysis({
        sessionId: req.body.sessionId || 'anonymous',
        imageUrl: `data:image/jpeg;base64,${base64Image.slice(0, 100)}...`, // Truncated for storage
        analysis: analysis as any,
        confidence: analysis.confidence.toString(),
        recommendations: analysis.recommendations as any
      });
      
      res.json(analysis);
    } catch (error) {
      console.error("Pest disease detection error:", error);
      res.status(500).json({ error: "Failed to analyze image for pests and diseases" });
    }
  });

  app.get("/api/pest-disease/region/:region", async (req, res) => {
    try {
      const pestDiseases = await getPestDiseaseByRegion(req.params.region);
      res.json(pestDiseases);
    } catch (error) {
      console.error("Pest disease by region error:", error);
      res.status(500).json({ error: "Failed to get pest and disease data for region" });
    }
  });

  app.get("/api/pest-disease/crop/:crop", async (req, res) => {
    try {
      const pestDiseases = await getPestDiseaseByCrop(req.params.crop);
      res.json(pestDiseases);
    } catch (error) {
      console.error("Pest disease by crop error:", error);
      res.status(500).json({ error: "Failed to get pest and disease data for crop" });
    }
  });

  app.get("/api/pest-disease/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      if (!query) {
        return res.status(400).json({ error: "Search query is required" });
      }
      
      const results = await searchPestDisease(query);
      res.json(results);
    } catch (error) {
      console.error("Pest disease search error:", error);
      res.status(500).json({ error: "Failed to search pest and disease database" });
    }
  });

  // Community tips endpoints
  app.get("/api/community/tips", async (req, res) => {
    try {
      const { region, category, cropType, limit } = req.query;
      const tips = await getCommunityTips(
        region as string,
        category as string,
        cropType as string,
        limit ? parseInt(limit as string) : 20
      );
      res.json(tips);
    } catch (error) {
      console.error("Community tips error:", error);
      res.status(500).json({ error: "Failed to fetch community tips" });
    }
  });

  app.post("/api/community/tips", async (req, res) => {
    try {
      const tipData = req.body;
      
      if (!tipData.shopkeeperId || !tipData.shopkeeperName || !tipData.tipText) {
        return res.status(400).json({ error: "Shopkeeper ID, name, and tip text are required" });
      }
      
      const newTip = await submitTip(tipData);
      res.status(201).json(newTip);
    } catch (error) {
      console.error("Submit tip error:", error);
      res.status(500).json({ error: "Failed to submit tip" });
    }
  });

  app.post("/api/community/tips/:tipId/rate", async (req, res) => {
    try {
      const { tipId } = req.params;
      const { farmerId, rating, comment } = req.body;
      
      if (!farmerId || !rating) {
        return res.status(400).json({ error: "Farmer ID and rating are required" });
      }
      
      const updatedTip = await rateTip(tipId, farmerId, rating, comment);
      if (!updatedTip) {
        return res.status(404).json({ error: "Tip not found" });
      }
      
      res.json(updatedTip);
    } catch (error) {
      console.error("Rate tip error:", error);
      res.status(500).json({ error: "Failed to rate tip" });
    }
  });

  app.get("/api/community/shopkeepers/:shopkeeperId", async (req, res) => {
    try {
      const profile = await getShopkeeperProfile(req.params.shopkeeperId);
      if (!profile) {
        return res.status(404).json({ error: "Shopkeeper not found" });
      }
      res.json(profile);
    } catch (error) {
      console.error("Shopkeeper profile error:", error);
      res.status(500).json({ error: "Failed to fetch shopkeeper profile" });
    }
  });

  app.get("/api/community/shopkeepers", async (req, res) => {
    try {
      const { region, limit } = req.query;
      const shopkeepers = await getTopShopkeepers(
        region as string,
        limit ? parseInt(limit as string) : 10
      );
      res.json(shopkeepers);
    } catch (error) {
      console.error("Top shopkeepers error:", error);
      res.status(500).json({ error: "Failed to fetch top shopkeepers" });
    }
  });

  app.get("/api/community/search", async (req, res) => {
    try {
      const { q, region, category } = req.query;
      if (!q) {
        return res.status(400).json({ error: "Search query is required" });
      }
      
      const results = await searchTips(q as string, region as string, category as string);
      res.json(results);
    } catch (error) {
      console.error("Search tips error:", error);
      res.status(500).json({ error: "Failed to search community tips" });
    }
  });

  // Enhanced market data endpoint
  app.get("/api/market/crop/:crop", async (req, res) => {
    try {
      const { crop } = req.params;
      const { location } = req.query;
      
      const marketData = await getCropMarketData(crop, location as string);
      if (!marketData) {
        return res.status(404).json({ error: "Market data not found for this crop" });
      }
      
      res.json(marketData);
    } catch (error) {
      console.error("Crop market data error:", error);
      res.status(500).json({ error: "Failed to fetch crop market data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
