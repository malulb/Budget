import { useEffect, useState } from "react";
import { CloudOff, Wifi } from "lucide-react";

export function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (isOnline) {
    return null;
  }

  return (
    <div 
      className="fixed top-0 left-0 right-0 z-50 bg-muted/95 backdrop-blur-sm border-b border-border"
      data-testid="banner-offline"
    >
      <div className="container mx-auto px-4 py-2 flex items-center justify-center gap-2">
        <CloudOff className="w-4 h-4 text-muted-foreground" />
        <p className="text-xs font-medium text-muted-foreground">
          Working Offline
        </p>
      </div>
    </div>
  );
}
