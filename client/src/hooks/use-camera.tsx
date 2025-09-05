import { useState, useRef, useCallback } from "react";

export interface UseCameraReturn {
  isActive: boolean;
  isSupported: boolean;
  videoRef: React.RefObject<HTMLVideoElement>;
  startCamera: () => Promise<void>;
  stopCamera: () => void;
  captureImage: () => Promise<File | null>;
  error: string | null;
}

export function useCamera(): UseCameraReturn {
  const [isActive, setIsActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const isSupported = typeof navigator !== "undefined" && 
    "mediaDevices" in navigator && 
    "getUserMedia" in navigator.mediaDevices;

  const startCamera = useCallback(async () => {
    if (!isSupported) {
      setError("Camera is not supported in this browser");
      return;
    }

    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "environment", // Use back camera on mobile
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      });

      streamRef.current = stream;
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      
      setIsActive(true);
    } catch (err) {
      console.error("Error starting camera:", err);
      setError("Failed to start camera. Please check camera permissions.");
    }
  }, [isSupported]);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    
    setIsActive(false);
  }, []);

  const captureImage = useCallback(async (): Promise<File | null> => {
    if (!videoRef.current || !isActive) {
      setError("Camera is not active");
      return null;
    }

    try {
      const video = videoRef.current;
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");

      if (!context) {
        setError("Failed to create canvas context");
        return null;
      }

      // Set canvas dimensions to match video
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      // Draw the video frame to canvas
      context.drawImage(video, 0, 0, canvas.width, canvas.height);

      // Convert canvas to blob
      return new Promise((resolve) => {
        canvas.toBlob((blob) => {
          if (blob) {
            const file = new File([blob], `crop-image-${Date.now()}.jpg`, {
              type: "image/jpeg"
            });
            resolve(file);
          } else {
            setError("Failed to capture image");
            resolve(null);
          }
        }, "image/jpeg", 0.8);
      });
    } catch (err) {
      console.error("Error capturing image:", err);
      setError("Failed to capture image");
      return null;
    }
  }, [isActive]);

  return {
    isActive,
    isSupported,
    videoRef,
    startCamera,
    stopCamera,
    captureImage,
    error
  };
}
