import { useParams } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { TokenChart } from "@/components/TokenChart";
import { TradingPanel } from "@/components/TradingPanel";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Copy, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Token, PriceUpdate, InsertTransaction } from "@shared/schema";

type Timeframe = '1h' | '4h' | '1d' | '1m' | '6m' | '1y' | '5y' | 'full';

interface TokenDetailProps {
  walletAddress: string | null;
  updateBalance: (amount: number) => void;
}

export default function TokenDetail({ walletAddress, updateBalance }: TokenDetailProps) {
  const { id } = useParams();
  const { toast } = useToast();
  const [priceUpdates, setPriceUpdates] = useState<PriceUpdate[]>([]);
  const [selectedTimeframe, setSelectedTimeframe] = useState<Timeframe>('full');

  const { data: token, isLoading } = useQuery<Token>({
    queryKey: ['/api/tokens', id],
    enabled: !!id,
  });

  const tradeMutation = useMutation({
    mutationFn: async (data: InsertTransaction) => {
      const res = await apiRequest('POST', '/api/transactions', data);
      return await res.json();
    },
    onSuccess: (data: any) => {
      const total = parseFloat(data.transaction.total);
      updateBalance(data.transaction.type === 'buy' ? -total : total);
      // Update token query with new price immediately
      queryClient.setQueryData(['/api/tokens', id], data.token);
      queryClient.invalidateQueries({ queryKey: ['/api/portfolio', walletAddress] });
      queryClient.invalidateQueries({ queryKey: ['/api/transactions', walletAddress] });
      toast({
        title: "Trade executed",
        description: "Your transaction was successful",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Trade failed",
        description: error.message || "Unable to execute trade",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    if (!token) return;

    try {
      const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
      const wsUrl = `${protocol}//${window.location.host}/ws`;
      
      if (!window.location.host) {
        console.warn('Window location host is not available');
        return;
      }

      const ws = new WebSocket(wsUrl);

      ws.onopen = () => {
        ws.send(JSON.stringify({ type: 'subscribe', tokenId: id }));
      };

      ws.onmessage = (event) => {
        try {
          const update: PriceUpdate = JSON.parse(event.data);
          if (update.tokenId === id) {
            setPriceUpdates(prev => [...prev.slice(-99), update]);
          }
        } catch (error) {
          console.error('Failed to parse price update:', error);
        }
      };

      ws.onerror = (error) => {
        console.error('WebSocket error:', error);
      };

      return () => {
        if (ws.readyState === WebSocket.OPEN) {
          ws.close();
        }
      };
    } catch (error) {
      console.error('Failed to connect to WebSocket:', error);
    }
  }, [id, token]);

  const handleTrade = (type: 'buy' | 'sell', amount: number) => {
    if (!token || !walletAddress) return;

    tradeMutation.mutate({
      tokenId: token.id,
      type,
      amount: amount.toString(),
      price: token.currentPrice,
      total: (amount * parseFloat(token.currentPrice)).toString(),
      walletAddress,
    });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied",
      description: "Address copied to clipboard",
    });
  };

  if (isLoading) {
    return (
      <div className="container max-w-7xl mx-auto px-4 md:px-6 py-8 space-y-8">
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!token) {
    return (
      <div className="container max-w-7xl mx-auto px-4 md:px-6 py-12">
        <Card>
          <CardContent className="pt-12 pb-12 text-center">
            <h2 className="font-serif text-2xl font-bold mb-2">Token Not Found</h2>
            <p className="text-muted-foreground">The token you're looking for doesn't exist</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container max-w-7xl mx-auto px-4 md:px-6 py-8 space-y-8">
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-6">
            <Avatar className="h-24 w-24">
              <AvatarImage src={token.imageUrl || undefined} />
              <AvatarFallback className="bg-primary/10 text-primary text-3xl font-bold font-serif">
                {token.symbol.slice(0, 2)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="font-serif text-4xl font-bold" data-testid="text-token-detail-name">
                  {token.name}
                </h1>
                <Badge variant="secondary" className="font-mono text-sm">
                  {token.symbol}
                </Badge>
              </div>
              <p className="text-muted-foreground mb-4">{token.description}</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground text-xs">Market Cap</span>
                  <p className="font-semibold text-base tabular-nums">
                    ${parseFloat(token.marketCap).toLocaleString()}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground text-xs">24h Volume</span>
                  <p className="font-semibold text-base tabular-nums">
                    ${parseFloat(token.volume24h).toLocaleString()}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground text-xs">Total Supply</span>
                  <p className="font-semibold text-base tabular-nums">
                    {parseFloat(token.supply).toLocaleString()}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground text-xs">Creator</span>
                  <div className="flex items-center gap-1">
                    <p className="font-mono text-xs truncate max-w-24">
                      {token.creatorAddress.slice(0, 6)}...{token.creatorAddress.slice(-4)}
                    </p>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-6 w-6"
                      onClick={() => copyToClipboard(token.creatorAddress)}
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <TokenChart token={token} priceUpdates={priceUpdates} />
        </div>
        <div>
          <TradingPanel 
            token={token} 
            walletAddress={walletAddress}
            onTrade={handleTrade}
            isPending={tradeMutation.isPending}
          />
        </div>
      </div>
    </div>
  );
}
