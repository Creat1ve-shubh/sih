export interface SoilHealthData {
  location: string;
  pH: number;
  nitrogen: number; // kg/hectare
  phosphorus: number; // kg/hectare
  potassium: number; // kg/hectare
  organicMatter: number; // percentage
  moisture: number; // percentage
  soilType: 'clay' | 'sandy' | 'loamy' | 'silty' | 'peaty';
  lastTested: Date;
}

export interface FertilizerRecommendation {
  cropType: string;
  npkRatio: string;
  quantity: number; // kg per hectare
  type: 'organic' | 'synthetic' | 'mixed';
  applicationMethod: string;
  timing: string;
  estimatedCost: number; // per hectare
  reason: string;
}

export interface SoilTestResult {
  id: string;
  location: string;
  testDate: Date;
  soilHealth: SoilHealthData;
  recommendations: FertilizerRecommendation[];
  overallRating: 'poor' | 'fair' | 'good' | 'excellent';
}

// Mock soil health data based on Indian soil conditions
const SOIL_HEALTH_DATA: Record<string, SoilHealthData> = {
  "Delhi": {
    location: "Delhi",
    pH: 7.2,
    nitrogen: 245,
    phosphorus: 18,
    potassium: 180,
    organicMatter: 1.8,
    moisture: 15,
    soilType: 'loamy',
    lastTested: new Date('2025-08-15')
  },
  "Mumbai": {
    location: "Mumbai",
    pH: 6.5,
    nitrogen: 180,
    phosphorus: 12,
    potassium: 220,
    organicMatter: 2.1,
    moisture: 22,
    soilType: 'clay',
    lastTested: new Date('2025-07-20')
  },
  "Bangalore": {
    location: "Bangalore",
    pH: 6.8,
    nitrogen: 320,
    phosphorus: 22,
    potassium: 195,
    organicMatter: 3.2,
    moisture: 18,
    soilType: 'silty',
    lastTested: new Date('2025-08-01')
  },
  "Punjab": {
    location: "Punjab",
    pH: 7.8,
    nitrogen: 420,
    phosphorus: 35,
    potassium: 280,
    organicMatter: 2.8,
    moisture: 20,
    soilType: 'loamy',
    lastTested: new Date('2025-08-10')
  }
};

export async function getSoilHealthData(location: string = "Delhi"): Promise<SoilHealthData> {
  try {
    // In production, this would connect to ICAR/Soil Health Card APIs
    // For now, return mock data based on location
    const normalizedLocation = Object.keys(SOIL_HEALTH_DATA).find(loc => 
      loc.toLowerCase().includes(location.toLowerCase())
    ) || "Delhi";
    
    return SOIL_HEALTH_DATA[normalizedLocation];
  } catch (error) {
    console.error("Soil health data error:", error);
    return SOIL_HEALTH_DATA["Delhi"]; // fallback
  }
}

