import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Wallet, Shield, Zap } from "lucide-react";

interface WalletDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConnect: (address: string) => void;
}

export function WalletDialog({ open, onOpenChange, onConnect }: WalletDialogProps) {
  const handleConnect = () => {
    const mockAddress = "0x" + Math.random().toString(16).slice(2, 42);
    onConnect(mockAddress);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">Connect Wallet</DialogTitle>
          <DialogDescription>
            Choose your preferred wallet to connect to PumpWallet
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <Button
            onClick={handleConnect}
            variant="outline"
            size="lg"
            className="w-full justify-start h-auto py-4"
            data-testid="button-phantom-wallet"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Wallet className="h-6 w-6 text-primary" />
              </div>
              <div className="flex flex-col items-start">
                <span className="font-semibold">Phantom Wallet</span>
                <span className="text-xs text-muted-foreground">Connect with Phantom</span>
              </div>
            </div>
          </Button>

          <Button
            onClick={handleConnect}
            variant="outline"
            size="lg"
            className="w-full justify-start h-auto py-4"
            data-testid="button-metamask-wallet"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div className="flex flex-col items-start">
                <span className="font-semibold">MetaMask</span>
                <span className="text-xs text-muted-foreground">Connect with MetaMask</span>
              </div>
            </div>
          </Button>

          <Button
            onClick={handleConnect}
            variant="outline"
            size="lg"
            className="w-full justify-start h-auto py-4"
            data-testid="button-walletconnect"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <div className="flex flex-col items-start">
                <span className="font-semibold">WalletConnect</span>
                <span className="text-xs text-muted-foreground">Scan with mobile</span>
              </div>
            </div>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
