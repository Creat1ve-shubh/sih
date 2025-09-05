export type Language = 'en' | 'hi';

export interface Translations {
  common: {
    loading: string;
    error: string;
    success: string;
    cancel: string;
    submit: string;
    save: string;
    delete: string;
    edit: string;
    back: string;
    next: string;
    search: string;
    filter: string;
    clear: string;
    selectAll: string;
    home: string;
    chat: string;
    camera: string;
    scan: string;
    market: string;
    weather: string;
    community: string;
    soil: string;
    pest: string;
    profile: string;
    settings: string;
    help: string;
    about: string;
  };
  
  home: {
    welcome: string;
    subtitle: string;
    quickActions: string;
    recentActivity: string;
    weatherToday: string;
    marketPrices: string;
    tips: string;
    scanCrop: string;
    checkSoil: string;
    askExpert: string;
    viewMarket: string;
  };

  chat: {
    title: string;
    placeholder: string;
    voiceInput: string;
    imageAnalysis: string;
    typing: string;
    sendMessage: string;
    clearChat: string;
    exportChat: string;
  };

  soil: {
    title: string;
    subtitle: string;
    testSoil: string;
    uploadImage: string;
    soilType: string;
    phLevel: string;
    nutrients: string;
    nitrogen: string;
    phosphorus: string;
    potassium: string;
    recommendations: string;
    fertilizerSuggestions: string;
    soilHealth: string;
    excellent: string;
    good: string;
    fair: string;
    poor: string;
  };

  pestDisease: {
    title: string;
    subtitle: string;
    uploadCropImage: string;
    selectCrop: string;
    detectIssues: string;
    commonPests: string;
    commonDiseases: string;
    treatmentRecommendations: string;
    organicSolutions: string;
    chemicalSolutions: string;
    prevention: string;
    severity: string;
    low: string;
    medium: string;
    high: string;
  };

  community: {
    title: string;
    subtitle: string;
    communityTips: string;
    topExperts: string;
    shareTip: string;
    tipPlaceholder: string;
    category: string;
    region: string;
    cropType: string;
    helpful: string;
    upvote: string;
    downvote: string;
    credits: string;
    verified: string;
    tips: string;
    rating: string;
    expertise: string;
  };

  market: {
    title: string;
    subtitle: string;
    currentPrices: string;
    priceChart: string;
    priceAlerts: string;
    location: string;
    crop: string;
    price: string;
    change: string;
    volume: string;
    lastUpdated: string;
    wholesale: string;
    retail: string;
    mandi: string;
    trend: string;
    up: string;
    down: string;
    stable: string;
    forecast: string;
  };

  weather: {
    title: string;
    subtitle: string;
    currentWeather: string;
    forecast: string;
    alerts: string;
    temperature: string;
    humidity: string;
    rainfall: string;
    windSpeed: string;
    uvIndex: string;
    today: string;
    tomorrow: string;
    thisWeek: string;
    advisory: string;
    farmingTips: string;
  };

  camera: {
    title: string;
    subtitle: string;
    takePhoto: string;
    uploadImage: string;
    analyzing: string;
    results: string;
    retake: string;
    cropAnalysis: string;
    diseaseDetection: string;
    soilAnalysis: string;
    selectAnalysisType: string;
  };

  units: {
    perQuintal: string;
    perKg: string;
    perTon: string;
    celsius: string;
    fahrenheit: string;
    percentage: string;
    kmph: string;
    mph: string;
    mm: string;
    inches: string;
  };

  crops: {
    wheat: string;
    rice: string;
    corn: string;
    barley: string;
    soybean: string;
    cotton: string;
    sugarcane: string;
    potato: string;
    onion: string;
    tomato: string;
    mustard: string;
    groundnut: string;
  };

  categories: {
    fertilizer: string;
    pestControl: string;
    seeds: string;
    irrigation: string;
    general: string;
    organic: string;
    chemical: string;
  };
}

