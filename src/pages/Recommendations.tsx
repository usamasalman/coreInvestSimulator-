import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, ArrowRight, Brain, Target, CheckCircle2, AlertCircle, DollarSign, Award, Crown, Download, BarChart } from "lucide-react";
import { mockRecommendations, modelAccuracy, stocksAnalyzed } from "@/data/mockData";
import { useNavigate } from "react-router-dom";
import { filterRecommendationsByProfile, getRoiRangeForRisk, getInvestorCategoryDescription } from "@/utils/filterRecommendations";
import { generateRecommendations } from "@/utils/matching";
import { UserProfile } from "@/types";
import { useEffect, useState } from "react";
import { generateInvestmentReport, downloadReport } from "@/utils/generateReport";
import { useToast } from "@/hooks/use-toast";
import { StockChart } from "@/components/StockChart";
import { generateHistoricalData } from "@/utils/generateHistoricalData";

const Recommendations = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [filteredRecommendations, setFilteredRecommendations] = useState<any[]>(mockRecommendations);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [showChart, setShowChart] = useState<number | null>(null);

  useEffect(() => {
    const savedProfile = localStorage.getItem("userProfile");
    if (savedProfile) {
      const profile = JSON.parse(savedProfile) as UserProfile;
      setUserProfile(profile);
      // Use the matching engine to generate ranked recommendations (stocks + ETFs)
      const ranked = generateRecommendations(mockRecommendations, profile);
      setFilteredRecommendations(ranked);
    }
  }, []);

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "Low": return "text-success";
      case "Medium": return "text-warning";
      case "High": return "text-destructive";
      default: return "text-muted-foreground";
    }
  };

  const handleDownloadReport = () => {
    if (!userProfile) {
      toast({
        title: "Error",
        description: "User profile not found",
        variant: "destructive"
      });
      return;
    }

    const html = generateInvestmentReport(filteredRecommendations, userProfile);
    const date = new Date().toISOString().split('T')[0];
    downloadReport(html, `investment-report-${date}.html`);
    
    toast({
      title: "Report Downloaded",
      description: "Your investment report has been downloaded successfully",
    });
  };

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
              <Brain className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">Step 2: AI Predictions</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">AI-Powered Recommendations</h1>
            <p className="text-lg text-muted-foreground">
              Personalized stock picks based on advanced machine learning analysis
            </p>
          </div>

          {/* User Profile Summary */}
          {userProfile && (
            <Card className="p-6 mb-8 bg-muted/30 border-primary/20">
              <div className="flex flex-col gap-4">
                <div className="flex items-center space-x-3 pb-3 border-b border-border">
                  <Crown className="w-5 h-5 text-primary" />
                  <div>
                    <div className="font-semibold text-lg">{userProfile.investorCategory}</div>
                    <div className="text-sm text-muted-foreground">
                      {userProfile.investorCategory && getInvestorCategoryDescription(userProfile.investorCategory)}
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <DollarSign className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">Investment:</span>
                    <span className="font-semibold">{userProfile.investment.toLocaleString()} SAR</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Target className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">Max Price:</span>
                    <span className="font-semibold">{userProfile.maxPricePerStock} SAR</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-muted-foreground">Risk Tolerance:</span>
                    <Badge className={getRiskColor(userProfile.riskTolerance)}>
                      {userProfile.riskTolerance}
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-muted-foreground">Desired ROI:</span>
                    <span className="font-semibold">{userProfile.desiredRoiBucket ? (
                      userProfile.desiredRoiBucket === 'capital_preservation' ? 'Capital preservation (0–5%)' :
                      userProfile.desiredRoiBucket === 'conservative_growth' ? 'Conservative growth (5–10%)' :
                      userProfile.desiredRoiBucket === 'balanced_growth' ? 'Balanced growth (10–15%)' :
                      userProfile.desiredRoiBucket === 'aggressive_growth' ? 'Aggressive growth (15–25%)' :
                      'High growth (25%+)'
                    ) : (userProfile.desiredRoi ?? '-') + '%'}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-muted-foreground">Sectors:</span>
                    <span className="font-semibold">{userProfile?.preferredSectors.length === 0 ? 'All Sectors' : userProfile?.preferredSectors[0]}</span>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {filteredRecommendations.length === 0 ? (
            <Card className="p-12 text-center bg-muted/30 border-warning/50">
              <AlertCircle className="w-12 h-12 text-warning mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No Matching Recommendations</h3>
              <p className="text-muted-foreground mb-6">
                We couldn't find stocks matching your criteria. Try adjusting your preferences:
              </p>
              <ul className="text-left max-w-md mx-auto space-y-2 mb-6 text-sm text-muted-foreground">
                <li>• Increase your maximum price per stock</li>
                <li>• Select more sectors</li>
                <li>• Consider a different risk tolerance level</li>
              </ul>
              <Button onClick={() => navigate("/profile")} className="bg-primary text-primary-foreground">
                Update Profile
              </Button>
            </Card>
          ) : (
            <>
              {/* Prediction Overview */}
              <div className="grid md:grid-cols-2 gap-6 mb-12">
            <Card className="p-6 bg-gradient-to-br from-card to-secondary border-primary/20">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-lg bg-success/20 flex items-center justify-center">
                    <Target className="w-6 h-6 text-success" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Model Accuracy</div>
                    <div className="text-3xl font-bold text-success">{modelAccuracy}%</div>
                  </div>
                </div>
              </div>
              <Progress value={modelAccuracy} className="h-2" />
            </Card>

            <Card className="p-6 bg-gradient-to-br from-card to-secondary border-primary/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Stocks Analyzed</div>
                    <div className="text-3xl font-bold">{stocksAnalyzed}</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 mb-8">
                <Button
                  onClick={handleDownloadReport}
                  size="lg"
                  variant="outline"
                  className="border-primary/50 hover:bg-primary/10"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download Investment Report
                </Button>
              </div>

              {/* Top Pick Highlight */}
              {filteredRecommendations.length > 0 && (
                <Card className="p-6 mb-8 bg-gradient-to-br from-primary/20 via-primary/10 to-secondary border-primary shadow-gold">
                  <div className="flex items-center space-x-3 mb-4">
                    <Award className="w-6 h-6 text-primary" />
                    <h2 className="text-2xl font-bold">Our Top Pick</h2>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold">{filteredRecommendations[0].name}</h3>
                      <div className="flex items-center space-x-2">
                        {filteredRecommendations[0].instrumentType === "etf" && (
                          <Badge variant="secondary" className="text-xs">ETF</Badge>
                        )}
                        <Badge variant="outline" className="border-primary text-primary">{filteredRecommendations[0].sector}</Badge>
                      </div>
                    </div>
                    <div className="bg-card/50 rounded-lg p-4 space-y-2">
                      {filteredRecommendations[0].instrumentType === "etf" && filteredRecommendations[0].instrumentReason && (
                        <div className="text-sm text-muted-foreground mb-2">{filteredRecommendations[0].instrumentReason}</div>
                      )}
                      <div className="font-semibold flex items-center space-x-2">
                        <Brain className="w-4 h-4 text-primary" />
                        <span>Why This is the Best Pick:</span>
                      </div>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li className="flex items-start space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                          <span><strong>Highest Confidence:</strong> {filteredRecommendations[0].confidenceScore}% AI confidence score based on comprehensive market analysis</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                          <span><strong>Optimal Risk-Return:</strong> {filteredRecommendations[0].expectedGrowth}% expected growth with {filteredRecommendations[0].riskLevel.toLowerCase()} risk profile</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                          <span><strong>Strong Momentum:</strong> {filteredRecommendations[0].sevenDayTrend > 0 ? '+' : ''}{filteredRecommendations[0].sevenDayTrend}% 7-day trend with {filteredRecommendations[0].volume.toLocaleString()} volume</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                          <span><strong>Best Match:</strong> Perfectly aligns with your {userProfile?.riskTolerance.toLowerCase()} risk tolerance and investment criteria</span>
                        </li>
                      </ul>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-border">
                      <div>
                        <span className="text-sm text-muted-foreground">Current Price: </span>
                        <span className="text-lg font-bold">{filteredRecommendations[0].currentPrice.toFixed(2)} SAR</span>
                      </div>
                      <div>
                        <span className="text-sm text-muted-foreground">Target Price: </span>
                        <span className="text-lg font-bold text-primary">{filteredRecommendations[0].predictedPrice.toFixed(2)} SAR</span>
                      </div>
                      <div>
                        <span className="text-sm text-muted-foreground">Expected Growth: </span>
                        <span className="text-lg font-bold text-success">+{filteredRecommendations[0].expectedGrowth}%</span>
                      </div>
                    </div>
                  </div>
                </Card>
              )}

              {/* Recommendations List */}
              <div className="space-y-6">
                {filteredRecommendations.map((stock, index) => (
              <motion.div
                key={stock.rank}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className="p-6 bg-card border-border hover:border-primary/50 transition-all group">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    {/* Left: Stock Info */}
                    <div className="flex-1">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                            <span className="text-xl font-bold text-primary">#{stock.rank}</span>
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold mb-1">{stock.name}</h3>
                          <div className="flex items-center space-x-2">
                            {stock.instrumentType === "etf" && (
                              <Badge variant="secondary" className="text-xs">ETF</Badge>
                            )}
                            <Badge variant="outline" className="text-xs">{stock.sector}</Badge>
                          </div>
                          {stock.instrumentType === "etf" && stock.instrumentReason && (
                            <div className="text-sm text-muted-foreground mt-1">{stock.instrumentReason}</div>
                          )}
                        </div>
                      
                      </div>

                      {/* AI Reasoning */}
                      <div className="space-y-2 mb-4">
                        <div className="text-sm font-medium flex items-center space-x-2">
                          <Brain className="w-4 h-4 text-primary" />
                          <span>AI Reasoning</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {stock.aiReasoning.map((reason, i) => (
                            <div key={i} className="flex items-start space-x-2 text-sm text-muted-foreground">
                              <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                              <span>{reason}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right: Metrics */}
                    <div className="lg:w-80 space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="text-xs text-muted-foreground mb-1">Current Price</div>
                          <div className="text-lg font-bold">{stock.currentPrice.toFixed(2)} SAR</div>
                        </div>
                        <div>
                          <div className="text-xs text-muted-foreground mb-1">Predicted Price</div>
                          <div className="text-lg font-bold text-primary">{stock.predictedPrice.toFixed(2)} SAR</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="text-xs text-muted-foreground mb-1">Expected Growth</div>
                          <div className="flex items-center space-x-1">
                            {stock.expectedGrowth > 0 ? (
                              <TrendingUp className="w-4 h-4 text-success" />
                            ) : (
                              <TrendingDown className="w-4 h-4 text-destructive" />
                            )}
                            <span className={`text-lg font-bold ${stock.expectedGrowth > 0 ? 'text-success' : 'text-destructive'}`}>
                              {stock.expectedGrowth > 0 ? '+' : ''}{stock.expectedGrowth}%
                            </span>
                          </div>
                        </div>
                        <div>
                          <div className="text-xs text-muted-foreground mb-1">Confidence</div>
                          <div className="text-lg font-bold">{stock.confidenceScore}%</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="text-xs text-muted-foreground mb-1">7-Day Trend</div>
                          <div className={`text-sm font-medium ${stock.sevenDayTrend > 0 ? 'text-success' : 'text-destructive'}`}>
                            {stock.sevenDayTrend > 0 ? '+' : ''}{stock.sevenDayTrend}%
                          </div>
                        </div>
                        <div>
                          <div className="text-xs text-muted-foreground mb-1">Volume</div>
                          <div className="text-sm font-medium">{stock.volume.toLocaleString()}</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-muted-foreground">Risk Level:</span>
                          <span className={`text-sm font-bold ${getRiskColor(stock.riskLevel)}`}>
                            {stock.riskLevel}
                          </span>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setShowChart(showChart === stock.rank ? null : stock.rank)}
                          className="text-primary"
                        >
                          <BarChart className="w-4 h-4 mr-2" />
                          {showChart === stock.rank ? "Hide" : "Show"} Chart
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Historical Price Chart */}
                  {showChart === stock.rank && (
                    <div className="mt-4">
                      <StockChart 
                        data={generateHistoricalData(stock.currentPrice, 30)}
                        stockName={stock.name}
                      />
                    </div>
                  )}
                  </Card>
                </motion.div>
              ))}
              </div>

              <div className="mt-12 text-center">
            <Button
              onClick={() => navigate("/analysis")}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-gold"
            >
              Explore More Stocks
              <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </Layout>
  );
};

export default Recommendations;
