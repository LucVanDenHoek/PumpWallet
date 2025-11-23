import { useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { LaunchTokenForm } from "@/components/LaunchTokenForm";
import { Card, CardContent } from "@/components/ui/card";
import { Rocket } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { InsertToken } from "@shared/schema";

interface LaunchTokenProps {
  walletAddress: string | null;
}

export default function LaunchToken({ walletAddress }: LaunchTokenProps) {
  const [, navigate] = useLocation();
  const { toast } = useToast();

  const launchMutation = useMutation({
    mutationFn: async (data: InsertToken) => {
      const res = await apiRequest('POST', '/api/tokens', data);
      return await res.json();
    },
    onSuccess: (data: any) => {
      queryClient.invalidateQueries({ queryKey: ['/api/tokens'] });
      toast({
        title: "Token launched successfully!",
        description: `${data.name} is now live and ready to trade`,
      });
      navigate(`/token/${data.id}`);
    },
    onError: () => {
      toast({
        title: "Launch failed",
        description: "There was an error launching your token",
        variant: "destructive",
      });
    },
  });

  if (!walletAddress) {
    return (
      <div className="container max-w-7xl mx-auto px-4 md:px-6 py-12">
        <Card className="max-w-2xl mx-auto">
          <CardContent className="pt-12 pb-12 text-center">
            <Rocket className="h-16 w-16 mx-auto mb-4 text-muted-foreground/50" />
            <h2 className="font-serif text-2xl font-bold mb-2">Connect Your Wallet</h2>
            <p className="text-muted-foreground">
              You need to connect your wallet to launch a token
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container max-w-7xl mx-auto px-4 md:px-6 py-12">
      <LaunchTokenForm
        walletAddress={walletAddress}
        onSubmit={(data) => launchMutation.mutate(data)}
        isPending={launchMutation.isPending}
      />
    </div>
  );
}
