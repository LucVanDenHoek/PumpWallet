import { Wallet, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";

interface HeaderProps {
  walletAddress: string | null;
  balance: number;
  onConnect: () => void;
}

export function Header({ walletAddress, balance, onConnect }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 hover-elevate active-elevate-2 px-3 py-2 rounded-md">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary">
            <TrendingUp className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-serif text-xl font-bold">PumpWallet</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/dashboard" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors" data-testid="link-dashboard">
            Dashboard
          </Link>
          <Link href="/launch" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors" data-testid="link-launch">
            Launch Token
          </Link>
          <Link href="/explore" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors" data-testid="link-explore">
            Explore
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          {walletAddress ? (
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-xs font-medium text-muted-foreground">Balance</span>
                <span className="text-sm font-bold tabular-nums">${balance.toLocaleString()}</span>
              </div>
              <Button variant="outline" size="default" className="font-mono text-xs" data-testid="button-wallet-connected">
                <Wallet className="h-4 w-4 mr-2" />
                {walletAddress.slice(0, 4)}...{walletAddress.slice(-4)}
              </Button>
            </div>
          ) : (
            <Button onClick={onConnect} variant="default" size="default" data-testid="button-connect-wallet">
              <Wallet className="h-4 w-4 mr-2" />
              Connect Wallet
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
