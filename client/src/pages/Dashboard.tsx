import { useQuery } from "@tanstack/react-query";
import { PortfolioOverview } from "@/components/PortfolioOverview";
import { HoldingsList } from "@/components/HoldingsList";
import { TransactionList } from "@/components/TransactionList";
import { TokenCard } from "@/components/TokenCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingUp } from "lucide-react";
import type { PortfolioData, Token, Transaction } from "@shared/schema";

interface DashboardProps {
  walletAddress: string | null;
}

export default function Dashboard({ walletAddress }: DashboardProps) {
  const { data: portfolio, isLoading: portfolioLoading } = useQuery<PortfolioData>({
    queryKey: ['/api/portfolio', walletAddress],
    enabled: !!walletAddress,
  });

  const { data: transactions, isLoading: transactionsLoading } = useQuery<Transaction[]>({
    queryKey: ['/api/transactions', walletAddress],
    enabled: !!walletAddress,
  });

  const { data: trendingTokens, isLoading: trendingLoading } = useQuery<Token[]>({
    queryKey: ['/api/tokens/trending'],
  });

  if (!walletAddress) {
    return (
      <div className="container max-w-7xl mx-auto px-4 md:px-6 py-12">
        <Card className="max-w-2xl mx-auto">
          <CardContent className="pt-12 pb-12 text-center">
            <TrendingUp className="h-16 w-16 mx-auto mb-4 text-muted-foreground/50" />
            <h2 className="font-serif text-2xl font-bold mb-2">Connect Your Wallet</h2>
            <p className="text-muted-foreground">
              Connect your wallet to view your portfolio and start trading
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container max-w-7xl mx-auto px-4 md:px-6 py-8 space-y-8">
      <div>
        <h1 className="font-serif text-4xl font-bold mb-2">Portfolio</h1>
        <p className="text-muted-foreground">Track your tokens and transactions</p>
      </div>

      {portfolioLoading ? (
        <Card>
          <CardContent className="pt-6">
            <Skeleton className="h-32 w-full" />
          </CardContent>
        </Card>
      ) : portfolio ? (
        <PortfolioOverview portfolio={portfolio} />
      ) : null}

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {portfolioLoading ? (
            <Skeleton className="h-64 w-full" />
          ) : portfolio ? (
            <HoldingsList portfolio={portfolio} />
          ) : null}

          {transactionsLoading ? (
            <Skeleton className="h-64 w-full" />
          ) : transactions ? (
            <TransactionList transactions={transactions} />
          ) : null}
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle className="font-serif">Trending Launches</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {trendingLoading ? (
                <>
                  <Skeleton className="h-24 w-full" />
                  <Skeleton className="h-24 w-full" />
                  <Skeleton className="h-24 w-full" />
                </>
              ) : trendingTokens && trendingTokens.length > 0 ? (
                trendingTokens.slice(0, 3).map(token => (
                  <TokenCard key={token.id} token={token} />
                ))
              ) : (
                <p className="text-center text-muted-foreground py-8">No trending tokens</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
