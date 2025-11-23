import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Coins } from "lucide-react";
import { Link } from "wouter";
import type { PortfolioData } from "@shared/schema";

interface HoldingsListProps {
  portfolio: PortfolioData;
}

export function HoldingsList({ portfolio }: HoldingsListProps) {
  if (portfolio.holdings.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-serif">Token Holdings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <p className="text-muted-foreground">No tokens in your wallet yet</p>
            <p className="text-sm text-muted-foreground mt-1">Start trading to build your portfolio</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-serif">Token Holdings</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y">
          {portfolio.holdings.map((holding, index) => {
            const isPositive = holding.change24h >= 0;
            return (
              <Link key={holding.token.id} href={`/token/${holding.token.id}`}>
                <div 
                  className="p-6 hover-elevate transition-all cursor-pointer"
                  data-testid={`row-holding-${index}`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={holding.token.imageUrl || undefined} />
                        <AvatarFallback className="bg-primary/10 text-primary font-bold font-serif">
                          {holding.token.symbol.slice(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold">{holding.token.name}</h4>
                          <Badge variant="secondary" className="font-mono text-xs">
                            {holding.token.symbol}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground tabular-nums">
                          {holding.amount.toLocaleString()} tokens
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="flex items-center justify-end gap-1 text-lg font-bold tabular-nums mb-1">
                        <Coins className="h-5 w-5 text-primary" />
                        ${holding.value.toLocaleString()}
                      </div>
                      <div className={`flex items-center gap-1 text-sm font-semibold justify-end ${isPositive ? 'text-green-600 dark:text-green-500' : 'text-red-600 dark:text-red-500'}`}>
                        {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                        <span>
                          {isPositive ? '+' : ''}{holding.change24h.toFixed(2)}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
