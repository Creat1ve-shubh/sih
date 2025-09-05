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

export interface MarketTrend {
  crop: string;
  prices: { date: string; price: number }[];
  trend: 'up' | 'down' | 'stable';
  prediction: string;
}

export async function getCurrentMarketPrices(location: string = "Delhi"): Promise<MarketPrice[]> {
  try {
    // In a real implementation, this would fetch from agricultural market APIs
    // like AGMARKNET API or state government agricultural APIs
    
    // For now, providing realistic sample data that would come from these APIs
    const baseUrl = "https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070";
    const apiKey = process.env.DATA_GOV_API_KEY || "default_key";
    
    // Fallback market data - in production this would be fetched from real APIs
    const marketData: MarketPrice[] = [
      {
        crop: "Wheat",
        price: 2150,
        unit: "per quintal",
        change: 50,
        changePercent: "+2.5%",
        location,
        market: "Local Mandi",
        lastUpdated: new Date()
      },
      {
        crop: "Rice",
        price: 2890,
        unit: "per quintal", 
        change: -35,
        changePercent: "-1.2%",
        location,
        market: "Local Mandi",
        lastUpdated: new Date()
      },
      {
        crop: "Onion",
        price: 850,
        unit: "per quintal",
        change: 45,
        changePercent: "+5.8%",
        location,
        market: "Local Mandi",
        lastUpdated: new Date()
      },
      {
        crop: "Tomato",
        price: 1200,
        unit: "per quintal",
        change: -80,
        changePercent: "-6.2%",
        location,
        market: "Local Mandi", 
        lastUpdated: new Date()
      },
      {
        crop: "Potato",
        price: 680,
        unit: "per quintal",
        change: 15,
        changePercent: "+2.3%",
        location,
        market: "Local Mandi",
        lastUpdated: new Date()
      }
    ];
    
    return marketData;
  } catch (error) {
    console.error("Market prices API error:", error);
    return [];
  }
}

export async function getMarketTrends(crop: string, location: string = "Delhi"): Promise<MarketTrend | null> {
  try {
    // Generate sample trend data - in production this would come from historical market APIs
    const dates = [];
    const prices = [];
    const basePrice = 2000;
    
    for (let i = 30; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      dates.push(date.toISOString().split('T')[0]);
      
      // Generate realistic price fluctuations
      const variation = (Math.random() - 0.5) * 200;
      const trendFactor = Math.sin(i / 10) * 100;
      prices.push(Math.round(basePrice + variation + trendFactor));
    }
    
    const priceData = dates.map((date, index) => ({
      date,
      price: prices[index]
    }));
    
    // Determine trend
    const recentPrices = prices.slice(-7);
    const olderPrices = prices.slice(-14, -7);
    const recentAvg = recentPrices.reduce((a, b) => a + b) / recentPrices.length;
    const olderAvg = olderPrices.reduce((a, b) => a + b) / olderPrices.length;
    
    let trend: 'up' | 'down' | 'stable' = 'stable';
    let prediction = "Prices expected to remain stable";
    
    if (recentAvg > olderAvg * 1.05) {
      trend = 'up';
      prediction = "Upward trend detected. Good time to sell.";
    } else if (recentAvg < olderAvg * 0.95) {
      trend = 'down';
      prediction = "Downward trend. Consider holding if possible.";
    }
    
    return {
      crop,
      prices: priceData,
      trend,
      prediction
    };
  } catch (error) {
    console.error("Market trends error:", error);
    return null;
  }
}

export async function getRecommendedSellingTime(crop: string, location: string = "Delhi"): Promise<{
  recommendation: string;
  reasoning: string;
  bestDays: string[];
}> {
  try {
    const trend = await getMarketTrends(crop, location);
    
    if (!trend) {
      return {
        recommendation: "Monitor market closely",
        reasoning: "Unable to fetch market data",
        bestDays: []
      };
    }
    
    let recommendation = "Hold and monitor";
    let reasoning = "Current market conditions are stable";
    const bestDays: string[] = [];
    
    if (trend.trend === 'up') {
      recommendation = "Consider selling soon";
      reasoning = "Prices are trending upward, but may peak soon";
      // Add next few days as good selling days
      for (let i = 1; i <= 3; i++) {
        const date = new Date();
        date.setDate(date.getDate() + i);
        bestDays.push(date.toLocaleDateString());
      }
    } else if (trend.trend === 'down') {
      recommendation = "Wait if possible";
      reasoning = "Prices are declining, better rates may come later";
    }
    
    return {
      recommendation,
      reasoning,
      bestDays
    };
  } catch (error) {
    console.error("Selling recommendation error:", error);
    return {
      recommendation: "Monitor market closely",
      reasoning: "Unable to generate recommendation",
      bestDays: []
    };
  }
}
