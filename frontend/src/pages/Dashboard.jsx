import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { statsAPI, analysisAPI } from '../lib/api';
import { Button } from '../components/ui/button';
import { BarChart3, TrendingUp, Clock, Zap } from 'lucide-react';
import { toast } from 'sonner';

export const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [recentAnalyses, setRecentAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [statsRes, analysesRes] = await Promise.all([
        statsAPI.getDashboard(),
        analysisAPI.getHistory(5)
      ]);
      
      setStats(statsRes.data);
      setRecentAnalyses(analysesRes.data);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center pt-16">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-text-secondary">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-12 px-4" data-testid="dashboard-page">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-chivo font-black text-4xl md:text-5xl tracking-tight mb-2">
            Dashboard
          </h1>
          <p className="text-text-secondary">
            Welcome back, {user?.full_name || user?.email}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {/* Total Analyses */}
          <div className="bg-surface border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-text-secondary uppercase tracking-wider">Total Analyses</span>
              <BarChart3 className="w-5 h-5 text-primary" />
            </div>
            <div className="font-mono font-bold text-3xl">{stats?.total_analyses || 0}</div>
          </div>

          {/* Today's Analyses */}
          <div className="bg-surface border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-text-secondary uppercase tracking-wider">Today</span>
              <Clock className="w-5 h-5 text-primary" />
            </div>
            <div className="font-mono font-bold text-3xl">
              {stats?.today_analyses || 0}
              <span className="text-sm text-text-muted ml-2">/ {stats?.daily_limit}</span>
            </div>
          </div>

          {/* Subscription */}
          <div className="bg-surface border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-text-secondary uppercase tracking-wider">Subscription</span>
              <Zap className="w-5 h-5 text-primary" />
            </div>
            <div className="font-mono font-bold text-2xl uppercase text-primary">
              {user?.subscription_tier}
            </div>
          </div>

          {/* Status */}
          <div className="bg-surface border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-text-secondary uppercase tracking-wider">Status</span>
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <div className="font-mono font-bold text-2xl text-primary">
              {stats?.subscription_status || 'ACTIVE'}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* New Analysis */}
          <div className="glass rounded-lg p-8 border border-border hover:border-primary/50 transition-all group">
            <h3 className="font-chivo font-bold text-2xl mb-3">New Analysis</h3>
            <p className="text-text-secondary mb-6">
              Run comprehensive 26-Chapter analysis on any race
            </p>
            <Link to="/analysis">
              <Button 
                className="bg-primary text-black font-bold hover:bg-primary/90 hover:shadow-neon transition-all"
                data-testid="new-analysis-btn"
              >
                Start Analysis
              </Button>
            </Link>
          </div>

          {/* Upgrade */}
          {user?.subscription_tier === 'free' && (
            <div className="glass rounded-lg p-8 border border-primary/30 hover:border-primary transition-all group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
              <h3 className="font-chivo font-bold text-2xl mb-3 relative z-10">Upgrade Now</h3>
              <p className="text-text-secondary mb-6 relative z-10">
                Unlock unlimited analyses, real-time data, and advanced features
              </p>
              <Link to="/pricing">
                <Button 
                  className="bg-primary text-black font-bold hover:bg-primary/90 hover:shadow-neon transition-all relative z-10"
                  data-testid="upgrade-btn"
                >
                  View Plans
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Recent Analyses */}
        <div className="bg-surface border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-chivo font-bold text-2xl">Recent Analyses</h2>
            <Link to="/history">
              <Button variant="ghost" className="text-primary hover:text-primary/80">
                View All
              </Button>
            </Link>
          </div>

          {recentAnalyses.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-text-secondary mb-4">No analyses yet</p>
              <Link to="/analysis">
                <Button 
                  variant="outline" 
                  className="border-primary text-primary hover:bg-primary/10"
                >
                  Run Your First Analysis
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {recentAnalyses.map((analysis) => (
                <div 
                  key={analysis.id}
                  className="border border-border rounded-lg p-4 hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-mono font-bold text-lg">
                        {analysis.race_data.track} - Race {analysis.race_data.race_number}
                      </h3>
                      <p className="text-sm text-text-secondary">
                        {analysis.race_data.distance}m • {analysis.race_data.race_class}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-text-muted">
                        {new Date(analysis.created_at).toLocaleDateString()}
                      </div>
                      {analysis.top_pick && (
                        <div className="text-sm font-mono text-primary">
                          Top Pick: {analysis.top_pick.horse_name}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
