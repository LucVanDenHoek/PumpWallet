import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { TrendingUp, TrendingDown } from "lucide-react";
import type { Token, PriceUpdate } from "@shared/schema";

interface TokenChartProps {
  token: Token;
  priceUpdates: PriceUpdate[];
}

type Timeframe = '1h' | '4h' | '1d' | '1m' | '6m' | '1y' | '5y' | 'full';

export function TokenChart({ token, priceUpdates }: TokenChartProps) {
  const [timeframe, setTimeframe] = useState<Timeframe>('1d');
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
    const timeRanges: Record<Timeframe, number> = {
      '1h': 60 * 60 * 1000,
      '4h': 4 * 60 * 60 * 1000,
      '1d': 24 * 60 * 60 * 1000,
      '1m': 30 * 24 * 60 * 60 * 1000,
      '6m': 6 * 30 * 24 * 60 * 60 * 1000,
      '1y': 365 * 24 * 60 * 60 * 1000,
      '5y': 5 * 365 * 24 * 60 * 60 * 1000,
      'full': Infinity,
    };

    const cutoff = now - timeRanges[timeframe];
    const filtered = priceUpdates.filter(update => update.timestamp >= cutoff);

    return filtered.map(update => ({
      time: new Date(update.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      price: update.price,
      timestamp: update.timestamp,
    }));
  }, [priceUpdates, timeframe, price]);

  const timeframes: Timeframe[] = ['1h', '4h', '1d', '1m', '6m', '1y', '5y', 'full'];
  const timeframeLabels: Record<Timeframe, string> = {
    '1h': '1H',
    '4h': '4H',
    '1d': '1D',
    '1m': '1M',
    '6m': '6M',
    '1y': '1Y',
    '5y': '5Y',
    'full': 'Full',
  };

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

          <div className="flex flex-wrap gap-2 justify-end">
            {timeframes.map((tf) => (
              <Button
                key={tf}
                variant={timeframe === tf ? 'default' : 'outline'}
                size="sm"
                onClick={() => setTimeframe(tf)}
                className="text-xs"
                data-testid={`button-timeframe-${tf}`}
              >
                {timeframeLabels[tf]}
              </Button>
            ))}
          </div>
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
