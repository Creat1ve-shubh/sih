import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { 
  Bug, 
  Search, 
  Camera, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  MapPin,
  Leaf,
  ShieldAlert,
  DollarSign,
  Calendar
} from "lucide-react";
import CameraModal from "@/components/camera-modal";

interface PestDiseaseData {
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
}

interface TreatmentOption {
  method: 'organic' | 'chemical' | 'biological' | 'cultural';
  name: string;
  description: string;
  dosage?: string;
  frequency: string;
  cost: number;
  effectiveness: number;
  safetyPeriod?: string;
}

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case 'critical': return 'text-red-600 bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800';
    case 'high': return 'text-orange-600 bg-orange-50 border-orange-200 dark:bg-orange-900/20 dark:border-orange-800';
    case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-800';
    case 'low': return 'text-green-600 bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800';
    default: return 'text-gray-600 bg-gray-50 border-gray-200 dark:bg-gray-900/20 dark:border-gray-800';
  }
};

const getSeverityIcon = (severity: string) => {
  switch (severity) {
    case 'critical':
    case 'high':
      return <ShieldAlert className="h-4 w-4" />;
    case 'medium':
      return <AlertTriangle className="h-4 w-4" />;
    case 'low':
      return <CheckCircle className="h-4 w-4" />;
    default:
      return <Bug className="h-4 w-4" />;
  }
};

