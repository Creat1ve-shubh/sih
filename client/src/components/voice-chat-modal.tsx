import { useState, useEffect, useRef } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Mic, Send, Square, X, Bot, User } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getChatHistory, sendChatMessage } from "@/lib/api";
import { useSpeech } from "@/hooks/use-speech";
import { useToast } from "@/hooks/use-toast";

interface VoiceChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  sessionId: string;
}

export default function VoiceChatModal({ isOpen, onClose, sessionId }: VoiceChatModalProps) {
  const [inputText, setInputText] = useState("");
  const [language, setLanguage] = useState("en");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const { isRecording, isSupported, startRecording, stopRecording, error: speechError } = useSpeech();

  // Fetch chat history
  const { data: messages = [], isLoading } = useQuery({
    queryKey: ["/api/chat", sessionId],
    queryFn: () => getChatHistory(sessionId),
    enabled: isOpen && !!sessionId
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: (content: string) => sendChatMessage(sessionId, content, language),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/chat", sessionId] });
      setInputText("");
    },
    onError: () => {
      toast({
        title: "Failed to send message",
        description: "Please try again.",
        variant: "destructive"
      });
    }
  });

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Handle speech error
  useEffect(() => {
    if (speechError) {
      toast({
        title: "Voice error",
        description: speechError,
        variant: "destructive"
      });
    }
  }, [speechError, toast]);

  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    sendMessageMutation.mutate(inputText.trim());
  };

  const handleVoiceToggle = async () => {
    if (isRecording) {
      const transcription = await stopRecording();
      if (transcription) {
        setInputText(transcription);
      }
    } else {
      await startRecording();
    }
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === "en" ? "hi" : "en");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-auto h-[90vh] flex flex-col p-0">
        {/* Header */}
        <DialogHeader className="bg-primary text-primary-foreground px-4 py-4 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Bot className="w-6 h-6" />
              <div>
                <DialogTitle className="text-lg font-semibold">KrishiMitra Assistant</DialogTitle>
                <p className="text-xs opacity-90">Voice & Text Chat</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleLanguage}
                className="text-primary-foreground hover:bg-primary-foreground/20"
                data-testid="language-toggle"
              >
                {language === "hi" ? "हिं" : "EN"}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="text-primary-foreground hover:bg-primary-foreground/20"
                data-testid="close-chat-modal"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </DialogHeader>

        {/* Messages */}
        <ScrollArea className="flex-1 p-4">
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
            </div>
          ) : (
            <div className="space-y-4">
              {messages.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <Bot className="w-12 h-12 mx-auto mb-4 text-primary" />
                  <p className="text-sm">
                    {language === "hi" 
                      ? "नमस्ते! मैं आपकी खेती में मदद करने के लिए यहाँ हूँ।"
                      : "Hello! I'm here to help with your farming questions."
                    }
                  </p>
                </div>
              )}
              
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-start space-x-3 ${
                    message.role === "user" ? "justify-end" : ""
                  }`}
                >
                  {message.role === "assistant" && (
                    <div className="bg-primary rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-primary-foreground" />
                    </div>
                  )}
                  
                  <div
                    className={`rounded-2xl px-4 py-3 max-w-[80%] ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground rounded-tr-md"
                        : "bg-muted text-foreground rounded-tl-md"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    <p className="text-xs opacity-70 mt-1">
                      {new Date(message.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                  
                  {message.role === "user" && (
                    <div className="bg-secondary rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-secondary-foreground" />
                    </div>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </ScrollArea>

        {/* Input */}
        <div className="p-4 border-t border-border flex-shrink-0">
          <div className="flex items-center space-x-2">
            <Button
              variant={isRecording ? "destructive" : "default"}
              size="icon"
              onClick={handleVoiceToggle}
              disabled={!isSupported}
              data-testid="voice-record-button"
              className="flex-shrink-0"
            >
              {isRecording ? <Square className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </Button>
            
            <Input
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={
                language === "hi" 
                  ? "अपना प्रश्न टाइप करें या आवाज़ का उपयोग करें..."
                  : "Type your question or use voice..."
              }
              onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              className="flex-1"
              data-testid="chat-input"
            />
            
            <Button
              onClick={handleSendMessage}
              disabled={!inputText.trim() || sendMessageMutation.isPending}
              size="icon"
              data-testid="send-message-button"
              className="flex-shrink-0"
            >
              {sendMessageMutation.isPending ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
              ) : (
                <Send className="w-5 h-5" />
              )}
            </Button>
          </div>

          {isRecording && (
            <div className="mt-3 flex items-center justify-center space-x-2 text-destructive">
              <div className="w-3 h-3 bg-destructive rounded-full animate-pulse" />
              <span className="text-sm font-medium">
                {language === "hi" ? "रिकॉर्डिंग... रुकने के लिए टैप करें" : "Recording... Tap to stop"}
              </span>
            </div>
          )}

          <div className="mt-2 text-center">
            <p className="text-xs text-muted-foreground">
              {language === "hi" 
                ? "हिंदी, अंग्रेजी और क्षेत्रीय भाषाओं का समर्थन"
                : "Supports Hindi, English, and regional languages"
              }
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
