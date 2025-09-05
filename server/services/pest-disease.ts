// Enhanced pest and disease detection service using PlantVillage dataset concepts
export interface PestDiseaseData {
  id: string;
  name: string;
  type: 'disease' | 'pest' | 'deficiency' | 'healthy';
  cropTypes: string[];
  symptoms: string[];
  causes: string[];
  treatment: TreatmentOption[];
  prevention: string[];
  severity: 'low' | 'medium' | 'high' | 'critical';
  seasonality: string[];
  regions: string[];
  images?: string[];
}

export interface TreatmentOption {
  method: 'organic' | 'chemical' | 'biological' | 'cultural';
  name: string;
  description: string;
  dosage?: string;
  frequency: string;
  cost: number;
  effectiveness: number; // 1-5 scale
  safetyPeriod?: string; // days before harvest
}

export interface PestDiseaseAnalysis {
  detected: PestDiseaseData[];
  confidence: number;
  recommendations: TreatmentRecommendation[];
  urgency: 'immediate' | 'urgent' | 'moderate' | 'monitor';
  estimatedLoss?: number; // percentage
}

export interface TreatmentRecommendation {
  pestDisease: string;
  preferredTreatment: TreatmentOption;
  alternativeTreatments: TreatmentOption[];
  applicationTiming: string;
  expectedOutcome: string;
  followUpActions: string[];
}

