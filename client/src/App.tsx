import { useState, useEffect } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Header } from "@/components/Header";
import { WalletDialog } from "@/components/WalletDialog";
import Home from "@/pages/Home";
import Dashboard from "@/pages/Dashboard";
import TokenDetail from "@/pages/TokenDetail";
import LaunchToken from "@/pages/LaunchToken";
import Explore from "@/pages/Explore";
import NotFound from "@/pages/not-found";

function App() {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState(10000);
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
      localStorage.setItem('walletBalance', '10000');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('walletBalance', balance.toString());
  }, [balance]);

  const handleConnect = (address: string) => {
    setWalletAddress(address);
    localStorage.setItem('walletAddress', address);
    if (!localStorage.getItem('walletBalance')) {
      setBalance(10000);
      localStorage.setItem('walletBalance', '10000');
    }
  };

  const updateBalance = (amount: number) => {
    setBalance(prev => {
      const newBalance = prev + amount;
      localStorage.setItem('walletBalance', newBalance.toString());
      return newBalance;
    });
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
                <Dashboard walletAddress={walletAddress} />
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
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
