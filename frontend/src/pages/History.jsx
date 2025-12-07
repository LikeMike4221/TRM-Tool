import React, { useEffect, useState } from 'react';
import { analysisAPI } from '../lib/api';
import { Button } from '../components/ui/button';
import { toast } from 'sonner';
import { Calendar, MapPin, TrendingUp } from 'lucide-react';

export const History = () => {
  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const response = await analysisAPI.getHistory(50);
      setAnalyses(response.data);
    } catch (error) {
      toast.error('Failed to load analysis history');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center pt-16">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-text-secondary">Loading history...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-12 px-4" data-testid="history-page">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-chivo font-black text-4xl md:text-5xl tracking-tight mb-2">
            Analysis History
          </h1>
          <p className="text-text-secondary">
            Review your past race analyses and results
          </p>
        </div>

        {/* History List */}
        {analyses.length === 0 ? (
          <div className="glass rounded-lg p-12 border border-border text-center">
            <p className="text-text-secondary text-lg mb-4">
              No analyses yet
            </p>
            <Button 
              onClick={() => window.location.href = '/analysis'}
              className="bg-primary text-black font-bold hover:bg-primary/90 hover:shadow-neon transition-all"
            >
              Run Your First Analysis
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {analyses.map((analysis) => (
              <div
                key={analysis.id}
                className="glass rounded-lg border border-border hover:border-primary/30 transition-all"
              >
                {/* Summary */}
                <div 
                  className="p-6 cursor-pointer"
                  onClick={() => setExpandedId(expandedId === analysis.id ? null : analysis.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4 mb-2">
                        <h3 className="font-chivo font-bold text-2xl">
                          {analysis.race_data.track} - R{analysis.race_data.race_number}
                        </h3>
                        <span className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-xs font-mono font-bold text-primary">
                          {analysis.system_used.replace('_', '-').toUpperCase()}
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-6 text-sm text-text-secondary">
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4" />
                          <span>{analysis.race_data.distance}m • {analysis.race_data.race_class}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(analysis.created_at).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>

                    {analysis.top_pick && (
                      <div className="text-right">
                        <div className="text-sm text-text-muted uppercase tracking-wide mb-1">Top Pick</div>
                        <div className="font-mono font-bold text-xl text-primary">
                          {analysis.top_pick.horse_name}
                        </div>
                        <div className="text-sm text-text-secondary">
                          Score: {analysis.top_pick.scores.total.toFixed(1)}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Expanded Details */}
                {expandedId === analysis.id && (
                  <div className="border-t border-border p-6 bg-black/20">
                    <h4 className="font-bold text-lg mb-4">All Runners</h4>
                    <div className="space-y-3">
                      {analysis.results.map((result, idx) => (
                        <div 
                          key={idx}
                          className="flex items-center justify-between p-4 bg-surface rounded border border-border"
                        >
                          <div className="flex items-center space-x-4">
                            <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center font-mono font-bold text-sm">
                              {idx + 1}
                            </div>
                            <div>
                              <div className="font-mono font-bold">{result.horse_name}</div>
                              <div className="text-sm text-text-secondary">
                                {result.jockey} • {result.trainer}
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-8 text-right">
                            <div>
                              <div className="text-xs text-text-muted uppercase">Score</div>
                              <div className="font-mono font-bold text-lg">
                                {result.scores.total.toFixed(1)}
                              </div>
                            </div>
                            <div>
                              <div className="text-xs text-text-muted uppercase">Fair Price</div>
                              <div className="font-mono font-bold">
                                ${result.fair_price.toFixed(2)}
                              </div>
                            </div>
                            {result.market_price && (
                              <div>
                                <div className="text-xs text-text-muted uppercase">Market</div>
                                <div className="font-mono font-bold">
                                  ${result.market_price.toFixed(2)}
                                </div>
                              </div>
                            )}
                            <div>
                              <span className={`px-2 py-1 rounded text-xs font-bold ${
                                result.recommendation.includes('VALUE') || result.recommendation.includes('BET')
                                  ? 'bg-primary/10 text-primary'
                                  : 'bg-zinc-800 text-zinc-400'
                              }`}>
                                {result.recommendation.replace('_', ' ')}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
