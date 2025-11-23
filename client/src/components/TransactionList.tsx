import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, ArrowDownLeft, Clock, Coins } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import type { Transaction } from "@shared/schema";

interface TransactionListProps {
  transactions: Transaction[];
}

export function TransactionList({ transactions }: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-serif">Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Clock className="h-12 w-12 mx-auto text-muted-foreground/50 mb-3" />
            <p className="text-muted-foreground">No transactions yet</p>
            <p className="text-sm text-muted-foreground mt-1">Your transaction history will appear here</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-serif">Recent Transactions</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y">
          {transactions.slice(0, 10).map((tx, index) => {
            const isBuy = tx.type === 'buy';
            return (
              <div 
                key={tx.id} 
                className="p-4 hover-elevate transition-all"
                data-testid={`row-transaction-${index}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${isBuy ? 'bg-green-500/10' : 'bg-red-500/10'}`}>
                      {isBuy ? (
                        <ArrowDownLeft className={`h-5 w-5 ${isBuy ? 'text-green-600 dark:text-green-500' : 'text-red-600 dark:text-red-500'}`} />
                      ) : (
                        <ArrowUpRight className={`h-5 w-5 ${isBuy ? 'text-green-600 dark:text-green-500' : 'text-red-600 dark:text-red-500'}`} />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge variant={isBuy ? "default" : "secondary"} className="text-xs">
                          {isBuy ? 'Buy' : 'Sell'}
                        </Badge>
                        <span className="font-semibold tabular-nums">
                          {parseFloat(tx.amount).toLocaleString()} tokens
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {formatDistanceToNow(new Date(tx.timestamp), { addSuffix: true })}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="flex items-center justify-end gap-1 font-bold tabular-nums mb-1">
                      <Coins className="h-4 w-4 text-primary" />
                      ${parseFloat(tx.total).toLocaleString()}
                    </div>
                    <p className="text-xs text-muted-foreground tabular-nums">
                      @ ${parseFloat(tx.price).toFixed(4)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
