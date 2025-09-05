import { 
  type ChatMessage, 
  type InsertChatMessage,
  type DiseaseAnalysis,
  type InsertDiseaseAnalysis,
  type WeatherAlert,
  type InsertWeatherAlert,
  type MarketPrice,
  type InsertMarketPrice,
  type UserSession,
  type InsertUserSession
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Chat messages
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  getChatMessages(sessionId: string): Promise<ChatMessage[]>;
  
  // Disease analysis
  createDiseaseAnalysis(analysis: InsertDiseaseAnalysis): Promise<DiseaseAnalysis>;
  getDiseaseAnalysis(sessionId: string): Promise<DiseaseAnalysis[]>;
  
  // Weather alerts
  createWeatherAlert(alert: InsertWeatherAlert): Promise<WeatherAlert>;
  getActiveWeatherAlerts(location?: string): Promise<WeatherAlert[]>;
  dismissWeatherAlert(id: string): Promise<void>;
  
  // Market prices
  updateMarketPrices(prices: InsertMarketPrice[]): Promise<MarketPrice[]>;
  getMarketPrices(location?: string): Promise<MarketPrice[]>;
  
  // User sessions
  createUserSession(session: InsertUserSession): Promise<UserSession>;
  getUserSession(id: string): Promise<UserSession | undefined>;
  updateUserSession(id: string, updates: Partial<UserSession>): Promise<UserSession | undefined>;
}

export class MemStorage implements IStorage {
  private chatMessages: Map<string, ChatMessage>;
  private diseaseAnalyses: Map<string, DiseaseAnalysis>;
  private weatherAlerts: Map<string, WeatherAlert>;
  private marketPrices: Map<string, MarketPrice>;
  private userSessions: Map<string, UserSession>;

  constructor() {
    this.chatMessages = new Map();
    this.diseaseAnalyses = new Map();
    this.weatherAlerts = new Map();
    this.marketPrices = new Map();
    this.userSessions = new Map();
  }

  async createChatMessage(insertMessage: InsertChatMessage): Promise<ChatMessage> {
    const id = randomUUID();
    const message: ChatMessage = {
      ...insertMessage,
      id,
      timestamp: new Date(),
    };
    this.chatMessages.set(id, message);
    return message;
  }

  async getChatMessages(sessionId: string): Promise<ChatMessage[]> {
    return Array.from(this.chatMessages.values())
      .filter(msg => msg.sessionId === sessionId)
      .sort((a, b) => a.timestamp!.getTime() - b.timestamp!.getTime());
  }

  async createDiseaseAnalysis(insertAnalysis: InsertDiseaseAnalysis): Promise<DiseaseAnalysis> {
    const id = randomUUID();
    const analysis: DiseaseAnalysis = {
      ...insertAnalysis,
      id,
      timestamp: new Date(),
    };
    this.diseaseAnalyses.set(id, analysis);
    return analysis;
  }

  async getDiseaseAnalysis(sessionId: string): Promise<DiseaseAnalysis[]> {
    return Array.from(this.diseaseAnalyses.values())
      .filter(analysis => analysis.sessionId === sessionId)
      .sort((a, b) => b.timestamp!.getTime() - a.timestamp!.getTime());
  }

  async createWeatherAlert(insertAlert: InsertWeatherAlert): Promise<WeatherAlert> {
    const id = randomUUID();
    const alert: WeatherAlert = {
      ...insertAlert,
      id,
      timestamp: new Date(),
    };
    this.weatherAlerts.set(id, alert);
    return alert;
  }

  async getActiveWeatherAlerts(location?: string): Promise<WeatherAlert[]> {
    return Array.from(this.weatherAlerts.values())
      .filter(alert => alert.active && (!location || alert.location === location))
      .sort((a, b) => b.timestamp!.getTime() - a.timestamp!.getTime());
  }

  async dismissWeatherAlert(id: string): Promise<void> {
    const alert = this.weatherAlerts.get(id);
    if (alert) {
      alert.active = false;
      this.weatherAlerts.set(id, alert);
    }
  }

  async updateMarketPrices(insertPrices: InsertMarketPrice[]): Promise<MarketPrice[]> {
    const updatedPrices: MarketPrice[] = [];
    
    for (const insertPrice of insertPrices) {
      const id = randomUUID();
      const price: MarketPrice = {
        ...insertPrice,
        id,
        timestamp: new Date(),
      };
      this.marketPrices.set(id, price);
      updatedPrices.push(price);
    }
    
    return updatedPrices;
  }

  async getMarketPrices(location?: string): Promise<MarketPrice[]> {
    return Array.from(this.marketPrices.values())
      .filter(price => !location || price.location === location)
      .sort((a, b) => b.timestamp!.getTime() - a.timestamp!.getTime());
  }

  async createUserSession(insertSession: InsertUserSession): Promise<UserSession> {
    const id = randomUUID();
    const session: UserSession = {
      ...insertSession,
      id,
      createdAt: new Date(),
      lastActive: new Date(),
    };
    this.userSessions.set(id, session);
    return session;
  }

  async getUserSession(id: string): Promise<UserSession | undefined> {
    return this.userSessions.get(id);
  }

  async updateUserSession(id: string, updates: Partial<UserSession>): Promise<UserSession | undefined> {
    const session = this.userSessions.get(id);
    if (session) {
      const updatedSession = { ...session, ...updates, lastActive: new Date() };
      this.userSessions.set(id, updatedSession);
      return updatedSession;
    }
    return undefined;
  }
}

export const storage = new MemStorage();
