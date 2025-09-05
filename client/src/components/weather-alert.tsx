import { useState } from "react";
import { CloudRain, X, AlertTriangle, Sun, Droplets } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { dismissWeatherAlert } from "@/lib/api";

interface WeatherAlert {
  id: string;
  type: string;
  severity: 'low' | 'medium' | 'high';
  title: string;
  description: string;
  validUntil: Date;
}

interface WeatherAlertProps {
  alert: WeatherAlert;
}

export default function WeatherAlert({ alert }: WeatherAlertProps) {
  const [isDismissed, setIsDismissed] = useState(false);
  const queryClient = useQueryClient();

  const dismissMutation = useMutation({
    mutationFn: () => dismissWeatherAlert(alert.id),
    onSuccess: () => {
      setIsDismissed(true);
      queryClient.invalidateQueries({ queryKey: ["/api/weather/alerts"] });
    }
  });

  if (isDismissed) return null;

  const getAlertIcon = () => {
    switch (alert.type) {
      case "heavy_rain":
        return <CloudRain className="w-5 h-5" />;
      case "heat_wave":
        return <Sun className="w-5 h-5" />;
      case "low_humidity":
        return <Droplets className="w-5 h-5" />;
      default:
        return <AlertTriangle className="w-5 h-5" />;
    }
  };

  const getAlertColor = () => {
    switch (alert.severity) {
      case "high":
        return "bg-destructive text-destructive-foreground";
      case "medium":
        return "bg-accent text-accent-foreground";
      case "low":
        return "bg-muted text-muted-foreground";
      default:
        return "bg-accent text-accent-foreground";
    }
  };

  return (
    <div 
      className={`mx-4 mt-4 rounded-lg shadow-sm p-3 ${getAlertColor()}`}
      data-testid={`weather-alert-${alert.type}`}
    >
      <div className="flex items-center space-x-2">
        {getAlertIcon()}
        <div className="flex-1">
          <p className="text-sm font-medium">{alert.title}</p>
          <p className="text-xs opacity-90 mt-1">{alert.description}</p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => dismissMutation.mutate()}
          disabled={dismissMutation.isPending}
          className="opacity-70 hover:opacity-100 p-1 h-auto w-auto"
          data-testid={`dismiss-alert-${alert.id}`}
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
