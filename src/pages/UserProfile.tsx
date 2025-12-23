import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { UserProfile as UserProfileType, SECTORS, RiskTolerance, InvestmentHorizon } from "@/types";
import { TrendingUp, DollarSign, Shield, Target, Clock, Info } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { userProfileSchema } from "@/lib/validation";
import { getInvestorCategory, getRoiRangeForRisk } from "@/utils/filterRecommendations";

const UserProfile = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [profile, setProfile] = useState<UserProfileType>({
    investment: 5000,
    maxPricePerStock: 100,
    riskTolerance: "Medium",
    desiredRoi: 5,
    desiredRoiBucket: "conservative_growth",
    preferredSectors: [],
    investmentHorizon: "Medium"
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Validate the profile data
      userProfileSchema.parse(profile);
      
      // Add investor category
      const profileWithCategory = {
        ...profile,
        investorCategory: getInvestorCategory(profile.investment)
      };
      
      localStorage.setItem("userProfile", JSON.stringify(profileWithCategory));
      
      toast({
        title: "Profile analyzed successfully",
        description: "Generating AI-powered recommendations...",
      });
      
      setTimeout(() => {
        navigate("/recommendations");
      }, 1000);
    } catch (error: any) {
      toast({
        title: "Validation Error",
        description: error.errors?.[0]?.message || "Please check your input values",
        variant: "destructive"
      });
    }
  };



  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-card border border-primary/20 rounded-full px-4 py-2 mb-4">
              <TrendingUp className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">Step 1: User Profiling</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">Build Your Investment Profile</h1>
            <p className="text-lg text-muted-foreground">
              Help us understand your investment goals and preferences
            </p>
          </div>

          <Card className="p-8 bg-card border-border">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Investment Amount */}
              <div className="space-y-3">
                <Label htmlFor="investment" className="text-base flex items-center space-x-2">
                  <DollarSign className="w-5 h-5 text-primary" />
                  <span>Total Investment Amount (SAR)</span>
                </Label>
                <div className="group">
                  <Input
                    id="investment"
                    type="text"
                    inputMode="numeric"
                    value={profile.investment}
                    onChange={(e) => {
                      const value = e.target.value.replace(/[^0-9]/g, '');
                      setProfile({ ...profile, investment: value ? Number(value) : 0 });
                    }}
                    className="peer h-12 text-lg bg-input border-border"
                    placeholder="5000"
                    required
                  />
                  <p className="text-sm text-muted-foreground opacity-50 transition-opacity duration-150 group-focus-within:opacity-100">The total capital you intend to deploy (minimum 1,000 SAR)</p>
                </div>
              </div>

              {/* Max Price Per Stock */}
              <div className="space-y-3">
                <Label htmlFor="maxPrice" className="text-base flex items-center space-x-2">
                  <Target className="w-5 h-5 text-primary" />
                  <span>Maximum Price per Stock (SAR)</span>
                </Label>
                <div className="group">
                  <Input
                    id="maxPrice"
                    type="text"
                    inputMode="numeric"
                    value={profile.maxPricePerStock}
                    onChange={(e) => {
                      const value = e.target.value.replace(/[^0-9]/g, '');
                      setProfile({ ...profile, maxPricePerStock: value ? Number(value) : 0 });
                    }}
                    className="peer h-12 text-lg bg-input border-border"
                    placeholder="100"
                    required
                  />
                  <p className="text-sm text-muted-foreground opacity-50 transition-opacity duration-150 group-focus-within:opacity-100">Cap the unit price of any individual stock (enter any amount)</p>
                </div>
              </div>

              {/* Risk Tolerance */}
              <div className="space-y-3">
                <Label className="text-base flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-primary" />
                  <span>Risk Tolerance</span>
                </Label>
                <div className="grid grid-cols-3 gap-4">
                  {(["Low", "Medium", "High"] as RiskTolerance[]).map((risk) => (
                    <Button
                      key={risk}
                      type="button"
                      variant={profile.riskTolerance === risk ? "default" : "outline"}
                      onClick={() => setProfile({ ...profile, riskTolerance: risk })}
                      className={`h-auto py-4 ${profile.riskTolerance === risk ? "bg-primary text-primary-foreground shadow-gold" : ""}`}
                    >
                      <span className="font-semibold">{risk}</span>
                    </Button>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Info className="w-4 h-4 flex-shrink-0" />
                    <span>Desired ROI (%)</span>
                  </div>
                  <div className="space-y-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {[
                      { id: 'capital_preservation', label: 'Capital preservation', range: '0–5%', value: 0 },
                      { id: 'conservative_growth', label: 'Conservative growth', range: '5–10%', value: 5 },
                      { id: 'balanced_growth', label: 'Balanced growth', range: '10–15%', value: 10 },
                      { id: 'aggressive_growth', label: 'Aggressive growth', range: '15–25%', value: 15 },
                      { id: 'high_growth', label: 'High growth / high risk', range: '25%+', value: 25 }
                    ].map((bucket) => (
                      <Button
                        key={bucket.id}
                        type="button"
                        variant={profile.desiredRoi === bucket.value ? "default" : "outline"}
                        onClick={() => setProfile({ ...profile, desiredRoi: bucket.value, desiredRoiBucket: bucket.id as any })}
                        className={`w-full text-left h-auto py-4 flex flex-col items-start whitespace-normal break-words ${profile.desiredRoi === bucket.value ? "bg-primary text-primary-foreground shadow-gold" : ""}`}
                      >
                        <div className="text-sm font-semibold leading-tight">{bucket.label}</div>
                        <div className="text-xs text-muted-foreground mt-1">{bucket.range}</div>
                      </Button>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">Choose the ROI bucket that best reflects your expectations; this helps the matching engine produce realistic allocations.</p>
                </div>
                </div>
              </div>

              {/* Investment Horizon (slider) */}
              <div className="space-y-3">
                <Label className="text-base flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <span>Investment Horizon</span>
                </Label>
                <div className="p-4 bg-card rounded-lg">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="text-sm text-muted-foreground">Select a time horizon</div>
                    <div className="text-sm font-semibold">{profile.investmentHorizon} term</div>
                  </div>
                  <div className="px-2">
                    <Slider
                      min={0}
                      max={2}
                      step={1}
                      value={[
                        ["Short", "Medium", "Long"].indexOf(profile.investmentHorizon as string)
                      ]}
                      onValueChange={(val) => {
                        const idx = val[0] ?? 0;
                        const mapping: InvestmentHorizon[] = ["Short", "Medium", "Long"];
                        setProfile({ ...profile, investmentHorizon: mapping[idx] });
                      }}
                    />
                  </div>
                  <div className="mt-3 flex justify-between text-xs text-muted-foreground">
                    <span>Short (0-6 months)</span>
                    <span className="text-center">Medium (6-24 months)</span>
                    <span className="text-right">Long (24+ months)</span>
                  </div>
                </div>
              </div>

              {/* Preferred Sector (single select dropdown) */}
              <div className="space-y-4">
                <Label className="text-base">Preferred Sector</Label>
                <div className="grid grid-cols-1 gap-3">
                  <div className="max-w-md">
                    <Select
                      value={profile.preferredSectors.length > 0 ? profile.preferredSectors[0] : "ALL"}
                      onValueChange={(value: string) => {
                        if (value === "ALL") setProfile({ ...profile, preferredSectors: [] });
                        else setProfile({ ...profile, preferredSectors: [value] });
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="All Sectors" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ALL">All Sectors</SelectItem>
                        {SECTORS.map((sector) => (
                          <SelectItem key={sector} value={sector}>{sector}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-sm text-muted-foreground mt-2">Select one sector to focus your recommendations, or choose "All Sectors" to consider the whole market.</p>
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-gold h-14 text-lg"
              >
                Analyze My Profile
              </Button>
            </form>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
};

export default UserProfile;