const englishTranslations: Translations = {
  common: {
    loading: "Loading...",
    error: "Error",
    success: "Success",
    cancel: "Cancel",
    submit: "Submit",
    save: "Save",
    delete: "Delete",
    edit: "Edit",
    back: "Back",
    next: "Next",
    search: "Search",
    filter: "Filter",
    clear: "Clear",
    selectAll: "Select All",
    home: "Home",
    chat: "Chat",
    camera: "Camera",
    scan: "Scan",
    market: "Market",
    weather: "Weather",
    community: "Community",
    soil: "Soil",
    pest: "Pest",
    profile: "Profile",
    settings: "Settings",
    help: "Help",
    about: "About"
  },

  home: {
    welcome: "Welcome to KrishiMitra",
    subtitle: "Your AI-powered farming companion",
    quickActions: "Quick Actions",
    recentActivity: "Recent Activity",
    weatherToday: "Weather Today",
    marketPrices: "Market Prices",
    tips: "Expert Tips",
    scanCrop: "Scan Crop",
    checkSoil: "Check Soil",
    askExpert: "Ask Expert",
    viewMarket: "View Market"
  },

  chat: {
    title: "AI Assistant",
    placeholder: "Ask me anything about farming...",
    voiceInput: "Voice Input",
    imageAnalysis: "Image Analysis",
    typing: "AI is typing...",
    sendMessage: "Send Message",
    clearChat: "Clear Chat",
    exportChat: "Export Chat"
  },

  soil: {
    title: "Soil Health Analysis",
    subtitle: "Analyze your soil for better crop yield",
    testSoil: "Test Soil",
    uploadImage: "Upload Soil Image",
    soilType: "Soil Type",
    phLevel: "pH Level",
    nutrients: "Nutrients",
    nitrogen: "Nitrogen (N)",
    phosphorus: "Phosphorus (P)",
    potassium: "Potassium (K)",
    recommendations: "Recommendations",
    fertilizerSuggestions: "Fertilizer Suggestions",
    soilHealth: "Soil Health",
    excellent: "Excellent",
    good: "Good",
    fair: "Fair",
    poor: "Poor"
  },

  pestDisease: {
    title: "Pest & Disease Detection",
    subtitle: "Identify and treat crop problems early",
    uploadCropImage: "Upload Crop Image",
    selectCrop: "Select Crop Type",
    detectIssues: "Detect Issues",
    commonPests: "Common Pests",
    commonDiseases: "Common Diseases",
    treatmentRecommendations: "Treatment Recommendations",
    organicSolutions: "Organic Solutions",
    chemicalSolutions: "Chemical Solutions",
    prevention: "Prevention Tips",
    severity: "Severity",
    low: "Low",
    medium: "Medium",
    high: "High"
  },

  community: {
    title: "Community Expert Tips",
    subtitle: "Get advice from trusted agricultural experts",
    communityTips: "Community Tips",
    topExperts: "Top Experts",
    shareTip: "Share Your Tip",
    tipPlaceholder: "Share your farming tip or advice...",
    category: "Category",
    region: "Region",
    cropType: "Crop Type",
    helpful: "Helpful",
    upvote: "Upvote",
    downvote: "Downvote",
    credits: "Credits",
    verified: "Verified",
    tips: "Tips",
    rating: "Rating",
    expertise: "Expertise"
  },

  market: {
    title: "Market Prices",
    subtitle: "Stay updated with current market rates",
    currentPrices: "Current Prices",
    priceChart: "Price Chart",
    priceAlerts: "Price Alerts",
    location: "Location",
    crop: "Crop",
    price: "Price",
    change: "Change",
    volume: "Volume",
    lastUpdated: "Last Updated",
    wholesale: "Wholesale",
    retail: "Retail",
    mandi: "Mandi",
    trend: "Trend",
    up: "Up",
    down: "Down",
    stable: "Stable",
    forecast: "Forecast"
  },

  weather: {
    title: "Weather Forecast",
    subtitle: "Plan your farming activities with weather insights",
    currentWeather: "Current Weather",
    forecast: "Forecast",
    alerts: "Weather Alerts",
    temperature: "Temperature",
    humidity: "Humidity",
    rainfall: "Rainfall",
    windSpeed: "Wind Speed",
    uvIndex: "UV Index",
    today: "Today",
    tomorrow: "Tomorrow",
    thisWeek: "This Week",
    advisory: "Farming Advisory",
    farmingTips: "Weather-based Tips"
  },

  camera: {
    title: "Crop Scanner",
    subtitle: "Take a photo to analyze your crops",
    takePhoto: "Take Photo",
    uploadImage: "Upload Image",
    analyzing: "Analyzing image...",
    results: "Analysis Results",
    retake: "Retake Photo",
    cropAnalysis: "Crop Analysis",
    diseaseDetection: "Disease Detection",
    soilAnalysis: "Soil Analysis",
    selectAnalysisType: "Select Analysis Type"
  },

  units: {
    perQuintal: "per quintal",
    perKg: "per kg",
    perTon: "per ton",
    celsius: "°C",
    fahrenheit: "°F",
    percentage: "%",
    kmph: "km/h",
    mph: "mph",
    mm: "mm",
    inches: "inches"
  },

  crops: {
    wheat: "Wheat",
    rice: "Rice",
    corn: "Corn",
    barley: "Barley",
    soybean: "Soybean",
    cotton: "Cotton",
    sugarcane: "Sugarcane",
    potato: "Potato",
    onion: "Onion",
    tomato: "Tomato",
    mustard: "Mustard",
    groundnut: "Groundnut"
  },

  categories: {
    fertilizer: "Fertilizer",
    pestControl: "Pest Control",
    seeds: "Seeds",
    irrigation: "Irrigation",
    general: "General",
    organic: "Organic",
    chemical: "Chemical"
  }
};

