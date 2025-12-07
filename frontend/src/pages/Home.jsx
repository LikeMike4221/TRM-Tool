import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { TrendingUp, Zap, Target, BarChart3, Clock, Shield } from 'lucide-react';

export const Home = () => {
  return (
    <div className="min-h-screen bg-background" data-testid="home-page">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* Background gradient glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,0,0.08)_0%,rgba(0,0,0,0)_70%)]" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-8">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-mono text-primary font-bold">
                PROFESSIONAL RACING ANALYTICS
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="font-chivo font-black text-6xl md:text-7xl lg:text-8xl tracking-tighter leading-none mb-6">
              WHERE
              <span className="block text-primary neon-text">WINNERS LIVE</span>
            </h1>

            <p className="text-xl md:text-2xl text-text-secondary leading-relaxed mb-12 max-w-2xl mx-auto">
              Advanced CFS (Comprehensive Form System) analysis powered by professional handicapping systems. 
              Make data-driven betting decisions with confidence.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/register">
                <Button
                  size="lg"
                  className="bg-primary text-black font-bold hover:bg-primary/90 hover:shadow-neon transition-all text-base px-8 py-6"
                  data-testid="hero-get-started-btn"
                >
                  START FREE TRIAL
                </Button>
              </Link>
              <Link to="/pricing">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-border-highlight text-white hover:border-primary hover:text-primary transition-all text-base px-8 py-6"
                  data-testid="hero-pricing-btn"
                >
                  VIEW PRICING
                </Button>
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="mt-12 flex items-center justify-center space-x-8 text-sm text-text-muted">
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4" />
                <span>Secure Platform</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>Real-time Data</span>
              </div>
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-4 h-4" />
                <span>Proven Results</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-surface/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-chivo font-black text-4xl md:text-5xl tracking-tight mb-4">
              ADVANCED ANALYTICS SYSTEMS
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Professional-grade tools used by serious punters
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="glass rounded-lg p-8 border border-border hover:border-primary/50 transition-all group">
              <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center mb-6 group-hover:shadow-neon transition-all">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-chivo font-bold text-2xl mb-3">
                CFS - Form System
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Comprehensive Form System analyzing 26 critical factors - recent form, track conditions, jockey/trainer stats, barriers, and market analysis.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="glass rounded-lg p-8 border border-border hover:border-primary/50 transition-all group">
              <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center mb-6 group-hover:shadow-neon transition-all">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-chivo font-bold text-2xl mb-3">
                Value Detection
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Identify undervalued horses with our fair price calculator. Compare market odds vs. calculated odds to find betting opportunities.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="glass rounded-lg p-8 border border-border hover:border-primary/50 transition-all group">
              <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center mb-6 group-hover:shadow-neon transition-all">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-chivo font-bold text-2xl mb-3">
                Real-time Data
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Access live racing data from official sources. Track conditions, odds movements, and late scratchings - all updated in real-time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-chivo font-black text-4xl md:text-5xl tracking-tight mb-4">
              HOW IT WORKS
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Three simple steps to smarter betting
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary rounded-sm flex items-center justify-center font-mono font-bold text-black text-xl">
                01
              </div>
              <div className="bg-surface border border-border rounded-lg p-8 pt-12">
                <h3 className="font-chivo font-bold text-xl mb-3">
                  Select Your Race
                </h3>
                <p className="text-text-secondary">
                  Browse today's races or manually upload race card data. Our system supports all major Australian tracks.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary rounded-sm flex items-center justify-center font-mono font-bold text-black text-xl">
                02
              </div>
              <div className="bg-surface border border-border rounded-lg p-8 pt-12">
                <h3 className="font-chivo font-bold text-xl mb-3">
                  Run Analysis
                </h3>
                <p className="text-text-secondary">
                  Let our CFS (Comprehensive Form System) analyze every horse. Get detailed scores across 26 critical factors, fair prices, and value ratings instantly.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary rounded-sm flex items-center justify-center font-mono font-bold text-black text-xl">
                03
              </div>
              <div className="bg-surface border border-border rounded-lg p-8 pt-12">
                <h3 className="font-chivo font-bold text-xl mb-3">
                  Make Smart Bets
                </h3>
                <p className="text-text-secondary">
                  Review recommendations, compare with market, and place confident bets based on data, not gut feeling.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-surface/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-chivo font-black text-4xl md:text-5xl tracking-tight mb-6">
            READY TO START WINNING?
          </h2>
          <p className="text-xl text-text-secondary mb-8">
            Join professional punters using data-driven analysis
          </p>
          <Link to="/register">
            <Button
              size="lg"
              className="bg-primary text-black font-bold hover:bg-primary/90 hover:shadow-neon transition-all text-lg px-12 py-6"
              data-testid="cta-get-started-btn"
            >
              START FREE TRIAL
            </Button>
          </Link>
          <p className="text-sm text-text-muted mt-4">
            No credit card required • 2 free analyses daily • CFS + PRS systems
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
