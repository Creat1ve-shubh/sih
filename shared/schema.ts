import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, jsonb, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const chatMessages = pgTable("chat_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionId: varchar("session_id").notNull(),
  content: text("content").notNull(),
  role: varchar("role").notNull(), // 'user' | 'assistant'
  language: varchar("language").default("en"),
  audioUrl: text("audio_url"),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const diseaseAnalysis = pgTable("disease_analysis", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionId: varchar("session_id").notNull(),
  imageUrl: text("image_url").notNull(),
  analysis: jsonb("analysis").notNull(),
  confidence: text("confidence"),
  recommendations: jsonb("recommendations"),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const weatherAlerts = pgTable("weather_alerts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  location: text("location").notNull(),
  alertType: varchar("alert_type").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  severity: varchar("severity").notNull(),
  active: boolean("active").default(true),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const marketPrices = pgTable("market_prices", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  crop: text("crop").notNull(),
  location: text("location").notNull(),
  price: text("price").notNull(),
  change: text("change"),
  unit: text("unit").default("per quintal"),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const userSessions = pgTable("user_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  language: varchar("language").default("en"),
  location: text("location"),
  preferences: jsonb("preferences"),
  createdAt: timestamp("created_at").defaultNow(),
  lastActive: timestamp("last_active").defaultNow(),
});

export const soilHealthData = pgTable("soil_health_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  location: text("location").notNull(),
  pH: text("ph").notNull(),
  nitrogen: text("nitrogen").notNull(),
  phosphorus: text("phosphorus").notNull(),
  potassium: text("potassium").notNull(),
  organicMatter: text("organic_matter").notNull(),
  moisture: text("moisture").notNull(),
  soilType: varchar("soil_type").notNull(),
  lastTested: timestamp("last_tested").defaultNow(),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const fertilizerRecommendations = pgTable("fertilizer_recommendations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  location: text("location").notNull(),
  cropType: text("crop_type").notNull(),
  npkRatio: text("npk_ratio").notNull(),
  quantity: text("quantity").notNull(),
  type: varchar("type").notNull(),
  applicationMethod: text("application_method").notNull(),
  timing: text("timing").notNull(),
  estimatedCost: text("estimated_cost").notNull(),
  reason: text("reason").notNull(),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const communityTips = pgTable("community_tips", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  shopkeeperId: varchar("shopkeeper_id").notNull(),
  shopkeeperName: text("shopkeeper_name").notNull(),
  tipText: text("tip_text").notNull(),
  category: varchar("category").notNull(),
  region: text("region").notNull(),
  upvotes: text("upvotes").default("0"),
  creditsEarned: text("credits_earned").default("0"),
  verified: boolean("verified").default(false),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const insertChatMessageSchema = createInsertSchema(chatMessages).omit({
  id: true,
  timestamp: true,
});

export const insertDiseaseAnalysisSchema = createInsertSchema(diseaseAnalysis).omit({
  id: true,
  timestamp: true,
});

export const insertWeatherAlertSchema = createInsertSchema(weatherAlerts).omit({
  id: true,
  timestamp: true,
});

export const insertMarketPriceSchema = createInsertSchema(marketPrices).omit({
  id: true,
  timestamp: true,
});

export const insertUserSessionSchema = createInsertSchema(userSessions).omit({
  id: true,
  createdAt: true,
  lastActive: true,
});

export const insertSoilHealthDataSchema = createInsertSchema(soilHealthData).omit({
  id: true,
  timestamp: true,
});

export const insertFertilizerRecommendationSchema = createInsertSchema(fertilizerRecommendations).omit({
  id: true,
  timestamp: true,
});

export const insertCommunityTipSchema = createInsertSchema(communityTips).omit({
  id: true,
  timestamp: true,
});

export type ChatMessage = typeof chatMessages.$inferSelect;
export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;
export type DiseaseAnalysis = typeof diseaseAnalysis.$inferSelect;
export type InsertDiseaseAnalysis = z.infer<typeof insertDiseaseAnalysisSchema>;
export type WeatherAlert = typeof weatherAlerts.$inferSelect;
export type InsertWeatherAlert = z.infer<typeof insertWeatherAlertSchema>;
export type MarketPrice = typeof marketPrices.$inferSelect;
export type InsertMarketPrice = z.infer<typeof insertMarketPriceSchema>;
export type UserSession = typeof userSessions.$inferSelect;
export type InsertUserSession = z.infer<typeof insertUserSessionSchema>;
export type SoilHealthData = typeof soilHealthData.$inferSelect;
export type InsertSoilHealthData = z.infer<typeof insertSoilHealthDataSchema>;
export type FertilizerRecommendation = typeof fertilizerRecommendations.$inferSelect;
export type InsertFertilizerRecommendation = z.infer<typeof insertFertilizerRecommendationSchema>;
export type CommunityTip = typeof communityTips.$inferSelect;
export type InsertCommunityTip = z.infer<typeof insertCommunityTipSchema>;
