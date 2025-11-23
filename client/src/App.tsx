import { useState, useEffect } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Header } from "@/components/Header";
import { WalletDialog } from "@/components/WalletDialog";
import { MobileDrawer } from "@/components/MobileDrawer";
import Home from "@/pages/Home";
import Dashboard from "@/pages/Dashboard";
import TokenDetail from "@/pages/TokenDetail";
import LaunchToken from "@/pages/LaunchToken";
import Explore from "@/pages/Explore";
import NotFound from "@/pages/not-found";

function App() {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState(10000000);
  const [walletDialogOpen, setWalletDialogOpen] = useState(false);

  useEffect(() => {
    const savedAddress = localStorage.getItem('walletAddress');
    const savedBalance = localStorage.getItem('walletBalance');
    if (savedAddress) {
      setWalletAddress(savedAddress);
    }
    if (savedBalance) {
      setBalance(parseFloat(savedBalance));
    } else {
      localStorage.setItem('walletBalance', '10000000');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('walletBalance', balance.toString());
  }, [balance]);

  const handleConnect = (address: string) => {
    setWalletAddress(address);
    localStorage.setItem('walletAddress', address);
    if (!localStorage.getItem('walletBalance')) {
      setBalance(10000000);
      localStorage.setItem('walletBalance', '10000000');
    }
  };

  const updateBalance = (amount: number) => {
    setBalance(prev => {
      const newBalance = prev + amount;
      // Prevent going negative
      const finalBalance = Math.max(0, newBalance);
      localStorage.setItem('walletBalance', finalBalance.toString());
      return finalBalance;
    });
  };

  const handleBankruptcy = async () => {
    if (!walletAddress || balance >= 25) return;
    try {
      await fetch('/api/bankruptcy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ walletAddress }),
      });
      setBalance(1000);
      localStorage.setItem('walletBalance', '1000');
    } catch (error) {
      console.error('Bankruptcy failed:', error);
    }
  };

  const openWalletDialog = () => {
    setWalletDialogOpen(true);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <Header 
            walletAddress={walletAddress} 
            balance={balance}
            onConnect={openWalletDialog}
          />
          <main>
            <Switch>
              <Route path="/">
                <Home onConnectWallet={openWalletDialog} />
              </Route>
              <Route path="/dashboard">
                <Dashboard walletAddress={walletAddress} balance={balance} onBankruptcy={handleBankruptcy} />
              </Route>
              <Route path="/token/:id">
                <TokenDetail walletAddress={walletAddress} updateBalance={updateBalance} />
              </Route>
              <Route path="/launch">
                <LaunchToken walletAddress={walletAddress} />
              </Route>
              <Route path="/explore">
                <Explore />
              </Route>
              <Route component={NotFound} />
            </Switch>
          </main>
          <WalletDialog
            open={walletDialogOpen}
            onOpenChange={setWalletDialogOpen}
            onConnect={handleConnect}
          />
        </div>
        <Toaster />
        <MobileDrawer walletAddress={walletAddress} />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
