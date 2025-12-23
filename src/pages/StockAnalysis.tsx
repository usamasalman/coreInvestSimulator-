import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion } from "framer-motion";
import { BarChart3, TrendingUp, TrendingDown } from "lucide-react";
import { mockStocks } from "@/data/mockData";
import { SECTORS } from "@/types";
import { useState } from "react";

const StockAnalysis = () => {
  const [selectedSector, setSelectedSector] = useState<string>("All Sectors");

  const filteredStocks = selectedSector === "All Sectors"
    ? mockStocks
    : mockStocks.filter(stock => stock.sector === selectedSector);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
            <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-card border border-primary/20 rounded-full px-4 py-2 mb-4">
              <BarChart3 className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">Step 3: Stock Analysis</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">Stock Filtering & Data Analysis</h1>
            <p className="text-lg text-muted-foreground">
              Explore comprehensive market data for 100+ Tadawul stocks
            </p>
          </div>

          {/* Filter Section */}
          <Card className="p-6 mb-8 bg-card border-border">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold mb-1">Filter by Sector</h3>
                <p className="text-sm text-muted-foreground">
                  Showing {filteredStocks.length} stocks {selectedSector !== "All Sectors" && `in ${selectedSector}`}
                </p>
              </div>
              <Select value={selectedSector} onValueChange={setSelectedSector}>
                <SelectTrigger className="w-[280px] bg-input border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All Sectors">All Sectors</SelectItem>
                  {SECTORS.map((sector) => (
                    <SelectItem key={sector} value={sector}>
                      {sector}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </Card>

          {/* Stock Table */}
          <Card className="overflow-hidden bg-card border-border">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-secondary">
                    <th className="text-left p-4 font-semibold">Stock Name</th>
                    <th className="text-left p-4 font-semibold">Sector</th>
                    <th className="text-right p-4 font-semibold">Price (SAR)</th>
                    <th className="text-right p-4 font-semibold">7-Day Trend</th>
                    <th className="text-right p-4 font-semibold">Volume</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStocks.map((stock, index) => (
                    <motion.tr
                      key={stock.name}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="border-b border-border hover:bg-secondary/50 transition-colors"
                    >
                      <td className="p-4">
                        <div className="font-medium">{stock.name}</div>
                      </td>
                      <td className="p-4">
                        <Badge variant="outline" className="text-xs">
                          {stock.sector}
                        </Badge>
                      </td>
                      <td className="p-4 text-right">
                        <div className="font-semibold">{stock.price.toFixed(2)} SAR</div>
                      </td>
                      <td className="p-4 text-right">
                        <div className={`flex items-center justify-end space-x-1 ${
                          stock.sevenDayTrend > 0 ? 'text-success' : 'text-destructive'
                        }`}>
                          {stock.sevenDayTrend > 0 ? (
                            <TrendingUp className="w-4 h-4" />
                          ) : (
                            <TrendingDown className="w-4 h-4" />
                          )}
                          <span className="font-medium">
                            {stock.sevenDayTrend > 0 ? '+' : ''}{stock.sevenDayTrend}%
                          </span>
                        </div>
                      </td>
                      <td className="p-4 text-right">
                        <div className="text-sm text-muted-foreground">
                          {stock.volume.toLocaleString()}
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Info Note */}
          <Card className="p-6 mt-8 bg-muted/50 border-border">
            <div className="flex items-start space-x-3">
              <BarChart3 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold mb-2">Default Filtering Applied</h4>
                <p className="text-sm text-muted-foreground">
                  Stocks are automatically filtered to show those under 100 SAR. 
                  Real-time data is updated daily through our ETL pipeline from Tadawul market sources.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
};

export default StockAnalysis;
