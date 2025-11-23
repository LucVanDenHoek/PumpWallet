import { useState, useEffect, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { TrendingUp, TrendingDown } from "lucide-react";
import type { Token, PriceUpdate } from "@shared/schema";

interface TokenChartProps {
  token: Token;
  priceUpdates: PriceUpdate[];
}

type Timeframe = '1H' | '4H' | '1D' | '1W';

export function TokenChart({ token, priceUpdates }: TokenChartProps) {
  const [timeframe, setTimeframe] = useState<Timeframe>('1H');
  const price = parseFloat(token.currentPrice);
  const priceChange = parseFloat(token.priceChange24h);
  const isPositive = priceChange >= 0;

  const chartData = useMemo(() => {
    if (priceUpdates.length === 0) {
      const now = Date.now();
      return Array.from({ length: 50 }, (_, i) => ({
        time: new Date(now - (50 - i) * 60000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        price: price * (1 + (Math.random() - 0.5) * 0.05),
        timestamp: now - (50 - i) * 60000,
      }));
    }

    const now = Date.now();
    const timeRanges = {
      '1H': 60 * 60 * 1000,
      '4H': 4 * 60 * 60 * 1000,
      '1D': 24 * 60 * 60 * 1000,
      '1W': 7 * 24 * 60 * 60 * 1000,
    };

    const cutoff = now - timeRanges[timeframe];
    const filtered = priceUpdates.filter(update => update.timestamp >= cutoff);

    return filtered.map(update => ({
      time: new Date(update.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      price: update.price,
      timestamp: update.timestamp,
    }));
  }, [priceUpdates, timeframe, price]);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="font-serif text-2xl mb-2">Price Chart</CardTitle>
            <div className="flex items-baseline gap-4">
              <p className="text-4xl font-bold tabular-nums" data-testid="text-chart-price">
                ${price.toFixed(4)}
              </p>
              <div className={`flex items-center gap-1 text-lg font-semibold ${isPositive ? 'text-green-600 dark:text-green-500' : 'text-red-600 dark:text-red-500'}`}>
                {isPositive ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
                <span data-testid="text-chart-change">
                  {isPositive ? '+' : ''}{priceChange.toFixed(2)}%
                </span>
              </div>
            </div>
          </div>

          <Tabs value={timeframe} onValueChange={(v) => setTimeframe(v as Timeframe)}>
            <TabsList>
              <TabsTrigger value="1H" className="text-xs" data-testid="tab-1h">1H</TabsTrigger>
              <TabsTrigger value="4H" className="text-xs" data-testid="tab-4h">4H</TabsTrigger>
              <TabsTrigger value="1D" className="text-xs" data-testid="tab-1d">1D</TabsTrigger>
              <TabsTrigger value="1W" className="text-xs" data-testid="tab-1w">1W</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis 
                dataKey="time" 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                domain={['auto', 'auto']}
                tickFormatter={(value) => `$${value.toFixed(4)}`}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(var(--popover))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px',
                }}
                labelStyle={{ color: 'hsl(var(--popover-foreground))' }}
                formatter={(value: number) => [`$${value.toFixed(4)}`, 'Price']}
              />
              <Line 
                type="monotone" 
                dataKey="price" 
                stroke={isPositive ? '#16a34a' : '#dc2626'}
                strokeWidth={2}
                dot={false}
                animationDuration={300}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
