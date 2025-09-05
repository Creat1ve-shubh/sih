import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Camera, X, Image, Zap, Upload } from "lucide-react";
import { useCamera } from "@/hooks/use-camera";
import { analyzeDiseaseImage } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import LoadingOverlay from "@/components/loading-overlay";

interface CameraModalProps {
  isOpen: boolean;
  onClose: () => void;
  sessionId: string;
}

export default function CameraModal({ isOpen, onClose, sessionId }: CameraModalProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const { toast } = useToast();
  
  const {
    isActive,
    isSupported,
    videoRef,
    startCamera,
    stopCamera,
    captureImage,
    error: cameraError
  } = useCamera();

  const handleStartCamera = async () => {
    if (!isSupported) {
      toast({
        title: "Camera not supported",
        description: "Camera is not supported in your browser.",
        variant: "destructive"
      });
      return;
    }

    await startCamera();
  };

  const handleCaptureImage = async () => {
    try {
      const imageFile = await captureImage();
      if (imageFile) {
        setIsAnalyzing(true);
        stopCamera();
        
        const result = await analyzeDiseaseImage(sessionId, imageFile);
        setAnalysisResult(result.result);
        
        toast({
          title: "Analysis complete",
          description: `Disease detected: ${result.result.disease}`,
        });
      }
    } catch (error) {
      toast({
        title: "Analysis failed", 
        description: "Failed to analyze image. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast({
        title: "Invalid file",
        description: "Please select an image file.",
        variant: "destructive"
      });
      return;
    }

    try {
      setIsAnalyzing(true);
      const result = await analyzeDiseaseImage(sessionId, file);
      setAnalysisResult(result.result);
      
      toast({
        title: "Analysis complete",
        description: `Disease detected: ${result.result.disease}`,
      });
    } catch (error) {
      toast({
        title: "Analysis failed",
        description: "Failed to analyze image. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsAnalyzing(false);
      event.target.value = ''; // Reset file input
    }
  };

  const handleClose = () => {
    stopCamera();
    setAnalysisResult(null);
    onClose();
  };

  const resetAnalysis = () => {
    setAnalysisResult(null);
  };

  if (cameraError) {
    toast({
      title: "Camera error",
      description: cameraError,
      variant: "destructive"
    });
  }

  return (
    <>
      <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
        <DialogContent className="max-w-md mx-auto h-[90vh] flex flex-col p-0">
          {/* Header */}
          <DialogHeader className="bg-primary text-primary-foreground px-4 py-4 flex-shrink-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Camera className="w-6 h-6" />
                <div>
                  <DialogTitle className="text-lg font-semibold">Crop Disease Detection</DialogTitle>
                  <p className="text-xs opacity-90">Take photo or upload image</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleClose}
                className="text-primary-foreground hover:bg-primary-foreground/20"
                data-testid="close-camera-modal"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </DialogHeader>

          {/* Content */}
          <div className="flex-1 p-4 overflow-auto">
            {analysisResult ? (
              // Analysis Results
              <div className="space-y-4">
                <div className="bg-card border border-border rounded-lg p-4">
                  <h3 className="font-semibold text-lg mb-2">Analysis Results</h3>
                  
                  <div className="space-y-3">
                    <div>
                      <span className="font-medium">Disease: </span>
                      <span className={`font-semibold ${
                        analysisResult.disease === 'healthy' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {analysisResult.disease}
                      </span>
                    </div>
                    
                    <div>
                      <span className="font-medium">Confidence: </span>
                      <span className="font-semibold">
                        {Math.round(analysisResult.confidence * 100)}%
                      </span>
                    </div>
                    
                    <div>
                      <span className="font-medium">Severity: </span>
                      <span className={`font-semibold capitalize ${
                        analysisResult.severity === 'low' ? 'text-green-600' :
                        analysisResult.severity === 'medium' ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {analysisResult.severity}
                      </span>
                    </div>

                    {analysisResult.symptoms.length > 0 && (
                      <div>
                        <span className="font-medium">Symptoms:</span>
                        <ul className="list-disc list-inside text-sm mt-1 space-y-1">
                          {analysisResult.symptoms.map((symptom: string, index: number) => (
                            <li key={index}>{symptom}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {analysisResult.treatment.length > 0 && (
                      <div>
                        <span className="font-medium">Treatment:</span>
                        <ul className="list-disc list-inside text-sm mt-1 space-y-1">
                          {analysisResult.treatment.map((treatment: string, index: number) => (
                            <li key={index}>{treatment}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {analysisResult.prevention.length > 0 && (
                      <div>
                        <span className="font-medium">Prevention:</span>
                        <ul className="list-disc list-inside text-sm mt-1 space-y-1">
                          {analysisResult.prevention.map((prevention: string, index: number) => (
                            <li key={index}>{prevention}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                <Button 
                  onClick={resetAnalysis} 
                  className="w-full"
                  data-testid="analyze-another-button"
                >
                  Analyze Another Image
                </Button>
              </div>
            ) : (
              // Camera Interface
              <div className="space-y-4">
                {/* Camera Preview */}
                <div className="bg-muted rounded-xl h-64 flex items-center justify-center relative overflow-hidden">
                  {isActive ? (
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      className="w-full h-full object-cover"
                      data-testid="camera-preview"
                    />
                  ) : (
                    <div className="text-center text-muted-foreground">
                      <Camera className="w-12 h-12 mx-auto mb-2" />
                      <p className="text-sm">Camera preview will appear here</p>
                    </div>
                  )}
                </div>

                {/* Camera Controls */}
                {isActive ? (
                  <div className="flex items-center justify-center space-x-6">
                    <Button
                      variant="outline"
                      size="icon"
                      className="w-12 h-12 rounded-full"
                      data-testid="flash-toggle"
                    >
                      <Zap className="w-5 h-5" />
                    </Button>
                    
                    <Button
                      onClick={handleCaptureImage}
                      size="lg"
                      className="w-16 h-16 rounded-full border-4 border-white"
                      data-testid="capture-button"
                    >
                      <Camera className="w-6 h-6" />
                    </Button>
                    
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="file-upload"
                      data-testid="file-input"
                    />
                    <label htmlFor="file-upload">
                      <Button
                        variant="outline"
                        size="icon"
                        className="w-12 h-12 rounded-full"
                        asChild
                        data-testid="gallery-button"
                      >
                        <span>
                          <Image className="w-5 h-5" />
                        </span>
                      </Button>
                    </label>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Button
                      onClick={handleStartCamera}
                      className="w-full"
                      data-testid="start-camera-button"
                    >
                      <Camera className="w-5 h-5 mr-2" />
                      Start Camera
                    </Button>
                    
                    <div className="text-center text-sm text-muted-foreground">or</div>
                    
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="file-upload-alt"
                    />
                    <label htmlFor="file-upload-alt">
                      <Button
                        variant="outline"
                        className="w-full"
                        asChild
                        data-testid="upload-button"
                      >
                        <span>
                          <Upload className="w-5 h-5 mr-2" />
                          Upload from Gallery
                        </span>
                      </Button>
                    </label>
                  </div>
                )}

                {/* Instructions */}
                <div className="bg-card border border-border rounded-lg p-4">
                  <h4 className="font-medium text-foreground mb-2">Tips for best results:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Ensure good lighting</li>
                    <li>• Focus on affected plant parts</li>
                    <li>• Take multiple angles if needed</li>
                    <li>• Include leaves, stems, or fruits</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      <LoadingOverlay 
        isVisible={isAnalyzing}
        message="Analyzing image"
        subMessage="Please wait while we identify diseases..."
      />
    </>
  );
}
