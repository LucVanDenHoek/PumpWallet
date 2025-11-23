import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowDownLeft, ArrowUpRight, AlertCircle, TrendingUp, TrendingDown, Zap } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import type { Token } from "@shared/schema";

interface TradingPanelProps {
  token: Token;
  walletAddress: string | null;
  onTrade: (type: 'buy' | 'sell', amount: number) => void;
  isPending: boolean;
}

export function TradingPanel({ token, walletAddress, onTrade, isPending }: TradingPanelProps) {
  const [buyAmount, setBuyAmount] = useState("");
  const [sellAmount, setSellAmount] = useState("");
  const price = parseFloat(token.currentPrice);
  const supply = parseFloat(token.supply);

  const buyTotal = buyAmount ? (parseFloat(buyAmount) * price).toFixed(2) : "0.00";
  const sellTotal = sellAmount ? (parseFloat(sellAmount) * price).toFixed(2) : "0.00";
  
  // Calculate price impact: (volume / supply) * 0.02 * 100 to get percentage
  // 0.02 = 2% impact factor means a $5 trade has roughly $5-10 impact depending on supply
  const buyTxAmount = buyAmount ? parseFloat(buyAmount) : 0;
  const sellTxAmount = sellAmount ? parseFloat(sellAmount) : 0;
  const buyImpact = buyTxAmount > 0 ? ((buyTxAmount / supply) * 0.02 * 100).toFixed(2) : "0";
  const sellImpact = sellTxAmount > 0 ? ((sellTxAmount / supply) * 0.02 * 100).toFixed(2) : "0";

  const handleBuy = () => {
    if (buyAmount && parseFloat(buyAmount) > 0) {
      onTrade('buy', parseFloat(buyAmount));
      setBuyAmount("");
    }
  };

  const handleSell = () => {
    if (sellAmount && parseFloat(sellAmount) > 0) {
      onTrade('sell', parseFloat(sellAmount));
      setSellAmount("");
    }
  };

  if (!walletAddress) {
    return (
      <Card>
        <CardContent className="pt-6">
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Connect your wallet to start trading
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-serif">Trade {token.symbol}</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="buy">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="buy" data-testid="tab-buy">
              <ArrowDownLeft className="h-4 w-4 mr-2" />
              Buy
            </TabsTrigger>
            <TabsTrigger value="sell" data-testid="tab-sell">
              <ArrowUpRight className="h-4 w-4 mr-2" />
              Sell
            </TabsTrigger>
          </TabsList>

          <TabsContent value="buy" className="space-y-4"> 
            <div className="space-y-2">
              <Label htmlFor="buy-amount">Amount ({token.symbol})</Label>
              <Input
                id="buy-amount"
                type="number"
                placeholder="0.00"
                value={buyAmount}
                onChange={(e) => setBuyAmount(e.target.value)}
                className="text-lg font-semibold tabular-nums"
                data-testid="input-buy-amount"
              />
            </div>
            {buyAmount && parseFloat(buyAmount) > 0 && (
              <div className="p-3 bg-primary/5 rounded-md space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Total Cost:</span>
                  <span className="font-semibold">${buyTotal}</span>
                </div>
                <div className="flex items-center gap-2 text-sm border-t pt-2">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="text-muted-foreground">Price Impact:</span>
                  <span className="font-semibold text-green-600">+{buyImpact}%</span>
                  <Zap className="h-3 w-3 text-yellow-500" />
                </div>
              </div>
            )}

            <div className="rounded-lg bg-muted p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Price per token</span>
                <span className="font-semibold tabular-nums">${price.toFixed(4)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total</span>
                <span className="font-bold text-lg tabular-nums" data-testid="text-buy-total">
                  ${buyTotal}
                </span>
              </div>
            </div>

            <Button 
              onClick={handleBuy} 
              className="w-full" 
              size="lg"
              disabled={!buyAmount || parseFloat(buyAmount) <= 0 || isPending}
              data-testid="button-execute-buy"
            >
              {isPending ? 'Processing...' : `Buy ${token.symbol}`}
            </Button>
          </TabsContent>

          <TabsContent value="sell" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="sell-amount">Amount ({token.symbol})</Label>
              <Input
                id="sell-amount"
                type="number"
                placeholder="0.00"
                value={sellAmount}
                onChange={(e) => setSellAmount(e.target.value)}
                className="text-lg font-semibold tabular-nums"
                data-testid="input-sell-amount"
              />
            </div>
            {sellAmount && parseFloat(sellAmount) > 0 && (
              <div className="p-3 bg-destructive/5 rounded-md space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Total Proceeds:</span>
                  <span className="font-semibold">${sellTotal}</span>
                </div>
                <div className="flex items-center gap-2 text-sm border-t pt-2">
                  <TrendingDown className="h-4 w-4 text-red-500" />
                  <span className="text-muted-foreground">Price Impact:</span>
                  <span className="font-semibold text-red-600">-{sellImpact}%</span>
                  <Zap className="h-3 w-3 text-yellow-500" />
                </div>
              </div>
            )}

            <div className="rounded-lg bg-muted p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Price per token</span>
                <span className="font-semibold tabular-nums">${price.toFixed(4)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total</span>
                <span className="font-bold text-lg tabular-nums" data-testid="text-sell-total">
                  ${sellTotal}
                </span>
              </div>
            </div>

            <Button 
              onClick={handleSell} 
              variant="secondary"
              className="w-full" 
              size="lg"
              disabled={!sellAmount || parseFloat(sellAmount) <= 0 || isPending}
              data-testid="button-execute-sell"
            >
              {isPending ? 'Processing...' : `Sell ${token.symbol}`}
            </Button>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
