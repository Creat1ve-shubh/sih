import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Leaf, MapPin, TestTube, Beaker, Calendar, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react";

interface SoilHealthData {
  location: string;
  pH: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  organicMatter: number;
  moisture: number;
  soilType: string;
  lastTested: string;
}

interface FertilizerRecommendation {
  cropType: string;
  npkRatio: string;
  quantity: number;
  type: string;
  applicationMethod: string;
  timing: string;
  estimatedCost: number;
  reason: string;
}

interface SoilTestResult {
  id: string;
  location: string;
  testDate: string;
  soilHealth: SoilHealthData;
  recommendations: FertilizerRecommendation[];
  overallRating: 'poor' | 'fair' | 'good' | 'excellent';
}

const SoilHealthCard = ({ data }: { data: SoilHealthData }) => {
  const getpHColor = (pH: number) => {
    if (pH < 6.0) return "text-red-600";
    if (pH > 8.0) return "text-yellow-600";
    return "text-green-600";
  };

  const getNutrientLevel = (value: number, type: 'N' | 'P' | 'K') => {
    const thresholds = {
      N: { low: 200, high: 300 },
      P: { low: 15, high: 25 },
      K: { low: 150, high: 200 }
    };
    
    const threshold = thresholds[type];
    if (value < threshold.low) return { level: "Low", color: "text-red-600" };
    if (value > threshold.high) return { level: "High", color: "text-green-600" };
    return { level: "Medium", color: "text-yellow-600" };
  };

  return (
    <Card data-testid="soil-health-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TestTube className="h-5 w-5" />
          Soil Health Report
        </CardTitle>
        <CardDescription className="flex items-center gap-2">
          <MapPin className="h-4 w-4" />
          {data.location} • Last tested: {new Date(data.lastTested).toLocaleDateString()}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Soil Type and pH */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Soil Type</div>
            <div className="text-lg font-semibold capitalize" data-testid="soil-type">
              {data.soilType}
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-600 dark:text-gray-400">pH Level</div>
            <div className={`text-lg font-semibold ${getpHColor(data.pH)}`} data-testid="soil-ph">
              {data.pH.toFixed(1)}
            </div>
          </div>
        </div>

        {/* NPK Levels */}
        <div>
          <h4 className="text-sm font-medium mb-3">Nutrient Levels (kg/hectare)</h4>
          <div className="space-y-3">
            {[
              { name: 'Nitrogen (N)', value: data.nitrogen, type: 'N' as const },
              { name: 'Phosphorus (P)', value: data.phosphorus, type: 'P' as const },
              { name: 'Potassium (K)', value: data.potassium, type: 'K' as const }
            ].map(({ name, value, type }) => {
              const nutrientLevel = getNutrientLevel(value, type);
              return (
                <div key={name} className="flex justify-between items-center">
                  <span className="text-sm">{name}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-medium" data-testid={`nutrient-${type.toLowerCase()}`}>
                      {value}
                    </span>
                    <Badge variant={nutrientLevel.level === 'High' ? 'default' : nutrientLevel.level === 'Medium' ? 'secondary' : 'destructive'}>
                      {nutrientLevel.level}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Organic Matter and Moisture */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Organic Matter</div>
            <div className="flex items-center gap-2">
              <div className="text-lg font-semibold" data-testid="organic-matter">
                {data.organicMatter.toFixed(1)}%
              </div>
              {data.organicMatter < 2.0 && (
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
              )}
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Moisture</div>
            <div className="text-lg font-semibold" data-testid="soil-moisture">
              {data.moisture.toFixed(1)}%
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const FertilizerRecommendations = ({ recommendations, rating }: { recommendations: FertilizerRecommendation[]; rating: string }) => {
  const getRatingColor = (rating: string) => {
    switch (rating) {
      case 'excellent': return 'text-green-600';
      case 'good': return 'text-blue-600';
      case 'fair': return 'text-yellow-600';
      case 'poor': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getRatingIcon = (rating: string) => {
    switch (rating) {
      case 'excellent':
      case 'good':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'fair':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />;
      case 'poor':
        return <AlertTriangle className="h-5 w-5 text-red-600" />;
      default:
        return null;
    }
  };

  return (
    <Card data-testid="fertilizer-recommendations">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Beaker className="h-5 w-5" />
          Fertilizer Recommendations
        </CardTitle>
        <div className="flex items-center gap-2">
          {getRatingIcon(rating)}
          <span className={`text-sm font-medium capitalize ${getRatingColor(rating)}`}>
            Overall Soil Health: {rating}
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recommendations.map((rec, index) => (
            <Card key={index} className="border-l-4 border-l-green-500" data-testid={`recommendation-${index}`}>
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-base">{rec.cropType}</CardTitle>
                    <CardDescription className="flex items-center gap-4 mt-1">
                      <span>NPK: {rec.npkRatio}</span>
                      <span>Quantity: {rec.quantity} kg/ha</span>
                      <Badge variant="outline" className="capitalize">
                        {rec.type}
                      </Badge>
                    </CardDescription>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-green-600">
                      ₹{rec.estimatedCost}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">per hectare</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="font-medium">Application:</span> {rec.applicationMethod}
                  </div>
                  <div>
                    <span className="font-medium">Timing:</span> {rec.timing}
                  </div>
                  <div className="text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-800 p-2 rounded">
                    <span className="font-medium">Why:</span> {rec.reason}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default function SoilPage() {
  const [location, setLocation] = useState("Delhi");
  const [cropType, setCropType] = useState("wheat");

  const { data: soilTest, isLoading, refetch } = useQuery<SoilTestResult>({
    queryKey: ['/api/soil/test', location, cropType],
    queryFn: async () => {
      const response = await fetch(`/api/soil/test?location=${location}&cropType=${cropType}`);
      if (!response.ok) throw new Error('Failed to fetch soil test data');
      return response.json();
    }
  });

  const handleAnalyze = () => {
    refetch();
  };

  if (isLoading) {
    return (
      <div className="container mx-auto p-4 max-w-4xl">
        <div className="space-y-4">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
          <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
          <div className="h-96 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 max-w-4xl space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold flex items-center justify-center gap-2" data-testid="page-title">
          <Leaf className="h-8 w-8 text-green-600" />
          Soil Health & Fertilizer Guide
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Get detailed soil analysis and personalized fertilizer recommendations
        </p>
      </div>

      {/* Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Test Parameters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Location</label>
              <Input
                data-testid="input-location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter location..."
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Crop Type</label>
              <Select value={cropType} onValueChange={setCropType}>
                <SelectTrigger data-testid="select-crop-type">
                  <SelectValue placeholder="Select crop" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="wheat">Wheat</SelectItem>
                  <SelectItem value="rice">Rice</SelectItem>
                  <SelectItem value="corn">Corn</SelectItem>
                  <SelectItem value="cotton">Cotton</SelectItem>
                  <SelectItem value="sugarcane">Sugarcane</SelectItem>
                  <SelectItem value="potato">Potato</SelectItem>
                  <SelectItem value="tomato">Tomato</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button 
                onClick={handleAnalyze} 
                className="w-full"
                data-testid="button-analyze-soil"
                disabled={isLoading}
              >
                <TestTube className="h-4 w-4 mr-2" />
                {isLoading ? 'Analyzing...' : 'Analyze Soil'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {soilTest && (
        <>
          {/* Soil Health Data */}
          <SoilHealthCard data={soilTest.soilHealth} />
          
          {/* Fertilizer Recommendations */}
          <FertilizerRecommendations 
            recommendations={soilTest.recommendations} 
            rating={soilTest.overallRating}
          />
        </>
      )}
    </div>
  );
}