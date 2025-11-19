import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Zap, Smartphone, Palette } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 bg-background">
      <div className="max-w-4xl w-full flex flex-col items-center gap-8">
        <div className="text-center space-y-4">
          <Badge variant="secondary" className="mb-4">
            Farcaster Mini App
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-primary">
            Welcome to Lapu
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A Farcaster Mini App built with Next.js, Tailwind CSS, and the
            Farcaster Mini App SDK.
          </p>
        </div>

        <div className="flex gap-4">
          <Link href="/miniapp">
            <Button size="lg">Launch Mini App</Button>
          </Link>
          <Link
            href="https://miniapps.farcaster.xyz/docs"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" size="lg">
              Documentation
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-8">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-col items-center gap-2">
              <Zap className="text-primary" size={32} />
              <h3 className="font-semibold text-lg">Fast Integration</h3>
            </CardHeader>
            <CardContent className="text-center text-muted-foreground">
              Quick and easy integration with the Farcaster ecosystem.
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-col items-center gap-2">
              <Smartphone className="text-primary" size={32} />
              <h3 className="font-semibold text-lg">Responsive Design</h3>
            </CardHeader>
            <CardContent className="text-center text-muted-foreground">
              Works seamlessly across all devices and screen sizes.
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-col items-center gap-2">
              <Palette className="text-primary" size={32} />
              <h3 className="font-semibold text-lg">Easy Customization</h3>
            </CardHeader>
            <CardContent className="text-center text-muted-foreground">
              Built with Tailwind CSS for flexible styling options.
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
