import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import type { PortfolioData, Token } from "@shared/schema";

interface SwapDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  portfolio: PortfolioData;
  walletAddress: string;
}

export function SwapDialog({ open, onOpenChange, portfolio, walletAddress }: SwapDialogProps) {
  const { toast } = useToast();
  const [fromToken, setFromToken] = useState<string>("");
  const [toToken, setToToken] = useState<string>("");
  const [amount, setAmount] = useState("");

  const { data: allTokens } = useQuery<Token[]>({
    queryKey: ['/api/tokens'],
  });

  const handleSwap = () => {
    if (!fromToken || !toToken || !amount) {
      toast({
        title: "Error",
        description: "Please fill all fields",
        variant: "destructive",
      });
      return;
    }

    const fromHolding = portfolio.holdings.find(h => h.token.id === fromToken);
    if (!fromHolding || fromHolding.amount < parseFloat(amount)) {
      toast({
        title: "Error",
        description: "Insufficient balance",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Swapped!",
      description: `Swapped ${amount} ${fromHolding.token.symbol} for ${toToken}`,
    });
    setFromToken("");
    setToToken("");
    setAmount("");
    onOpenChange(false);
  };

  const fromHolding = portfolio.holdings.find(h => h.token.id === fromToken);
  const availableTokens = allTokens?.filter(t => portfolio.holdings.every(h => h.token.id !== t.id)) || [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Swap Tokens</DialogTitle>
          <DialogDescription>Exchange one token for another</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="from-token">From (Your Holdings)</Label>
            <Select value={fromToken} onValueChange={setFromToken}>
              <SelectTrigger id="from-token">
                <SelectValue placeholder="Select token to sell" />
              </SelectTrigger>
              <SelectContent>
                {portfolio.holdings.map((holding) => (
                  <SelectItem key={holding.token.id} value={holding.token.id}>
                    {holding.token.symbol} ({holding.amount.toFixed(2)})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="amount">Amount</Label>
            <Input
              id="amount"
              type="number"
              placeholder="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              max={fromHolding?.amount}
              data-testid="input-swap-amount"
            />
            {fromHolding && (
              <p className="text-sm text-muted-foreground mt-1">
                Available: {fromHolding.amount.toFixed(2)}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="to-token">To (Available Tokens)</Label>
            <Select value={toToken} onValueChange={setToToken}>
              <SelectTrigger id="to-token">
                <SelectValue placeholder="Select token to buy" />
              </SelectTrigger>
              <SelectContent>
                {availableTokens.map((token) => (
                  <SelectItem key={token.id} value={token.id}>
                    {token.symbol} (${token.currentPrice})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button onClick={handleSwap} className="w-full" data-testid="button-swap-confirm">
            Swap
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
