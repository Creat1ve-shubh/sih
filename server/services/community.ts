export interface ShopkeeperProfile {
  id: string;
  name: string;
  shopName: string;
  location: string;
  specialization: string[];
  totalTips: number;
  totalUpvotes: number;
  creditsEarned: number;
  averageRating: number;
  verified: boolean;
  joinedDate: Date;
  contactInfo?: {
    phone?: string;
    email?: string;
    address?: string;
  };
}

export interface CommunityTip {
  id: string;
  shopkeeperId: string;
  shopkeeperName: string;
  shopName: string;
  tipText: string;
  category: 'fertilizer' | 'pest-control' | 'seeds' | 'irrigation' | 'general';
  region: string;
  cropType?: string;
  upvotes: number;
  downvotes: number;
  creditsEarned: number;
  verified: boolean;
  helpful: number;
  notHelpful: number;
  timestamp: Date;
  tags: string[];
  images?: string[];
}

export interface TipRating {
  tipId: string;
  farmerId: string;
  rating: 'helpful' | 'not_helpful' | 'upvote' | 'downvote';
  comment?: string;
  timestamp: Date;
}

export interface TipSubmission {
  shopkeeperId: string;
  shopkeeperName: string;
  tipText: string;
  category: string;
  region: string;
  cropType?: string;
  tags?: string[];
}

// Mock shopkeeper profiles
const SHOPKEEPER_PROFILES: ShopkeeperProfile[] = [
  {
    id: "shop_001",
    name: "Ramesh Kumar",
    shopName: "Kumar Agri Store",
    location: "Ludhiana, Punjab",
    specialization: ["fertilizers", "seeds", "pest-control"],
    totalTips: 45,
    totalUpvotes: 320,
    creditsEarned: 1280,
    averageRating: 4.6,
    verified: true,
    joinedDate: new Date('2024-01-15'),
    contactInfo: {
      phone: "+91-9876543210",
      address: "Main Market, Ludhiana, Punjab"
    }
  },
  {
    id: "shop_002",
    name: "Suresh Patel",
    shopName: "Patel Seeds & Fertilizers",
    location: "Ahmedabad, Gujarat",
    specialization: ["seeds", "organic-farming", "irrigation"],
    totalTips: 32,
    totalUpvotes: 245,
    creditsEarned: 980,
    averageRating: 4.3,
    verified: true,
    joinedDate: new Date('2024-03-20'),
    contactInfo: {
      phone: "+91-9123456789",
      address: "Agriculture Market, Ahmedabad, Gujarat"
    }
  },
  {
    id: "shop_003",
    name: "Priya Singh",
    shopName: "Singh Organic Solutions",
    location: "Kanpur, Uttar Pradesh",
    specialization: ["organic-farming", "pest-control", "soil-health"],
    totalTips: 28,
    totalUpvotes: 190,
    creditsEarned: 760,
    averageRating: 4.4,
    verified: true,
    joinedDate: new Date('2024-02-10'),
    contactInfo: {
      phone: "+91-9834567890",
      address: "Organic Market, Kanpur, UP"
    }
  }
];

