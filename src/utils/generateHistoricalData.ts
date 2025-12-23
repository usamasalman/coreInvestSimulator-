// Generate mock historical price data for charts
export interface HistoricalDataPoint {
  date: string;
  price: number;
  volume: number;
}

export function generateHistoricalData(
  currentPrice: number,
  days: number = 30
): HistoricalDataPoint[] {
  const data: HistoricalDataPoint[] = [];
  const today = new Date();
  
  // Calculate starting price based on a realistic price movement
  let price = currentPrice * (1 - Math.random() * 0.15); // Start 0-15% lower
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    // Add some realistic price movement
    const change = (Math.random() - 0.48) * 0.03; // Slight upward bias
    price = price * (1 + change);
    
    // Generate volume with some variation
    const baseVolume = 100000 + Math.random() * 200000;
    const volume = Math.floor(baseVolume);
    
    data.push({
      date: date.toISOString().split('T')[0],
      price: parseFloat(price.toFixed(2)),
      volume,
    });
  }
  
  // Adjust the last price to match current price
  data[data.length - 1].price = currentPrice;
  
  return data;
}