// Comprehensive database of common Indian crop pests and diseases
const PEST_DISEASE_DATABASE: PestDiseaseData[] = [
  // Wheat diseases
  {
    id: "wheat_rust_yellow",
    name: "Yellow Rust (Stripe Rust)",
    type: "disease",
    cropTypes: ["wheat", "barley"],
    symptoms: [
      "Yellow to orange colored stripes on leaves",
      "Pustules arranged in lines parallel to leaf veins",
      "Premature yellowing of leaves",
      "Reduced grain filling"
    ],
    causes: [
      "Puccinia striiformis fungus",
      "Cool temperatures (10-15°C)",
      "High humidity",
      "Susceptible wheat varieties"
    ],
    treatment: [
      {
        method: "chemical",
        name: "Propiconazole",
        description: "Systemic fungicide effective against rust",
        dosage: "1ml per liter of water",
        frequency: "Apply at first symptom appearance, repeat after 15 days",
        cost: 150,
        effectiveness: 4,
        safetyPeriod: "21"
      },
      {
        method: "organic",
        name: "Neem Oil + Baking Soda",
        description: "Natural fungicide mixture",
        dosage: "5ml neem oil + 1g baking soda per liter",
        frequency: "Weekly application for 3 weeks",
        cost: 80,
        effectiveness: 3
      }
    ],
    prevention: [
      "Use resistant varieties like HD-2967, PBW-343",
      "Avoid excessive nitrogen fertilization",
      "Ensure proper drainage",
      "Remove crop debris after harvest",
      "Monitor weather forecasts for rust-favorable conditions"
    ],
    severity: "high",
    seasonality: ["winter", "early spring"],
    regions: ["Punjab", "Haryana", "Uttar Pradesh", "Rajasthan"]
  },
  {
    id: "rice_blast",
    name: "Rice Blast",
    type: "disease",
    cropTypes: ["rice"],
    symptoms: [
      "Diamond-shaped lesions on leaves",
      "Gray centers with brown borders",
      "Neck blast causing panicle breakage",
      "White or gray fungal growth"
    ],
    causes: [
      "Magnaporthe oryzae fungus",
      "High humidity (>90%)",
      "Temperature 26-28°C",
      "Excessive nitrogen fertilization",
      "Dense planting"
    ],
    treatment: [
      {
        method: "chemical",
        name: "Tricyclazole",
        description: "Specific fungicide for blast control",
        dosage: "0.6g per liter of water",
        frequency: "Apply at tillering and booting stage",
        cost: 200,
        effectiveness: 5,
        safetyPeriod: "37"
      },
      {
        method: "biological",
        name: "Pseudomonas fluorescens",
        description: "Biocontrol agent",
        dosage: "5g per liter of water",
        frequency: "Apply at nursery and main field",
        cost: 120,
        effectiveness: 3
      }
    ],
    prevention: [
      "Use resistant varieties like Pusa-1121, Pusa-1509",
      "Balanced fertilization",
      "Proper spacing between plants",
      "Water management",
      "Seed treatment with bioagents"
    ],
    severity: "critical",
    seasonality: ["monsoon", "kharif"],
    regions: ["West Bengal", "Odisha", "Andhra Pradesh", "Tamil Nadu"]
  },
  {
    id: "tomato_early_blight",
    name: "Early Blight",
    type: "disease",
    cropTypes: ["tomato", "potato", "brinjal"],
    symptoms: [
      "Dark brown concentric rings on leaves",
      "Yellowing and dropping of lower leaves",
      "Stem lesions near soil line",
      "Fruit rot with dark sunken spots"
    ],
    causes: [
      "Alternaria solani fungus",
      "Warm humid conditions",
      "Poor air circulation",
      "Plant stress",
      "Overhead irrigation"
    ],
    treatment: [
      {
        method: "chemical",
        name: "Mancozeb",
        description: "Protective fungicide",
        dosage: "2g per liter of water",
        frequency: "Weekly sprays starting from flowering",
        cost: 100,
        effectiveness: 4,
        safetyPeriod: "7"
      },
      {
        method: "organic",
        name: "Copper Sulfate + Lime",
        description: "Bordeaux mixture",
        dosage: "10g copper sulfate + 10g lime per liter",
        frequency: "Bi-weekly application",
        cost: 60,
        effectiveness: 3
      }
    ],
    prevention: [
      "Crop rotation with non-solanaceous crops",
      "Drip irrigation instead of overhead watering",
      "Proper plant spacing",
      "Remove affected plant debris",
      "Use disease-free seeds"
    ],
    severity: "medium",
    seasonality: ["monsoon", "post-monsoon"],
    regions: ["Karnataka", "Maharashtra", "Gujarat", "Himachal Pradesh"]
  },
  {
    id: "aphids_general",
    name: "Aphids",
    type: "pest",
    cropTypes: ["wheat", "mustard", "cotton", "vegetables"],
    symptoms: [
      "Small green/black insects on leaves and stems",
      "Sticky honeydew on plant surfaces",
      "Yellowing and curling of leaves",
      "Stunted plant growth",
      "Sooty mold development"
    ],
    causes: [
      "Various Aphid species",
      "Cool weather conditions",
      "Excessive nitrogen fertilization",
      "Lack of natural predators",
      "Stressed plants"
    ],
    treatment: [
      {
        method: "biological",
        name: "Ladybird Beetles Release",
        description: "Natural predator of aphids",
        dosage: "500 beetles per acre",
        frequency: "Release when aphid population builds up",
        cost: 300,
        effectiveness: 4
      },
      {
        method: "organic",
        name: "Neem Oil Spray",
        description: "Natural insecticide",
        dosage: "5ml per liter of water",
        frequency: "Weekly application for 3 weeks",
        cost: 80,
        effectiveness: 3
      },
      {
        method: "chemical",
        name: "Imidacloprid",
        description: "Systemic insecticide",
        dosage: "0.5ml per liter of water",
        frequency: "Apply at economic threshold (5-10 aphids per tiller)",
        cost: 120,
        effectiveness: 5,
        safetyPeriod: "21"
      }
    ],
    prevention: [
      "Encourage beneficial insects",
      "Avoid excessive nitrogen",
      "Use yellow sticky traps",
      "Regular monitoring",
      "Plant barrier crops like marigold"
    ],
    severity: "medium",
    seasonality: ["winter", "spring"],
    regions: ["All regions"]
  },
  {
    id: "nitrogen_deficiency",
    name: "Nitrogen Deficiency",
    type: "deficiency",
    cropTypes: ["rice", "wheat", "corn", "vegetables"],
    symptoms: [
      "Yellowing of older leaves first",
      "Pale green color overall",
      "Stunted growth",
      "Reduced tillering in cereals",
      "Poor fruit/grain development"
    ],
    causes: [
      "Insufficient nitrogen fertilization",
      "Leaching due to excessive rainfall",
      "Poor soil organic matter",
      "Waterlogged conditions",
      "High C:N ratio of organic matter"
    ],
    treatment: [
      {
        method: "chemical",
        name: "Urea Application",
        description: "Quick-acting nitrogen fertilizer",
        dosage: "50-100 kg per hectare",
        frequency: "Split application - basal and top dressing",
        cost: 800,
        effectiveness: 5
      },
      {
        method: "organic",
        name: "Farmyard Manure + Vermicompost",
        description: "Slow-release organic nitrogen",
        dosage: "5 tons FYM + 1 ton vermicompost per hectare",
        frequency: "Apply before sowing",
        cost: 2000,
        effectiveness: 4
      }
    ],
    prevention: [
      "Soil testing for nutrient status",
      "Balanced fertilization program",
      "Green manuring with legumes",
      "Proper drainage management",
      "Use of slow-release fertilizers"
    ],
    severity: "medium",
    seasonality: ["all seasons"],
    regions: ["All regions"]
  }
];

