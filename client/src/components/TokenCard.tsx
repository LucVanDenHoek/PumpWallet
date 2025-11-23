import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { TrendingUp, TrendingDown, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import type { Token } from "@shared/schema";

interface TokenCardProps {
  token: Token;
}

export function TokenCard({ token }: TokenCardProps) {
  const priceChange = parseFloat(token.priceChange24h);
  const isPositive = priceChange >= 0;
  const price = parseFloat(token.currentPrice);
  const marketCap = parseFloat(token.marketCap);
  const volume = parseFloat(token.volume24h);

  return (
    <Card className="p-6 hover-elevate transition-all" data-testid={`card-token-${token.id}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4 flex-1">
          <Avatar className="h-16 w-16">
            <AvatarImage src={token.imageUrl || undefined} alt={token.name} />
            <AvatarFallback className="bg-primary/10 text-primary text-xl font-bold font-serif">
              {token.symbol.slice(0, 2)}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-serif text-lg font-bold truncate" data-testid={`text-token-name-${token.id}`}>
                {token.name}
              </h3>
              <Badge variant="secondary" className="font-mono text-xs">
                {token.symbol}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
              {token.description}
            </p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
              <div>
                <span className="text-muted-foreground text-xs">Market Cap</span>
                <p className="font-semibold tabular-nums" data-testid={`text-market-cap-${token.id}`}>
                  ${marketCap.toLocaleString()}
                </p>
              </div>
              <div>
                <span className="text-muted-foreground text-xs">24h Volume</span>
                <p className="font-semibold tabular-nums">
                  ${volume.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end gap-3">
          <div className="text-right">
            <p className="text-2xl font-bold tabular-nums" data-testid={`text-price-${token.id}`}>
              ${price.toFixed(4)}
            </p>
            <div className={`flex items-center gap-1 text-sm font-semibold ${isPositive ? 'text-green-600 dark:text-green-500' : 'text-red-600 dark:text-red-500'}`}>
              {isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
              <span data-testid={`text-change-${token.id}`}>
                {isPositive ? '+' : ''}{priceChange.toFixed(2)}%
              </span>
            </div>
          </div>

          <Link href={`/token/${token.id}`}>
            <Button size="sm" data-testid={`button-trade-${token.id}`}>
              Trade
              <ArrowUpRight className="h-4 w-4 ml-1" />
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}
