import { useState } from "react";
import { Mic, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useSpeech } from "@/hooks/use-speech";
import { sendChatMessage } from "@/lib/api";
import { useQueryClient } from "@tanstack/react-query";

interface FloatingVoiceButtonProps {
  sessionId: string;
}

export default function FloatingVoiceButton({ sessionId }: FloatingVoiceButtonProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { isRecording, isSupported, startRecording, stopRecording, error } = useSpeech();

  const handleVoiceAction = async () => {
    if (!sessionId) {
      toast({
        title: "Error",
        description: "Session not initialized. Please refresh the page.",
        variant: "destructive"
      });
      return;
    }

    if (isRecording) {
      // Stop recording and process
      setIsProcessing(true);
      try {
        const transcription = await stopRecording();
        if (transcription) {
          // Send transcribed text as chat message
          await sendChatMessage(sessionId, transcription, "hi");
          
          // Invalidate chat cache to refresh messages
          queryClient.invalidateQueries({ queryKey: ["/api/chat", sessionId] });
          
          toast({
            title: "Voice message sent",
            description: "Your voice message has been processed and sent."
          });
        }
      } catch (err) {
        toast({
          title: "Voice processing failed",
          description: "Failed to process voice message. Please try again.",
          variant: "destructive"
        });
      } finally {
        setIsProcessing(false);
      }
    } else {
      // Start recording
      if (!isSupported) {
        toast({
          title: "Not supported",
          description: "Voice recording is not supported in your browser.",
          variant: "destructive"
        });
        return;
      }

      try {
        await startRecording();
        toast({
          title: "Recording started",
          description: "Speak your question. Tap the button again to send."
        });
      } catch (err) {
        toast({
          title: "Recording failed",
          description: "Failed to start recording. Please check microphone permissions.",
          variant: "destructive"
        });
      }
    }
  };

  if (error) {
    toast({
      title: "Voice error",
      description: error,
      variant: "destructive"
    });
  }

  return (
    <Button
      data-testid="floating-voice-button"
      onClick={handleVoiceAction}
      disabled={isProcessing}
      className={`floating-action w-16 h-16 rounded-full shadow-lg transition-all ${
        isRecording 
          ? "bg-destructive hover:bg-destructive/90 pulse-animation" 
          : "bg-primary hover:bg-primary/90"
      } ${!isRecording && !isProcessing ? "pulse-animation" : ""}`}
    >
      {isProcessing ? (
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white" />
      ) : isRecording ? (
        <Square className="w-6 h-6" />
      ) : (
        <Mic className="w-6 h-6" />
      )}
    </Button>
  );
}
