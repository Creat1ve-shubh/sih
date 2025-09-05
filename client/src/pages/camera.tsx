import { useState } from "react";
import CameraModal from "@/components/camera-modal";

export default function Camera() {
  const [sessionId] = useState(() => localStorage.getItem("krishimitra_session") || "");

  return (
    <div className="h-screen">
      <CameraModal
        isOpen={true}
        onClose={() => {}}
        sessionId={sessionId}
      />
    </div>
  );
}
