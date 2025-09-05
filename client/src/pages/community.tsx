import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { 
  Users, 
  ThumbsUp, 
  ThumbsDown,
  Heart,
  Star,
  MapPin,
  Award,
  Calendar,
  Search,
  Plus,
  CheckCircle,
  TrendingUp,
  MessageSquare,
  Coins
} from "lucide-react";

interface CommunityTip {
  id: string;
  shopkeeperId: string;
  shopkeeperName: string;
  shopName: string;
  tipText: string;
  category: string;
  region: string;
  cropType?: string;
  upvotes: number;
  downvotes: number;
  creditsEarned: number;
  verified: boolean;
  helpful: number;
  notHelpful: number;
  timestamp: string;
  tags: string[];
}

interface ShopkeeperProfile {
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
  joinedDate: string;
}

const TipCard = ({ tip }: { tip: CommunityTip }) => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [sessionId] = useState(() => localStorage.getItem("krishimitra_session") || "");
  
  const rateTipMutation = useMutation({
    mutationFn: async ({ rating }: { rating: string }) => {
      const response = await fetch(`/api/community/tips/${tip.id}/rate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          farmerId: sessionId,
          rating
        })
      });
      if (!response.ok) throw new Error('Failed to rate tip');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/community/tips'] });
      toast({ title: "Rating submitted", description: "Thank you for your feedback!" });
    },
    onError: () => {
      toast({ 
        title: "Rating failed", 
        description: "Unable to submit rating. Please try again.",
        variant: "destructive"
      });
    }
  });

  const handleRate = (rating: string) => {
    rateTipMutation.mutate({ rating });
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'fertilizer': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300';
      case 'pest-control': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300';
      case 'seeds': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300';
      case 'irrigation': return 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/20 dark:text-cyan-300';
      case 'general': return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300';
      default: return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300';
    }
  };

  return (
    <Card className="w-full transition-shadow hover:shadow-lg" data-testid={`tip-${tip.id}`}>
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarFallback>
                {tip.shopkeeperName.split(' ').map(n => n[0]).join('').toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-medium text-base">{tip.shopkeeperName}</h4>
                {tip.verified && (
                  <CheckCircle className="h-4 w-4 text-blue-600" />
                )}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">{tip.shopName}</p>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="outline" className={getCategoryColor(tip.category)}>
                  {tip.category}
                </Badge>
                <span className="text-xs text-gray-500 flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {tip.region}
                </span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1 text-amber-600">
              <Coins className="h-4 w-4" />
              <span className="font-medium">{tip.creditsEarned}</span>
            </div>
            <div className="text-xs text-gray-500 mt-1">
              {new Date(tip.timestamp).toLocaleDateString()}
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-4">
          {/* Tip Content */}
          <div className="text-gray-800 dark:text-gray-200 leading-relaxed">
            {tip.tipText}
          </div>

          {/* Tags */}
          {tip.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {tip.tags.map((tag, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  #{tag}
                </Badge>
              ))}
            </div>
          )}

          {/* Crop Type */}
          {tip.cropType && (
            <div className="text-sm text-green-700 dark:text-green-300 font-medium">
              🌾 Best for: {tip.cropType}
            </div>
          )}

          <Separator />

          {/* Action Buttons */}
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-1">
                <Heart className="h-4 w-4 text-green-600" />
                <span>{tip.helpful}</span>
                <span className="text-xs">helpful</span>
              </div>
              <div className="flex items-center gap-1">
                <ThumbsUp className="h-4 w-4 text-blue-600" />
                <span>{tip.upvotes}</span>
              </div>
              <div className="flex items-center gap-1">
                <ThumbsDown className="h-4 w-4 text-gray-400" />
                <span>{tip.downvotes}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => handleRate('helpful')}
                disabled={rateTipMutation.isPending}
                data-testid={`button-helpful-${tip.id}`}
              >
                <Heart className="h-3 w-3 mr-1" />
                Helpful
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => handleRate('upvote')}
                disabled={rateTipMutation.isPending}
                data-testid={`button-upvote-${tip.id}`}
              >
                <ThumbsUp className="h-3 w-3 mr-1" />
                Upvote
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const ShopkeeperCard = ({ shopkeeper }: { shopkeeper: ShopkeeperProfile }) => {
  return (
    <Card className="transition-all hover:shadow-lg" data-testid={`shopkeeper-${shopkeeper.id}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start gap-3">
          <Avatar className="h-12 w-12">
            <AvatarFallback>
              {shopkeeper.name.split(' ').map(n => n[0]).join('').toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <CardTitle className="text-lg">{shopkeeper.name}</CardTitle>
              {shopkeeper.verified && (
                <CheckCircle className="h-5 w-5 text-blue-600" />
              )}
            </div>
            <CardDescription className="text-base font-medium">
              {shopkeeper.shopName}
            </CardDescription>
            <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400 mt-1">
              <MapPin className="h-3 w-3" />
              {shopkeeper.location}
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1 text-amber-600">
              <Star className="h-4 w-4 fill-current" />
              <span className="font-bold">{shopkeeper.averageRating.toFixed(1)}</span>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-4">
          {/* Specializations */}
          <div>
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Expertise</div>
            <div className="flex flex-wrap gap-1">
              {shopkeeper.specialization.map((spec, index) => (
                <Badge key={index} variant="secondary" className="capitalize text-xs">
                  {spec.replace('-', ' ')}
                </Badge>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="font-semibold text-green-600">{shopkeeper.totalTips}</div>
              <div className="text-xs text-gray-500">Tips</div>
            </div>
            <div>
              <div className="font-semibold text-blue-600">{shopkeeper.totalUpvotes}</div>
              <div className="text-xs text-gray-500">Upvotes</div>
            </div>
            <div>
              <div className="font-semibold text-amber-600">{shopkeeper.creditsEarned}</div>
              <div className="text-xs text-gray-500">Credits</div>
            </div>
          </div>

          {/* Join Date */}
          <div className="text-xs text-gray-500 flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            Joined {new Date(shopkeeper.joinedDate).toLocaleDateString()}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState("tips");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("");
  const [showSubmitTip, setShowSubmitTip] = useState(false);
  
  // Mock form data for tip submission
  const [tipForm, setTipForm] = useState({
    shopkeeperId: "shop_001",
    shopkeeperName: "Demo Shopkeeper",
    tipText: "",
    category: "",
    region: "",
    cropType: "",
    tags: ""
  });

  const { data: tips, isLoading: tipsLoading } = useQuery<CommunityTip[]>({
    queryKey: ['/api/community/tips', selectedCategory, selectedRegion],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (selectedCategory && selectedCategory !== 'all_categories') params.append('category', selectedCategory);
      if (selectedRegion && selectedRegion !== 'all_regions') params.append('region', selectedRegion);
      
      const response = await fetch(`/api/community/tips?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch tips');
      return response.json();
    }
  });

  const { data: shopkeepers, isLoading: shopkeepersLoading } = useQuery<ShopkeeperProfile[]>({
    queryKey: ['/api/community/shopkeepers', selectedRegion],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (selectedRegion && selectedRegion !== 'all_regions') params.append('region', selectedRegion);
      
      const response = await fetch(`/api/community/shopkeepers?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch shopkeepers');
      return response.json();
    }
  });

  return (
    <div className="container mx-auto p-4 max-w-6xl space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold flex items-center justify-center gap-2" data-testid="page-title">
          <Users className="h-8 w-8 text-blue-600" />
          Community Expert Tips
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Get advice from trusted agricultural shopkeepers and experts in your area
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Region</label>
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger data-testid="select-region">
                  <SelectValue placeholder="All regions..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all_regions">All Regions</SelectItem>
                  <SelectItem value="punjab">Punjab</SelectItem>
                  <SelectItem value="gujarat">Gujarat</SelectItem>
                  <SelectItem value="uttar pradesh">Uttar Pradesh</SelectItem>
                  <SelectItem value="maharashtra">Maharashtra</SelectItem>
                  <SelectItem value="haryana">Haryana</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Category</label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger data-testid="select-category">
                  <SelectValue placeholder="All categories..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all_categories">All Categories</SelectItem>
                  <SelectItem value="fertilizer">Fertilizers</SelectItem>
                  <SelectItem value="pest-control">Pest Control</SelectItem>
                  <SelectItem value="seeds">Seeds</SelectItem>
                  <SelectItem value="irrigation">Irrigation</SelectItem>
                  <SelectItem value="general">General</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Dialog open={showSubmitTip} onOpenChange={setShowSubmitTip}>
                <DialogTrigger asChild>
                  <Button className="w-full" data-testid="button-submit-tip">
                    <Plus className="h-4 w-4 mr-2" />
                    Share Your Tip
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Share Your Agricultural Tip</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <Textarea
                      placeholder="Share your farming tip or advice..."
                      value={tipForm.tipText}
                      onChange={(e) => setTipForm(prev => ({...prev, tipText: e.target.value}))}
                      rows={4}
                      data-testid="textarea-tip"
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <Select value={tipForm.category} onValueChange={(value) => setTipForm(prev => ({...prev, category: value}))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="fertilizer">Fertilizers</SelectItem>
                          <SelectItem value="pest-control">Pest Control</SelectItem>
                          <SelectItem value="seeds">Seeds</SelectItem>
                          <SelectItem value="irrigation">Irrigation</SelectItem>
                          <SelectItem value="general">General</SelectItem>
                        </SelectContent>
                      </Select>
                      <Input
                        placeholder="Region (e.g., Punjab)"
                        value={tipForm.region}
                        onChange={(e) => setTipForm(prev => ({...prev, region: e.target.value}))}
                      />
                    </div>
                    <Input
                      placeholder="Crop type (optional)"
                      value={tipForm.cropType}
                      onChange={(e) => setTipForm(prev => ({...prev, cropType: e.target.value}))}
                    />
                    <div className="flex gap-2">
                      <Button
                        onClick={() => setShowSubmitTip(false)}
                        variant="outline"
                      >
                        Cancel
                      </Button>
                      <Button
                        onClick={() => {
                          // Would submit tip here
                          setShowSubmitTip(false);
                        }}
                      >
                        Submit Tip
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="tips" data-testid="tab-tips">Community Tips</TabsTrigger>
          <TabsTrigger value="experts" data-testid="tab-experts">Top Experts</TabsTrigger>
        </TabsList>

        <TabsContent value="tips" className="space-y-4">
          {tipsLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading community tips...</p>
            </div>
          ) : (
            <div className="space-y-4">
              {tips?.map((tip) => (
                <TipCard key={tip.id} tip={tip} />
              ))}
              {tips?.length === 0 && (
                <div className="text-center py-12">
                  <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No tips found for the selected filters.</p>
                  <p className="text-sm text-gray-500 mt-2">Try adjusting your region or category filters.</p>
                </div>
              )}
            </div>
          )}
        </TabsContent>

        <TabsContent value="experts" className="space-y-4">
          {shopkeepersLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading expert profiles...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {shopkeepers?.map((shopkeeper) => (
                <ShopkeeperCard key={shopkeeper.id} shopkeeper={shopkeeper} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}