// Mock community tips
const COMMUNITY_TIPS: CommunityTip[] = [
  {
    id: "tip_001",
    shopkeeperId: "shop_001",
    shopkeeperName: "Ramesh Kumar",
    shopName: "Kumar Agri Store",
    tipText: "For better wheat yield, apply urea in 3 splits: 1/3 at sowing, 1/3 at first irrigation (21 days), and 1/3 at second irrigation (45 days). This prevents nitrogen loss and improves grain quality.",
    category: "fertilizer",
    region: "Punjab",
    cropType: "wheat",
    upvotes: 45,
    downvotes: 2,
    creditsEarned: 90,
    verified: true,
    helpful: 42,
    notHelpful: 3,
    timestamp: new Date('2025-09-01'),
    tags: ["nitrogen", "urea", "wheat", "timing", "yield"]
  },
  {
    id: "tip_002",
    shopkeeperId: "shop_002",
    shopkeeperName: "Suresh Patel",
    shopName: "Patel Seeds & Fertilizers",
    tipText: "Before cotton planting, treat seeds with Trichoderma powder (5g per kg seeds). It protects against soil-borne diseases and improves germination by 15-20%. Mix with jaggery solution for better adhesion.",
    category: "seeds",
    region: "Gujarat",
    cropType: "cotton",
    upvotes: 38,
    downvotes: 1,
    creditsEarned: 76,
    verified: true,
    helpful: 35,
    notHelpful: 2,
    timestamp: new Date('2025-09-02'),
    tags: ["cotton", "seed-treatment", "trichoderma", "disease-prevention"]
  },
  {
    id: "tip_003",
    shopkeeperId: "shop_003",
    shopkeeperName: "Priya Singh",
    shopName: "Singh Organic Solutions",
    tipText: "Neem cake is excellent for tomato plants. Apply 200g per plant during transplanting. It slowly releases nutrients and naturally repels aphids and whiteflies. Works better than chemical pesticides for organic farming.",
    category: "pest-control",
    region: "Uttar Pradesh",
    cropType: "tomato",
    upvotes: 29,
    downvotes: 0,
    creditsEarned: 58,
    verified: true,
    helpful: 27,
    notHelpful: 1,
    timestamp: new Date('2025-09-03'),
    tags: ["organic", "neem", "tomato", "natural-pesticide", "nutrients"]
  },
  {
    id: "tip_004",
    shopkeeperId: "shop_001",
    shopkeeperName: "Ramesh Kumar",
    shopName: "Kumar Agri Store",
    tipText: "Install blue sticky traps for thrips control in chilli crops. Place 10-12 traps per acre at plant height. Replace every 3-4 weeks. This reduces thrips population by 60% without using chemicals.",
    category: "pest-control",
    region: "Punjab",
    cropType: "chilli",
    upvotes: 22,
    downvotes: 1,
    creditsEarned: 44,
    verified: false,
    helpful: 20,
    notHelpful: 2,
    timestamp: new Date('2025-09-04'),
    tags: ["thrips", "sticky-traps", "chilli", "integrated-pest-management"]
  },
  {
    id: "tip_005",
    shopkeeperId: "shop_002",
    shopkeeperName: "Suresh Patel",
    shopName: "Patel Seeds & Fertilizers",
    tipText: "For drip irrigation in cotton, maintain soil moisture at 70-80% field capacity. Use tensiometer to check moisture levels. Over-watering leads to root rot and poor fiber quality.",
    category: "irrigation",
    region: "Gujarat",
    cropType: "cotton",
    upvotes: 33,
    downvotes: 0,
    creditsEarned: 66,
    verified: true,
    helpful: 31,
    notHelpful: 1,
    timestamp: new Date('2025-09-05'),
    tags: ["irrigation", "moisture-management", "cotton", "fiber-quality", "tensiometer"]
  }
];

export async function getCommunityTips(
  region?: string,
  category?: string,
  cropType?: string,
  limit: number = 20
): Promise<CommunityTip[]> {
  let filteredTips = [...COMMUNITY_TIPS];
  
  if (region) {
    filteredTips = filteredTips.filter(tip => 
      tip.region.toLowerCase().includes(region.toLowerCase())
    );
  }
  
  if (category) {
    filteredTips = filteredTips.filter(tip => 
      tip.category === category.toLowerCase()
    );
  }
  
  if (cropType) {
    filteredTips = filteredTips.filter(tip => 
      tip.cropType?.toLowerCase().includes(cropType.toLowerCase())
    );
  }
  
  // Sort by helpful score and recency
  filteredTips.sort((a, b) => {
    const scoreA = (a.helpful * 2 + a.upvotes) - (a.notHelpful + a.downvotes);
    const scoreB = (b.helpful * 2 + b.upvotes) - (b.notHelpful + b.downvotes);
    
    if (scoreA !== scoreB) return scoreB - scoreA;
    return b.timestamp.getTime() - a.timestamp.getTime();
  });
  
  return filteredTips.slice(0, limit);
}

export async function getTipById(tipId: string): Promise<CommunityTip | null> {
  return COMMUNITY_TIPS.find(tip => tip.id === tipId) || null;
}

export async function submitTip(tipData: TipSubmission): Promise<CommunityTip> {
  const shopkeeperProfile = await getShopkeeperProfile(tipData.shopkeeperId);
  
  const newTip: CommunityTip = {
    id: `tip_${Date.now()}`,
    shopkeeperId: tipData.shopkeeperId,
    shopkeeperName: tipData.shopkeeperName,
    shopName: shopkeeperProfile?.shopName || "Unknown Shop",
    tipText: tipData.tipText,
    category: tipData.category as any,
    region: tipData.region,
    cropType: tipData.cropType,
    upvotes: 0,
    downvotes: 0,
    creditsEarned: 0,
    verified: false,
    helpful: 0,
    notHelpful: 0,
    timestamp: new Date(),
    tags: tipData.tags || []
  };
  
  COMMUNITY_TIPS.unshift(newTip);
  return newTip;
}

