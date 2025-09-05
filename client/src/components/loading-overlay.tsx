interface LoadingOverlayProps {
  isVisible: boolean;
  message?: string;
  subMessage?: string;
}

export default function LoadingOverlay({ 
  isVisible, 
  message = "Loading",
  subMessage = "Please wait"
}: LoadingOverlayProps) {
  if (!isVisible) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
      data-testid="loading-overlay"
    >
      <div className="bg-card rounded-xl p-6 text-center max-w-xs mx-4 shadow-lg">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
        <p className="font-medium text-foreground">{message}</p>
        <p className="text-sm text-muted-foreground mt-1 loading-dots">{subMessage}</p>
      </div>
    </div>
  );
}