const hindiTranslations: Translations = {
  common: {
    loading: "लोड हो रहा है...",
    error: "त्रुटि",
    success: "सफलता",
    cancel: "रद्द करें",
    submit: "जमा करें",
    save: "सुरक्षित करें",
    delete: "हटाएं",
    edit: "संपादित करें",
    back: "वापस",
    next: "आगे",
    search: "खोजें",
    filter: "फिल्टर",
    clear: "साफ करें",
    selectAll: "सभी चुनें",
    home: "होम",
    chat: "चैट",
    camera: "कैमरा",
    scan: "स्कैन",
    market: "बाज़ार",
    weather: "मौसम",
    community: "समुदाय",
    soil: "मिट्टी",
    pest: "कीट",
    profile: "प्रोफाइल",
    settings: "सेटिंग्स",
    help: "सहायता",
    about: "के बारे में"
  },

  home: {
    welcome: "कृषि मित्र में आपका स्वागत है",
    subtitle: "आपका AI-संचालित खेती साथी",
    quickActions: "त्वरित कार्य",
    recentActivity: "हाल की गतिविधि",
    weatherToday: "आज का मौसम",
    marketPrices: "बाज़ार दर",
    tips: "विशेषज्ञ सुझाव",
    scanCrop: "फसल स्कैन करें",
    checkSoil: "मिट्टी जांचें",
    askExpert: "विशेषज्ञ से पूछें",
    viewMarket: "बाज़ार देखें"
  },

  chat: {
    title: "AI सहायक",
    placeholder: "खेती के बारे में कुछ भी पूछें...",
    voiceInput: "आवाज़ इनपुट",
    imageAnalysis: "छवि विश्लेषण",
    typing: "AI टाइप कर रहा है...",
    sendMessage: "संदेश भेजें",
    clearChat: "चैट साफ करें",
    exportChat: "चैट निर्यात करें"
  },

  soil: {
    title: "मिट्टी स्वास्थ्य विश्लेषण",
    subtitle: "बेहतर फसल उत्पादन के लिए मिट्टी का विश्लेषण करें",
    testSoil: "मिट्टी परीक्षण",
    uploadImage: "मिट्टी की छवि अपलोड करें",
    soilType: "मिट्टी का प्रकार",
    phLevel: "pH स्तर",
    nutrients: "पोषक तत्व",
    nitrogen: "नाइट्रोजन (N)",
    phosphorus: "फास्फोरस (P)",
    potassium: "पोटेशियम (K)",
    recommendations: "सुझाव",
    fertilizerSuggestions: "उर्वरक सुझाव",
    soilHealth: "मिट्टी का स्वास्थ्य",
    excellent: "उत्कृष्ट",
    good: "अच्छी",
    fair: "साधारण",
    poor: "खराब"
  },

  pestDisease: {
    title: "कीट और रोग का पता लगाना",
    subtitle: "फसल की समस्याओं की शीघ्र पहचान और उपचार",
    uploadCropImage: "फसल की छवि अपलोड करें",
    selectCrop: "फसल का प्रकार चुनें",
    detectIssues: "समस्याओं का पता लगाएं",
    commonPests: "सामान्य कीट",
    commonDiseases: "सामान्य रोग",
    treatmentRecommendations: "उपचार सुझाव",
    organicSolutions: "जैविक समाधान",
    chemicalSolutions: "रासायनिक समाधान",
    prevention: "रोकथाम के तरीके",
    severity: "गंभीरता",
    low: "कम",
    medium: "मध्यम",
    high: "अधिक"
  },

  community: {
    title: "समुदायिक विशेषज्ञ सुझाव",
    subtitle: "विश्वसनीय कृषि विशेषज्ञों से सलाह लें",
    communityTips: "समुदायिक सुझाव",
    topExperts: "शीर्ष विशेषज्ञ",
    shareTip: "अपना सुझाव साझा करें",
    tipPlaceholder: "अपना कृषि सुझाव या सलाह साझा करें...",
    category: "श्रेणी",
    region: "क्षेत्र",
    cropType: "फसल का प्रकार",
    helpful: "सहायक",
    upvote: "पसंद",
    downvote: "नापसंद",
    credits: "क्रेडिट",
    verified: "सत्यापित",
    tips: "सुझाव",
    rating: "रेटिंग",
    expertise: "विशेषज्ञता"
  },

  market: {
    title: "बाज़ार भाव",
    subtitle: "वर्तमान बाज़ार दरों से अपडेट रहें",
    currentPrices: "वर्तमान मूल्य",
    priceChart: "मूल्य चार्ट",
    priceAlerts: "मूल्य अलर्ट",
    location: "स्थान",
    crop: "फसल",
    price: "मूल्य",
    change: "परिवर्तन",
    volume: "मात्रा",
    lastUpdated: "अंतिम अपडेट",
    wholesale: "थोक",
    retail: "खुदरा",
    mandi: "मंडी",
    trend: "रुझान",
    up: "ऊपर",
    down: "नीचे",
    stable: "स्थिर",
    forecast: "पूर्वानुमान"
  },

  weather: {
    title: "मौसम पूर्वानुमान",
    subtitle: "मौसम की जानकारी के साथ अपनी खेती की योजना बनाएं",
    currentWeather: "वर्तमान मौसम",
    forecast: "पूर्वानुमान",
    alerts: "मौसम चेतावनी",
    temperature: "तापमान",
    humidity: "नमी",
    rainfall: "बारिश",
    windSpeed: "हवा की गति",
    uvIndex: "UV सूचकांक",
    today: "आज",
    tomorrow: "कल",
    thisWeek: "इस सप्ताह",
    advisory: "कृषि सलाह",
    farmingTips: "मौसम आधारित सुझाव"
  },

  camera: {
    title: "फसल स्कैनर",
    subtitle: "अपनी फसलों का विश्लेषण करने के लिए फोटो लें",
    takePhoto: "फोटो लें",
    uploadImage: "छवि अपलोड करें",
    analyzing: "छवि का विश्लेषण हो रहा है...",
    results: "विश्लेषण परिणाम",
    retake: "दोबारा फोटो लें",
    cropAnalysis: "फसल विश्लेषण",
    diseaseDetection: "रोग का पता लगाना",
    soilAnalysis: "मिट्टी विश्लेषण",
    selectAnalysisType: "विश्लेषण प्रकार चुनें"
  },

  units: {
    perQuintal: "प्रति क्विंटल",
    perKg: "प्रति किलो",
    perTon: "प्रति टन",
    celsius: "°C",
    fahrenheit: "°F",
    percentage: "%",
    kmph: "किमी/घंटा",
    mph: "मील/घंटा",
    mm: "मिमी",
    inches: "इंच"
  },

  crops: {
    wheat: "गेहूं",
    rice: "चावल",
    corn: "मक्का",
    barley: "जौ",
    soybean: "सोयाबीन",
    cotton: "कपास",
    sugarcane: "गन्ना",
    potato: "आलू",
    onion: "प्याज",
    tomato: "टमाटर",
    mustard: "सरसों",
    groundnut: "मूंगफली"
  },

  categories: {
    fertilizer: "उर्वरक",
    pestControl: "कीट नियंत्रण",
    seeds: "बीज",
    irrigation: "सिंचाई",
    general: "सामान्य",
    organic: "जैविक",
    chemical: "रासायनिक"
  }
};

export const translations: Record<Language, Translations> = {
  en: englishTranslations,
  hi: hindiTranslations
};

export const defaultLanguage: Language = 'en';

// Get browser/device language preference
export function getBrowserLanguage(): Language {
  if (typeof window !== 'undefined') {
    const browserLang = navigator.language.split('-')[0];
    return translations[browserLang as Language] ? (browserLang as Language) : defaultLanguage;
  }
  return defaultLanguage;
}

// Get stored language preference
export function getStoredLanguage(): Language {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('krishimitra_language');
    return (stored as Language) || getBrowserLanguage();
  }
  return defaultLanguage;
}

// Store language preference
export function storeLanguage(language: Language) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('krishimitra_language', language);
  }
}

// Get translation function
export function getTranslations(language: Language = getStoredLanguage()): Translations {
  return translations[language] || translations[defaultLanguage];
}