export async function rateTip(
  tipId: string, 
  farmerId: string, 
  rating: 'helpful' | 'not_helpful' | 'upvote' | 'downvote',
  comment?: string
): Promise<CommunityTip | null> {
  const tip = COMMUNITY_TIPS.find(t => t.id === tipId);
  if (!tip) return null;
  
  // Update tip ratings
  switch (rating) {
    case 'helpful':
      tip.helpful += 1;
      tip.creditsEarned += 2;
      break;
    case 'not_helpful':
      tip.notHelpful += 1;
      break;
    case 'upvote':
      tip.upvotes += 1;
      tip.creditsEarned += 1;
      break;
    case 'downvote':
      tip.downvotes += 1;
      break;
  }
  
  // Update shopkeeper profile
  const shopkeeper = SHOPKEEPER_PROFILES.find(s => s.id === tip.shopkeeperId);
  if (shopkeeper) {
    if (rating === 'upvote') {
      shopkeeper.totalUpvotes += 1;
    }
    if (rating === 'helpful' || rating === 'upvote') {
      shopkeeper.creditsEarned += (rating === 'helpful' ? 2 : 1);
    }
    
    // Recalculate average rating
    const totalPositive = shopkeeper.totalUpvotes + (tip.helpful * 2);
    const totalNegative = tip.downvotes + tip.notHelpful;
    shopkeeper.averageRating = Math.min(5, Math.max(1, 
      (totalPositive / (totalPositive + totalNegative)) * 5
    ));
  }
  
  return tip;
}

export async function getShopkeeperProfile(shopkeeperId: string): Promise<ShopkeeperProfile | null> {
  return SHOPKEEPER_PROFILES.find(profile => profile.id === shopkeeperId) || null;
}

export async function getTopShopkeepers(region?: string, limit: number = 10): Promise<ShopkeeperProfile[]> {
  let profiles = [...SHOPKEEPER_PROFILES];
  
  if (region) {
    profiles = profiles.filter(profile => 
      profile.location.toLowerCase().includes(region.toLowerCase())
    );
  }
  
  // Sort by credits earned and rating
  profiles.sort((a, b) => {
    const scoreA = a.creditsEarned * a.averageRating;
    const scoreB = b.creditsEarned * b.averageRating;
    return scoreB - scoreA;
  });
  
  return profiles.slice(0, limit);
}

export async function searchTips(
  query: string,
  region?: string,
  category?: string
): Promise<CommunityTip[]> {
  const searchTerm = query.toLowerCase();
  
  let filteredTips = COMMUNITY_TIPS.filter(tip =>
    tip.tipText.toLowerCase().includes(searchTerm) ||
    tip.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
    tip.cropType?.toLowerCase().includes(searchTerm) ||
    tip.shopkeeperName.toLowerCase().includes(searchTerm)
  );
  
  if (region) {
    filteredTips = filteredTips.filter(tip => 
      tip.region.toLowerCase().includes(region.toLowerCase())
    );
  }
  
  if (category) {
    filteredTips = filteredTips.filter(tip => 
      tip.category === category.toLowerCase()
    );
  }
  
  // Sort by relevance (helpful score)
  filteredTips.sort((a, b) => {
    const scoreA = (a.helpful * 2 + a.upvotes) - (a.notHelpful + a.downvotes);
    const scoreB = (b.helpful * 2 + b.upvotes) - (b.notHelpful + b.downvotes);
    return scoreB - scoreA;
  });
  
  return filteredTips;
}

export function calculateShopkeeperStats(shopkeeperId: string): {
  totalTips: number;
  totalCredits: number;
  averageRating: number;
  helpfulnessRatio: number;
} {
  const tips = COMMUNITY_TIPS.filter(tip => tip.shopkeeperId === shopkeeperId);
  const totalTips = tips.length;
  const totalCredits = tips.reduce((sum, tip) => sum + tip.creditsEarned, 0);
  const totalHelpful = tips.reduce((sum, tip) => sum + tip.helpful, 0);
  const totalNotHelpful = tips.reduce((sum, tip) => sum + tip.notHelpful, 0);
  
  const helpfulnessRatio = totalHelpful + totalNotHelpful > 0 
    ? totalHelpful / (totalHelpful + totalNotHelpful)
    : 0;
  
  const totalUpvotes = tips.reduce((sum, tip) => sum + tip.upvotes, 0);
  const totalDownvotes = tips.reduce((sum, tip) => sum + tip.downvotes, 0);
  
  const averageRating = totalUpvotes + totalDownvotes > 0
    ? (totalUpvotes / (totalUpvotes + totalDownvotes)) * 5
    : 0;
  
  return {
    totalTips,
    totalCredits,
    averageRating,
    helpfulnessRatio
  };
}