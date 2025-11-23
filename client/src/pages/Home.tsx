import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TrendingUp, Rocket, Zap, Shield, ArrowRight } from "lucide-react";
import { Link } from "wouter";

interface HomeProps {
  onConnectWallet: () => void;
}

export default function Home({ onConnectWallet }: HomeProps) {
  return (
    <div className="min-h-screen">
      <section className="relative min-h-[600px] lg:min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-primary/10 -z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.3),rgba(255,255,255,0))] dark:bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.2),rgba(0,0,0,0))] -z-10" />
        
        <div className="container px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 text-center lg:text-left">
              <div className="space-y-4">
                <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                  The Future of
                  <span className="block text-primary mt-2">Token Trading</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0">
                  Launch, trade, and manage tokens with real-time charts and lightning-fast execution. All in one powerful platform.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  size="lg" 
                  className="text-lg px-8 py-6" 
                  onClick={onConnectWallet}
                  data-testid="button-hero-connect"
                >
                  Connect Wallet
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
                <Link href="/launch">
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="text-lg px-8 py-6 w-full sm:w-auto bg-background/50 backdrop-blur"
                    data-testid="button-hero-launch"
                  >
                    <Rocket className="h-5 w-5 mr-2" />
                    Launch Token
                  </Button>
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-8 pt-8">
                <div>
                  <div className="text-3xl font-bold tabular-nums">$2.4B+</div>
                  <div className="text-sm text-muted-foreground">Volume 24h</div>
                </div>
                <div>
                  <div className="text-3xl font-bold tabular-nums">150K+</div>
                  <div className="text-sm text-muted-foreground">Tokens</div>
                </div>
                <div>
                  <div className="text-3xl font-bold tabular-nums">1.2M+</div>
                  <div className="text-sm text-muted-foreground">Users</div>
                </div>
              </div>
            </div>

            <div className="hidden lg:block">
              <Card className="p-6 bg-card/50 backdrop-blur border-2 transform rotate-2 hover:rotate-0 transition-transform">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center">
                        <TrendingUp className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <div className="font-serif font-bold text-lg">PUMP</div>
                        <div className="text-sm text-muted-foreground">Pump Token</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold tabular-nums">$1.234</div>
                      <div className="text-green-600 dark:text-green-500 text-sm font-semibold">+24.5%</div>
                    </div>
                  </div>
                  <div className="h-24 bg-gradient-to-r from-green-500/20 to-primary/20 rounded-lg" />
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/30">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold mb-4">Why Choose PumpWallet?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to succeed in the token economy
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 mb-6">
                <Rocket className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-3">Launch in Minutes</h3>
              <p className="text-muted-foreground">
                Create and deploy your token with our intuitive wizard. No coding required.
              </p>
            </Card>

            <Card className="p-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 mb-6">
                <Zap className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-3">Real-Time Trading</h3>
              <p className="text-muted-foreground">
                Live price charts and instant execution. Never miss an opportunity.
              </p>
            </Card>

            <Card className="p-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 mb-6">
                <Shield className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-3">Secure & Trusted</h3>
              <p className="text-muted-foreground">
                Your assets are protected with industry-leading security measures.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="font-serif text-4xl md:text-5xl font-bold">
              Ready to Start Trading?
            </h2>
            <p className="text-xl text-muted-foreground">
              Join thousands of traders and creators on the fastest-growing token platform
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="text-lg px-8 py-6"
                onClick={onConnectWallet}
                data-testid="button-cta-connect"
              >
                Get Started Now
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              <Link href="/explore">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="text-lg px-8 py-6 w-full sm:w-auto"
                  data-testid="button-cta-explore"
                >
                  Explore Tokens
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
