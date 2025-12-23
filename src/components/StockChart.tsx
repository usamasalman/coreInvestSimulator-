import { Card } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";
import { HistoricalDataPoint } from "@/utils/generateHistoricalData";

interface StockChartProps {
  data: HistoricalDataPoint[];
  stockName: string;
}

export const StockChart = ({ data, stockName }: StockChartProps) => {
  const firstPrice = data[0]?.price || 0;
  const lastPrice = data[data.length - 1]?.price || 0;
  const isPositive = lastPrice >= firstPrice;

  return (
    <Card className="p-6 bg-card border-border">
      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-1">{stockName} - Price History</h3>
        <div className="flex items-center space-x-4 text-sm">
          <span className="text-muted-foreground">30-Day Trend</span>
          <span className={`font-semibold ${isPositive ? 'text-success' : 'text-destructive'}`}>
            {isPositive ? '+' : ''}{(((lastPrice - firstPrice) / firstPrice) * 100).toFixed(2)}%
          </span>
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id={`colorPrice-${stockName}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={isPositive ? "hsl(var(--chart-positive))" : "hsl(var(--chart-negative))"} stopOpacity={0.3}/>
              <stop offset="95%" stopColor={isPositive ? "hsl(var(--chart-positive))" : "hsl(var(--chart-negative))"} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis 
            dataKey="date" 
            stroke="hsl(var(--muted-foreground))"
            tick={{ fontSize: 12 }}
            tickFormatter={(value) => {
              const date = new Date(value);
              return `${date.getMonth() + 1}/${date.getDate()}`;
            }}
          />
          <YAxis 
            stroke="hsl(var(--muted-foreground))"
            tick={{ fontSize: 12 }}
            domain={['auto', 'auto']}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '8px',
              fontSize: '12px'
            }}
            formatter={(value: number) => [`${value.toFixed(2)} SAR`, 'Price']}
            labelFormatter={(label) => `Date: ${label}`}
          />
          <Area 
            type="monotone" 
            dataKey="price" 
            stroke={isPositive ? "hsl(var(--chart-positive))" : "hsl(var(--chart-negative))"} 
            fill={`url(#colorPrice-${stockName})`}
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
};
