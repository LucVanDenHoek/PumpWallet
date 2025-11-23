import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ArrowDownRight, Send, Download, Repeat, Rocket } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import type { PortfolioData } from "@shared/schema";
import { SendDialog } from "./SendDialog";
import { ReceiveDialog } from "./ReceiveDialog";
import { SwapDialog } from "./SwapDialog";

interface PortfolioOverviewProps {
  portfolio: PortfolioData;
  walletAddress: string;
}

export function PortfolioOverview({ portfolio, walletAddress }: PortfolioOverviewProps) {
  const isPositive = portfolio.change24h >= 0;
  const [sendOpen, setSendOpen] = useState(false);
  const [receiveOpen, setReceiveOpen] = useState(false);
  const [swapOpen, setSwapOpen] = useState(false);

  return (
    <>
      <Card className="border-2">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-muted-foreground">Total Portfolio Value</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <div className="flex items-baseline gap-3">
              <h2 className="text-5xl font-bold tabular-nums" data-testid="text-portfolio-value">
                ${portfolio.totalValue.toLocaleString()}
              </h2>
              <div className={`flex items-center gap-1 text-lg font-semibold ${isPositive ? 'text-green-600 dark:text-green-500' : 'text-red-600 dark:text-red-500'}`}>
                {isPositive ? <ArrowUpRight className="h-5 w-5" /> : <ArrowDownRight className="h-5 w-5" />}
                <span data-testid="text-portfolio-change">
                  {isPositive ? '+' : ''}{portfolio.change24h.toFixed(2)}%
                </span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-1">24h change</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <Button 
              variant="outline" 
              size="default" 
              className="w-full" 
              data-testid="button-send"
              onClick={() => setSendOpen(true)}
            >
              <Send className="h-4 w-4 mr-2" />
              Send
            </Button>
            <Button 
              variant="outline" 
              size="default" 
              className="w-full" 
              data-testid="button-receive"
              onClick={() => setReceiveOpen(true)}
            >
              <Download className="h-4 w-4 mr-2" />
              Receive
            </Button>
            <Button 
              variant="outline" 
              size="default" 
              className="w-full" 
              data-testid="button-swap"
              onClick={() => setSwapOpen(true)}
            >
              <Repeat className="h-4 w-4 mr-2" />
              Swap
            </Button>
            <Link href="/launch" className="w-full">
              <Button variant="default" size="default" className="w-full" data-testid="button-launch-token">
                <Rocket className="h-4 w-4 mr-2" />
                Launch Token
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      <SendDialog open={sendOpen} onOpenChange={setSendOpen} portfolio={portfolio} />
      <ReceiveDialog open={receiveOpen} onOpenChange={setReceiveOpen} walletAddress={walletAddress} />
      <SwapDialog open={swapOpen} onOpenChange={setSwapOpen} portfolio={portfolio} walletAddress={walletAddress} />
    </>
  );
}