export async function detectPestDisease(
  imageBase64: string, 
  cropType?: string,
  location?: string
): Promise<PestDiseaseAnalysis> {
  try {
    // Filter database based on crop type and location
    let relevantPestsDiseases = PEST_DISEASE_DATABASE;
    
    if (cropType) {
      relevantPestsDiseases = relevantPestsDiseases.filter(pd => 
        pd.cropTypes.includes(cropType.toLowerCase())
      );
    }
    
    if (location) {
      relevantPestsDiseases = relevantPestsDiseases.filter(pd => 
        pd.regions.includes("All regions") || 
        pd.regions.some(region => region.toLowerCase().includes(location.toLowerCase()))
      );
    }

    // In a real implementation, this would use computer vision models
    // For demo purposes, we'll simulate detection based on crop type and location
    const simulatedDetection = getSimulatedDetection(cropType, location);
    
    const detected = relevantPestsDiseases.filter(pd => 
      simulatedDetection.includes(pd.id)
    );

    const recommendations = detected.map(pestDisease => 
      generateTreatmentRecommendation(pestDisease)
    );

    const urgency = determineUrgency(detected);
    const estimatedLoss = calculateEstimatedLoss(detected);

    return {
      detected,
      confidence: 0.85, // Simulated confidence
      recommendations,
      urgency,
      estimatedLoss
    };
  } catch (error) {
    console.error("Pest disease detection error:", error);
    throw new Error("Failed to analyze image for pests and diseases");
  }
}

function getSimulatedDetection(cropType?: string, location?: string): string[] {
  // Simulate detection based on crop type and seasonal patterns
  const detections: string[] = [];
  
  if (cropType?.toLowerCase().includes('wheat')) {
    if (location?.toLowerCase().includes('punjab') || 
        location?.toLowerCase().includes('haryana')) {
      detections.push('wheat_rust_yellow');
    }
    detections.push('aphids_general', 'nitrogen_deficiency');
  }
  
  if (cropType?.toLowerCase().includes('rice')) {
    detections.push('rice_blast', 'nitrogen_deficiency');
  }
  
  if (cropType?.toLowerCase().includes('tomato')) {
    detections.push('tomato_early_blight', 'aphids_general');
  }
  
  // If no specific crop, return general issues
  if (!cropType) {
    detections.push('aphids_general', 'nitrogen_deficiency');
  }
  
  return detections;
}

function generateTreatmentRecommendation(pestDisease: PestDiseaseData): TreatmentRecommendation {
  const preferredTreatment = pestDisease.treatment[0]; // First treatment is preferred
  const alternativeTreatments = pestDisease.treatment.slice(1);
  
  let applicationTiming = "Apply immediately upon detection";
  if (pestDisease.severity === 'critical') {
    applicationTiming = "Apply immediately - urgent action required";
  } else if (pestDisease.severity === 'low') {
    applicationTiming = "Monitor and apply if symptoms worsen";
  }
  
  return {
    pestDisease: pestDisease.name,
    preferredTreatment,
    alternativeTreatments,
    applicationTiming,
    expectedOutcome: `${preferredTreatment.effectiveness * 20}% improvement expected within 7-14 days`,
    followUpActions: [
      "Monitor plant response after 7 days",
      "Reapply if symptoms persist",
      "Implement prevention measures for future seasons"
    ]
  };
}

function determineUrgency(detected: PestDiseaseData[]): 'immediate' | 'urgent' | 'moderate' | 'monitor' {
  if (detected.some(pd => pd.severity === 'critical')) {
    return 'immediate';
  }
  if (detected.some(pd => pd.severity === 'high')) {
    return 'urgent';
  }
  if (detected.some(pd => pd.severity === 'medium')) {
    return 'moderate';
  }
  return 'monitor';
}

function calculateEstimatedLoss(detected: PestDiseaseData[]): number {
  // Calculate potential yield loss based on detected issues
  let totalLoss = 0;
  
  detected.forEach(pestDisease => {
    switch (pestDisease.severity) {
      case 'critical':
        totalLoss += 25;
        break;
      case 'high':
        totalLoss += 15;
        break;
      case 'medium':
        totalLoss += 8;
        break;
      case 'low':
        totalLoss += 3;
        break;
    }
  });
  
  return Math.min(totalLoss, 60); // Cap at 60% loss
}

export async function getPestDiseaseByRegion(region: string): Promise<PestDiseaseData[]> {
  return PEST_DISEASE_DATABASE.filter(pd => 
    pd.regions.includes("All regions") || 
    pd.regions.some(r => r.toLowerCase().includes(region.toLowerCase()))
  );
}

export async function getPestDiseaseByCrop(crop: string): Promise<PestDiseaseData[]> {
  return PEST_DISEASE_DATABASE.filter(pd => 
    pd.cropTypes.includes(crop.toLowerCase())
  );
}

export async function searchPestDisease(query: string): Promise<PestDiseaseData[]> {
  const searchTerm = query.toLowerCase();
  return PEST_DISEASE_DATABASE.filter(pd => 
    pd.name.toLowerCase().includes(searchTerm) ||
    pd.symptoms.some(symptom => symptom.toLowerCase().includes(searchTerm)) ||
    pd.cropTypes.some(crop => crop.toLowerCase().includes(searchTerm))
  );
}