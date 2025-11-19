import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

export default function NoMiniApp() {
  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-background">
      <Card className="max-w-md w-full">
        <CardHeader className="flex flex-col items-center gap-2">
          <AlertCircle className="text-destructive" size={40} />
          <h2 className="font-bold text-xl text-center">
            Mini App Not Available
          </h2>
        </CardHeader>
        <CardContent className="text-center text-muted-foreground">
          <p>
            This app is designed to run within Farcaster. Please open it in
            Warpcast or another Farcaster client.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
