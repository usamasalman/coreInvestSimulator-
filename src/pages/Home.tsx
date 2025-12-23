import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { TrendingUp, Brain, Shield, Zap, BarChart3, Users } from "lucide-react";
const Home = () => {
  const navigate = useNavigate();
  const features = [{
    icon: Brain,
    title: "AI-Powered Predictions",
    description: "Advanced LSTM and Transformer models analyze market patterns with 87%+ accuracy"
  }, {
    icon: Shield,
    title: "Explainable AI",
    description: "Clear reasoning behind every recommendation with confidence scores and risk levels"
  }, {
    icon: Zap,
    title: "Real-Time Analysis",
    description: "Live market data from Tadawul with daily ETL pipeline updates"
  }, {
    icon: BarChart3,
    title: "Sentiment Analysis",
    description: "NLP-powered analysis of financial news and market commentary"
  }];
  return <Layout>
      <div className="relative overflow-hidden">
        {/* Hero Section */}
        <div className="container mx-auto px-4 py-20 md:py-32">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8
        }} className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-card border border-primary/20 rounded-full px-4 py-2 mb-8">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">Powered by Advanced Machine Learning</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Smart Investment
              <br />
              <span className="text-gradient-gold">Decisions Made Easy</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              AI-driven robo advisory platform for the Tadawul market. 
              Get personalized stock recommendations backed by advanced analytics and explainable AI.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => navigate("/profile")} className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-gold text-lg px-8 h-14">
                <Users className="w-5 h-5 mr-2" />
                Start Your Analysis
              </Button>
              
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div initial={{
          opacity: 0,
          y: 40
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          delay: 0.2
        }} className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mt-20">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">87.3%</div>
              <div className="text-sm text-muted-foreground">Model Performance</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">100+</div>
              <div className="text-sm text-muted-foreground">Stocks Analyzed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">3</div>
              <div className="text-sm text-muted-foreground">AI Models</div>
            </div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="container mx-auto px-4 py-0">
          <motion.div initial={{
          opacity: 0
        }} whileInView={{
          opacity: 1
        }} transition={{
          duration: 0.8
        }} viewport={{
          once: true
        }} className="text-center mb-16">
            <h2 className="font-bold mb-4 text-6xl">Advanced Features</h2>
            <p className="text-muted-foreground text-2xl">Cutting-edge technology for informed investment decisions</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
            const Icon = feature.icon;
            return <motion.div key={index} initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.5,
              delay: index * 0.1
            }} viewport={{
              once: true
            }}>
                  <Card className="p-6 bg-card border-border hover:border-primary/50 transition-all h-full group hover:shadow-gold">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </Card>
                </motion.div>;
          })}
          </div>
        </div>

        {/* CTA Section */}
        <div className="container mx-auto px-4 py-20">
          
        </div>
      </div>
    </Layout>;
};
export default Home;