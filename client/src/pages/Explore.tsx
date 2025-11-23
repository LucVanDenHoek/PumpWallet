import { useQuery } from "@tanstack/react-query";
import { TokenCard } from "@/components/TokenCard";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, TrendingUp } from "lucide-react";
import { useState } from "react";
import type { Token } from "@shared/schema";

export default function Explore() {
  const [search, setSearch] = useState("");

  const { data: tokens, isLoading } = useQuery<Token[]>({
    queryKey: ['/api/tokens'],
  });

  const filteredTokens = tokens?.filter(token => 
    token.name.toLowerCase().includes(search.toLowerCase()) ||
    token.symbol.toLowerCase().includes(search.toLowerCase())
  ) || [];

  return (
    <div className="container max-w-7xl mx-auto px-4 md:px-6 py-8 space-y-8">
      <div>
        <h1 className="font-serif text-4xl font-bold mb-2 flex items-center gap-3">
          <TrendingUp className="h-10 w-10 text-primary" />
          Explore Tokens
        </h1>
        <p className="text-muted-foreground">Discover and trade the hottest tokens</p>
      </div>

      <div className="relative max-w-2xl">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          placeholder="Search tokens by name or symbol..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10 h-12 text-base"
          data-testid="input-search-tokens"
        />
      </div>

      <div className="space-y-4">
        {isLoading ? (
          <>
            <Skeleton className="h-48 w-full" />
            <Skeleton className="h-48 w-full" />
            <Skeleton className="h-48 w-full" />
          </>
        ) : filteredTokens.length > 0 ? (
          filteredTokens.map(token => (
            <TokenCard key={token.id} token={token} />
          ))
        ) : (
          <div className="text-center py-12">
            <Search className="h-16 w-16 mx-auto mb-4 text-muted-foreground/50" />
            <h2 className="font-serif text-2xl font-bold mb-2">No tokens found</h2>
            <p className="text-muted-foreground">
              {search ? "Try searching for a different token" : "No tokens have been launched yet"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
