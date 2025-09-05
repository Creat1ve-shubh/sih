import { useState } from "react";
import VoiceChatModal from "@/components/voice-chat-modal";

export default function Chat() {
  const [sessionId] = useState(() => localStorage.getItem("krishimitra_session") || "");

  return (
    <div className="h-screen">
      <VoiceChatModal
        isOpen={true}
        onClose={() => {}}
        sessionId={sessionId}
      />
    </div>
  );
}