export async function getFertilizerRecommendations(
  soilData: SoilHealthData, 
  cropType: string = "wheat"
): Promise<FertilizerRecommendation[]> {
  const recommendations: FertilizerRecommendation[] = [];
  
  // Analyze soil conditions and generate recommendations
  const pHLow = soilData.pH < 6.0;
  const pHHigh = soilData.pH > 8.0;
  const lowNitrogen = soilData.nitrogen < 200;
  const lowPhosphorus = soilData.phosphorus < 15;
  const lowPotassium = soilData.potassium < 150;
  const lowOrganic = soilData.organicMatter < 2.0;
  
  // Base NPK recommendation
  if (cropType.toLowerCase().includes('wheat')) {
    recommendations.push({
      cropType: "Wheat",
      npkRatio: "120:60:40",
      quantity: 220,
      type: lowOrganic ? 'mixed' : 'synthetic',
      applicationMethod: "Apply 50% N at sowing, 25% at first irrigation, 25% at second irrigation",
      timing: "Pre-sowing and split applications",
      estimatedCost: 3500,
      reason: "Optimal NPK ratio for wheat in your soil conditions"
    });
  } else if (cropType.toLowerCase().includes('rice')) {
    recommendations.push({
      cropType: "Rice",
      npkRatio: "120:60:40",
      quantity: 240,
      type: 'mixed',
      applicationMethod: "Apply N in 3 splits: 50% basal, 25% at tillering, 25% at panicle initiation",
      timing: "Basal and split applications",
      estimatedCost: 3800,
      reason: "Rice requires higher nitrogen for good yield"
    });
  } else {
    recommendations.push({
      cropType: cropType,
      npkRatio: "100:50:50",
      quantity: 200,
      type: 'synthetic',
      applicationMethod: "Apply as basal dose before sowing",
      timing: "Pre-sowing",
      estimatedCost: 3200,
      reason: "General purpose fertilizer for your crop"
    });
  }
  
  // pH correction recommendations
  if (pHLow) {
    recommendations.push({
      cropType: "Soil Amendment",
      npkRatio: "0:0:0",
      quantity: 500,
      type: 'organic',
      applicationMethod: "Apply agricultural lime and mix well with soil",
      timing: "15 days before sowing",
      estimatedCost: 1200,
      reason: "Your soil is acidic (pH " + soilData.pH + "). Lime will raise pH to optimal range."
    });
  }
  
  if (pHHigh) {
    recommendations.push({
      cropType: "Soil Amendment",
      npkRatio: "0:0:0",
      quantity: 300,
      type: 'organic',
      applicationMethod: "Apply gypsum and organic matter",
      timing: "15 days before sowing",
      estimatedCost: 800,
      reason: "Your soil is alkaline (pH " + soilData.pH + "). Gypsum will lower pH."
    });
  }
  
  // Organic matter enhancement
  if (lowOrganic) {
    recommendations.push({
      cropType: "Soil Health",
      npkRatio: "Variable",
      quantity: 2000,
      type: 'organic',
      applicationMethod: "Apply well-decomposed farmyard manure or compost",
      timing: "2-3 weeks before sowing",
      estimatedCost: 1500,
      reason: "Low organic matter (" + soilData.organicMatter + "%). Organic matter improves soil structure and fertility."
    });
  }
  
  // Micronutrient recommendations
  if (soilData.soilType === 'sandy') {
    recommendations.push({
      cropType: "Micronutrients",
      npkRatio: "Zinc + Boron",
      quantity: 25,
      type: 'synthetic',
      applicationMethod: "Soil application or foliar spray",
      timing: "At sowing and 30 days after sowing",
      estimatedCost: 600,
      reason: "Sandy soils often lack micronutrients. Zinc and Boron are essential for plant health."
    });
  }
  
  return recommendations;
}

export async function getSoilTestResult(location: string, cropType: string): Promise<SoilTestResult> {
  const soilHealth = await getSoilHealthData(location);
  const recommendations = await getFertilizerRecommendations(soilHealth, cropType);
  
  // Calculate overall rating based on soil parameters
  let score = 0;
  if (soilHealth.pH >= 6.0 && soilHealth.pH <= 7.5) score += 25;
  if (soilHealth.nitrogen >= 250) score += 25;
  if (soilHealth.phosphorus >= 20) score += 20;
  if (soilHealth.potassium >= 200) score += 15;
  if (soilHealth.organicMatter >= 2.5) score += 15;
  
  let overallRating: 'poor' | 'fair' | 'good' | 'excellent';
  if (score >= 80) overallRating = 'excellent';
  else if (score >= 60) overallRating = 'good';
  else if (score >= 40) overallRating = 'fair';
  else overallRating = 'poor';
  
  return {
    id: `soil-${Date.now()}`,
    location: soilHealth.location,
    testDate: new Date(),
    soilHealth,
    recommendations,
    overallRating
  };
}