const PestDiseaseCard = ({ data }: { data: PestDiseaseData }) => {
  const [selectedTreatment, setSelectedTreatment] = useState(0);

  return (
    <Card className="w-full" data-testid={`pest-disease-${data.id}`}>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Bug className="h-5 w-5" />
              {data.name}
            </CardTitle>
            <CardDescription className="flex items-center gap-2 mt-2">
              <Badge variant={data.type === 'disease' ? 'destructive' : data.type === 'pest' ? 'secondary' : 'outline'}>
                {data.type}
              </Badge>
              <span>Affects: {data.cropTypes.join(', ')}</span>
            </CardDescription>
          </div>
          <Alert className={`w-fit ${getSeverityColor(data.severity)}`}>
            <div className="flex items-center gap-2">
              {getSeverityIcon(data.severity)}
              <span className="text-xs font-medium uppercase">{data.severity}</span>
            </div>
          </Alert>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Symptoms */}
        <div>
          <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4" />
            Symptoms
          </h4>
          <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
            {data.symptoms.map((symptom, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-red-500 mt-1">•</span>
                {symptom}
              </li>
            ))}
          </ul>
        </div>

        {/* Causes */}
        <div>
          <h4 className="font-medium text-sm mb-2">Causes</h4>
          <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
            {data.causes.map((cause, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">•</span>
                {cause}
              </li>
            ))}
          </ul>
        </div>

        {/* Treatment Options */}
        {data.treatment.length > 0 && (
          <div>
            <h4 className="font-medium text-sm mb-3 flex items-center gap-2">
              <Leaf className="h-4 w-4" />
              Treatment Options
            </h4>
            
            {/* Treatment Selector */}
            {data.treatment.length > 1 && (
              <div className="flex gap-1 mb-3">
                {data.treatment.map((treatment, index) => (
                  <Button
                    key={index}
                    variant={selectedTreatment === index ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedTreatment(index)}
                    className="capitalize"
                    data-testid={`treatment-option-${index}`}
                  >
                    {treatment.method}
                  </Button>
                ))}
              </div>
            )}

            {/* Selected Treatment Details */}
            <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
              <CardContent className="pt-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h5 className="font-medium text-blue-900 dark:text-blue-100">
                        {data.treatment[selectedTreatment].name}
                      </h5>
                      <p className="text-sm text-blue-700 dark:text-blue-200 mt-1">
                        {data.treatment[selectedTreatment].description}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-green-600">
                        <DollarSign className="h-4 w-4" />
                        <span className="font-medium">₹{data.treatment[selectedTreatment].cost}</span>
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">
                        Effectiveness: {data.treatment[selectedTreatment].effectiveness}/5
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    {data.treatment[selectedTreatment].dosage && (
                      <div>
                        <span className="font-medium">Dosage: </span>
                        {data.treatment[selectedTreatment].dosage}
                      </div>
                    )}
                    <div>
                      <span className="font-medium">Frequency: </span>
                      {data.treatment[selectedTreatment].frequency}
                    </div>
                    {data.treatment[selectedTreatment].safetyPeriod && (
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span className="font-medium">Safety Period: </span>
                        {data.treatment[selectedTreatment].safetyPeriod} days before harvest
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Prevention */}
        <div>
          <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
            <CheckCircle className="h-4 w-4" />
            Prevention
          </h4>
          <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
            {data.prevention.map((measure, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-green-500 mt-1">•</span>
                {measure}
              </li>
            ))}
          </ul>
        </div>

        {/* Seasonal Info */}
        <div className="flex gap-4 text-sm text-gray-600 dark:text-gray-400">
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>Season: {data.seasonality.join(', ')}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            <span>Regions: {data.regions.join(', ')}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default function PestDiseasePage() {
  const [activeTab, setActiveTab] = useState("search");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("");
  const [selectedCrop, setSelectedCrop] = useState("");
  const [showCamera, setShowCamera] = useState(false);
  const [sessionId] = useState(() => localStorage.getItem("krishimitra_session") || "");

  const { data: searchResults, isLoading: searchLoading } = useQuery<PestDiseaseData[]>({
    queryKey: ['/api/pest-disease/search', searchQuery],
    queryFn: async () => {
      if (!searchQuery.trim()) return [];
      const response = await fetch(`/api/pest-disease/search?q=${encodeURIComponent(searchQuery)}`);
      if (!response.ok) throw new Error('Failed to search');
      return response.json();
    },
    enabled: searchQuery.trim().length > 2
  });

  const { data: cropResults } = useQuery<PestDiseaseData[]>({
    queryKey: ['/api/pest-disease/crop', selectedCrop],
    queryFn: async () => {
      const response = await fetch(`/api/pest-disease/crop/${selectedCrop}`);
      if (!response.ok) throw new Error('Failed to fetch crop data');
      return response.json();
    },
    enabled: !!selectedCrop
  });

  const { data: regionResults } = useQuery<PestDiseaseData[]>({
    queryKey: ['/api/pest-disease/region', selectedRegion],
    queryFn: async () => {
      const response = await fetch(`/api/pest-disease/region/${selectedRegion}`);
      if (!response.ok) throw new Error('Failed to fetch region data');
      return response.json();
    },
    enabled: !!selectedRegion
  });

  return (
    <div className="container mx-auto p-4 max-w-4xl space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold flex items-center justify-center gap-2" data-testid="page-title">
          <Bug className="h-8 w-8 text-red-600" />
          Pest & Disease Management
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Identify, prevent, and treat crop pests and diseases effectively
        </p>
      </div>

      {/* Camera Detection Button */}
      <div className="flex justify-center">
        <Button 
          onClick={() => setShowCamera(true)}
          size="lg"
          className="flex items-center gap-2"
          data-testid="button-camera-detect"
        >
          <Camera className="h-5 w-5" />
          Scan Crop for Issues
        </Button>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="search" data-testid="tab-search">Search</TabsTrigger>
          <TabsTrigger value="crop" data-testid="tab-crop">By Crop</TabsTrigger>
          <TabsTrigger value="region" data-testid="tab-region">By Region</TabsTrigger>
        </TabsList>

        <TabsContent value="search" className="space-y-4">
          <div className="flex gap-2">
            <div className="flex-1">
              <Input
                data-testid="input-search"
                placeholder="Search for pest, disease, or symptoms..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="outline" size="icon">
              <Search className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="space-y-4">
            {searchLoading && (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
                <p className="mt-2 text-sm text-gray-600">Searching...</p>
              </div>
            )}
            {searchResults?.map((pestDisease) => (
              <PestDiseaseCard key={pestDisease.id} data={pestDisease} />
            ))}
            {searchQuery.trim().length > 2 && !searchLoading && searchResults?.length === 0 && (
              <Alert>
                <Search className="h-4 w-4" />
                <AlertTitle>No Results Found</AlertTitle>
                <AlertDescription>
                  No pest or disease information found for "{searchQuery}". Try different keywords.
                </AlertDescription>
              </Alert>
            )}
          </div>
        </TabsContent>

        <TabsContent value="crop" className="space-y-4">
          <Select value={selectedCrop} onValueChange={setSelectedCrop}>
            <SelectTrigger data-testid="select-crop">
              <SelectValue placeholder="Select a crop type..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="wheat">Wheat</SelectItem>
              <SelectItem value="rice">Rice</SelectItem>
              <SelectItem value="corn">Corn</SelectItem>
              <SelectItem value="cotton">Cotton</SelectItem>
              <SelectItem value="tomato">Tomato</SelectItem>
              <SelectItem value="potato">Potato</SelectItem>
              <SelectItem value="sugarcane">Sugarcane</SelectItem>
            </SelectContent>
          </Select>

          <div className="space-y-4">
            {cropResults?.map((pestDisease) => (
              <PestDiseaseCard key={pestDisease.id} data={pestDisease} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="region" className="space-y-4">
          <Select value={selectedRegion} onValueChange={setSelectedRegion}>
            <SelectTrigger data-testid="select-region">
              <SelectValue placeholder="Select your region..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="punjab">Punjab</SelectItem>
              <SelectItem value="haryana">Haryana</SelectItem>
              <SelectItem value="uttar pradesh">Uttar Pradesh</SelectItem>
              <SelectItem value="maharashtra">Maharashtra</SelectItem>
              <SelectItem value="gujarat">Gujarat</SelectItem>
              <SelectItem value="karnataka">Karnataka</SelectItem>
              <SelectItem value="tamil nadu">Tamil Nadu</SelectItem>
              <SelectItem value="west bengal">West Bengal</SelectItem>
            </SelectContent>
          </Select>

          <div className="space-y-4">
            {regionResults?.map((pestDisease) => (
              <PestDiseaseCard key={pestDisease.id} data={pestDisease} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Camera Modal */}
      {showCamera && (
        <CameraModal
          isOpen={showCamera}
          onClose={() => setShowCamera(false)}
          sessionId={sessionId}
        />
      )}
    </div>
  );
}