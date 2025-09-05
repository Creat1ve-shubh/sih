import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown, Minus, Sprout, ArrowLeft } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getMarketPrices, getMarketTrends } from "@/lib/api";
import { useLocation } from "wouter";

export default function Market() {
  const [selectedCrop, setSelectedCrop] = useState<string | null>(null);
  const [, setLocation] = useLocation();

  const { data: marketPrices = [], isLoading: pricesLoading } = useQuery({
    queryKey: ["/api/market/prices"],
    queryFn: () => getMarketPrices(),
  });

  const { data: trends } = useQuery({
    queryKey: ["/api/market/trends", selectedCrop],
    queryFn: () => getMarketTrends(selectedCrop!),
    enabled: !!selectedCrop,
  });

  const getTrendIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="w-4 h-4 text-green-600" />;
    if (change < 0) return <TrendingDown className="w-4 h-4 text-red-600" />;
    return <Minus className="w-4 h-4 text-gray-600" />;
  };

  const getTrendColor = (change: number) => {
    if (change > 0) return "text-green-600";
    if (change < 0) return "text-red-600";
    return "text-gray-600";
  };

  if (selectedCrop && trends) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="bg-primary text-primary-foreground px-4 py-3 shadow-lg">
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSelectedCrop(null)}
              className="text-primary-foreground hover:bg-primary-foreground/20"
              data-testid="back-to-market"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-lg font-bold">{selectedCrop} Trends</h1>
              <p className="text-xs opacity-90">Market Analysis & Predictions</p>
            </div>
          </div>
        </header>

        <div className="p-4 space-y-6">
          {/* Trend Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5" />
                <span>Market Trend</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Current Trend:</span>
                  <span className={`font-bold capitalize ${
                    trends.trend === 'up' ? 'text-green-600' :
                    trends.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    {trends.trend}
                  </span>
                </div>
                <div>
                  <span className="font-medium">Prediction:</span>
                  <p className="text-sm text-muted-foreground mt-1">{trends.prediction}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Price History Chart Placeholder */}
          <Card>
            <CardHeader>
              <CardTitle>Price History (30 Days)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-48 bg-muted rounded-lg flex items-center justify-center">
                <p className="text-muted-foreground text-sm">Price chart visualization would appear here</p>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-xs text-muted-foreground">Highest</p>
                  <p className="font-bold">₹{Math.max(...trends.prices.map(p => p.price))}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Lowest</p>
                  <p className="font-bold">₹{Math.min(...trends.prices.map(p => p.price))}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Price Points */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Prices</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {trends.prices.slice(-7).reverse().map((price, index) => (
                  <div key={index} className="flex items-center justify-between py-2 border-b border-border last:border-b-0">
                    <span className="text-sm">{new Date(price.date).toLocaleDateString()}</span>
                    <span className="font-medium">₹{price.price}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground px-4 py-3 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <TrendingUp className="w-6 h-6" />
            <div>
              <h1 className="text-lg font-bold">Market Prices</h1>
              <p className="text-xs opacity-90">Real-time commodity rates</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation("/")}
            className="text-primary-foreground hover:bg-primary-foreground/20"
            data-testid="back-to-home"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </div>
      </header>

      <div className="p-4">
        {pricesLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
          </div>
        ) : (
          <div className="space-y-3">
            {marketPrices.map((price, index) => (
              <Card 
                key={index} 
                className="cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => setSelectedCrop(price.crop)}
                data-testid={`market-price-${price.crop.toLowerCase()}`}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Sprout className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{price.crop}</p>
                        <p className="text-xs text-muted-foreground">{price.market}</p>
                        <p className="text-xs text-muted-foreground">{price.unit}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg text-foreground">₹{price.price}</p>
                      <div className="flex items-center space-x-1">
                        {getTrendIcon(price.change)}
                        <span className={`text-xs font-medium ${getTrendColor(price.change)}`}>
                          {price.changePercent}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {new Date(price.lastUpdated).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Market Tips */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-lg">Market Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <p>• Compare prices across different markets before selling</p>
              <p>• Monitor weather forecasts as they affect commodity prices</p>
              <p>• Consider storage costs when deciding optimal selling time</p>
              <p>• Track government procurement prices for reference</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
