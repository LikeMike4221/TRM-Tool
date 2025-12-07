import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../lib/api';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { toast } from 'sonner';
import { Save, Plus, Trash2, Sliders, Lock, PlayCircle } from 'lucide-react';

export const CustomFormula = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [factors, setFactors] = useState({});
  const [categories, setCategories] = useState([]);
  const [customWeights, setCustomWeights] = useState({});
  const [formulaName, setFormulaName] = useState('');
  const [formulaDescription, setFormulaDescription] = useState('');
  const [savedFormulas, setSavedFormulas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [testing, setTesting] = useState(false);

  // Check subscription tier
  const hasAccess = user?.subscription_tier === 'pro' || user?.subscription_tier === 'enterprise';

  useEffect(() => {
    if (hasAccess) {
      loadFactors();
      loadSavedFormulas();
    } else {
      setLoading(false);
    }
  }, [hasAccess]);

  const loadFactors = async () => {
    try {
      const response = await api.get('/custom-formulas/available-factors');
      setFactors(response.data.factors);
      setCategories(response.data.categories);
      
      // Initialize weights to 1.0 (default)
      const initialWeights = {};
      Object.keys(response.data.factors).forEach(key => {
        initialWeights[key] = 1.0;
      });
      setCustomWeights(initialWeights);
    } catch (error) {
      toast.error('Failed to load factors');
    } finally {
      setLoading(false);
    }
  };

  const loadSavedFormulas = async () => {
    try {
      const response = await api.get('/custom-formulas/list');
      setSavedFormulas(response.data.formulas);
    } catch (error) {
      console.error('Failed to load formulas');
    }
  };

  const updateWeight = (factorId, value) => {
    setCustomWeights(prev => ({
      ...prev,
      [factorId]: parseFloat(value)
    }));
  };

  const resetWeights = () => {
    const resetted = {};
    Object.keys(factors).forEach(key => {
      resetted[key] = 1.0;
    });
    setCustomWeights(resetted);
    toast.info('All weights reset to default');
  };

  const saveFormula = async () => {
    if (!formulaName.trim()) {
      toast.error('Please enter a formula name');
      return;
    }

    try {
      await api.post('/custom-formulas/save', {
        name: formulaName,
        description: formulaDescription,
        weights: customWeights
      });
      
      toast.success(`Formula "${formulaName}" saved!`);
      setFormulaName('');
      setFormulaDescription('');
      loadSavedFormulas();
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Failed to save formula');
    }
  };

  const loadFormula = async (formulaId) => {
    try {
      const response = await api.get(`/custom-formulas/${formulaId}`);
      setCustomWeights(response.data.weights);
      setFormulaName(response.data.name);
      setFormulaDescription(response.data.description || '');
      toast.success(`Loaded "${response.data.name}"`);
    } catch (error) {
      toast.error('Failed to load formula');
    }
  };

  const deleteFormula = async (formulaId, formulaName) => {
    if (!window.confirm(`Delete "${formulaName}"?`)) return;

    try {
      await api.delete(`/custom-formulas/${formulaId}`);
      toast.success('Formula deleted');
      loadSavedFormulas();
    } catch (error) {
      toast.error('Failed to delete formula');
    }
  };

  const testFormula = async () => {
    setTesting(true);
    try {
      // Load sample race data and test the current weights
      const response = await api.post('/analysis/run-custom', {
        weights: customWeights,
        race_data: {
          track: "Flemington",
          race_number: 1,
          distance: 1400,
          race_class: "BM78",
          track_condition: "Good 4",
          horses: [
            {
              name: "Test Horse 1",
              barrier: 4,
              weight: 57.5,
              jockey: "J. McDonald",
              trainer: "C. Waller",
              current_odds: 3.5,
              last_starts: [
                {finish: 2, distance: 1200, track: "Flemington", condition: "Good 4"},
                {finish: 1, distance: 1400, track: "Caulfield", condition: "Good 3"}
              ],
              career_stats: {starts: 12, wins: 3, places: 5, earnings: 150000}
            },
            {
              name: "Test Horse 2",
              barrier: 1,
              weight: 56.0,
              jockey: "D. Oliver",
              trainer: "D. Freedman",
              current_odds: 5.0,
              last_starts: [
                {finish: 3, distance: 1400, track: "Flemington", condition: "Good 4"},
                {finish: 4, distance: 1600, track: "Randwick", condition: "Soft 6"}
              ],
              career_stats: {starts: 8, wins: 1, places: 3, earnings: 80000}
            },
            {
              name: "Test Horse 3",
              barrier: 7,
              weight: 58.0,
              jockey: "M. Williams",
              trainer: "P. Moody",
              current_odds: 8.0,
              last_starts: [
                {finish: 5, distance: 1400, track: "Caulfield", condition: "Heavy 8"},
                {finish: 2, distance: 1200, track: "Moonee Valley", condition: "Good 4"}
              ],
              career_stats: {starts: 15, wins: 4, places: 7, earnings: 200000}
            }
          ]
        }
      });
      
      toast.success('Formula tested! Viewing results...');
      
      // Store results temporarily and navigate to a results view
      // For now, just show top pick
      const topPick = response.data.top_pick;
      if (topPick) {
        toast.info(`Top Pick: ${topPick.horse_name} (Score: ${topPick.scores.total.toFixed(1)})`);
      }
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Failed to test formula');
    } finally {
      setTesting(false);
    }
  };

  if (!hasAccess) {
    return (
      <div className="min-h-screen bg-background pt-24 pb-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass rounded-lg p-12 border border-border">
            <Lock className="w-16 h-16 text-primary mx-auto mb-6" />
            <h1 className="font-chivo font-black text-4xl mb-4">
              Custom Formula Builder
            </h1>
            <p className="text-xl text-text-secondary mb-8">
              Create your own scoring systems with custom weights
            </p>
            <div className="inline-flex items-center space-x-2 px-6 py-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg mb-8">
              <Lock className="w-5 h-5 text-yellow-500" />
              <span className="text-yellow-500 font-bold">PRO FEATURE</span>
            </div>
            <p className="text-text-secondary mb-8">
              Upgrade to <span className="text-primary font-bold">Pro</span> or{' '}
              <span className="text-primary font-bold">Enterprise</span> to unlock this feature
            </p>
            <Button
              onClick={() => window.location.href = '/pricing'}
              className="bg-primary text-black font-bold hover:bg-primary/90 hover:shadow-neon transition-all"
            >
              View Pricing Plans
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center pt-16">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-text-secondary">Loading formula builder...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-12 px-4" data-testid="custom-formula-page">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-chivo font-black text-4xl md:text-5xl tracking-tight mb-2">
            Custom Formula Builder
          </h1>
          <p className="text-text-secondary">
            Create your own scoring system by adjusting factor weights (0.0 = disabled, 2.0 = double importance)
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Factor Weights */}
          <div className="lg:col-span-2">
            <div className="glass rounded-lg p-6 border border-border mb-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-chivo font-bold text-2xl flex items-center">
                  <Sliders className="w-6 h-6 text-primary mr-2" />
                  Factor Weights
                </h2>
                <Button
                  onClick={resetWeights}
                  variant="outline"
                  size="sm"
                  className="border-border text-text-secondary hover:border-primary hover:text-primary"
                >
                  Reset All
                </Button>
              </div>

              {/* Group by category */}
              {categories.map((category) => (
                <div key={category} className="mb-8">
                  <h3 className="font-bold text-lg text-primary mb-4">{category}</h3>
                  <div className="space-y-4">
                    {Object.entries(factors)
                      .filter(([_, factor]) => factor.category === category)
                      .map(([factorId, factor]) => (
                        <div key={factorId} className="bg-surface-highlight rounded-lg p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <div className="font-bold text-sm">{factor.name}</div>
                              <div className="text-xs text-text-muted">{factor.description}</div>
                            </div>
                            <div className="ml-4 text-right">
                              <div className="text-sm text-text-muted">Weight</div>
                              <div className="font-mono font-bold text-lg text-primary">
                                {customWeights[factorId]?.toFixed(1)}x
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-3">
                            <span className="text-xs text-text-muted w-8">Off</span>
                            <input
                              type="range"
                              min="0"
                              max="2"
                              step="0.1"
                              value={customWeights[factorId] || 1.0}
                              onChange={(e) => updateWeight(factorId, e.target.value)}
                              className="flex-1 h-2 bg-surface rounded-lg appearance-none cursor-pointer accent-primary"
                            />
                            <span className="text-xs text-text-muted w-8 text-right">2x</span>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Save & Saved Formulas */}
          <div className="lg:col-span-1">
            {/* Save New Formula */}
            <div className="glass rounded-lg p-6 border border-border mb-6 sticky top-24">
              <h2 className="font-chivo font-bold text-xl mb-4">Save Formula</h2>
              
              <div className="space-y-4">
                <div>
                  <Label className="text-sm mb-2">Formula Name</Label>
                  <Input
                    placeholder="My Custom System"
                    value={formulaName}
                    onChange={(e) => setFormulaName(e.target.value)}
                    className="bg-surface-highlight border-border"
                  />
                </div>

                <div>
                  <Label className="text-sm mb-2">Description (Optional)</Label>
                  <Input
                    placeholder="Focus on form and jockeys"
                    value={formulaDescription}
                    onChange={(e) => setFormulaDescription(e.target.value)}
                    className="bg-surface-highlight border-border"
                  />
                </div>

                <Button
                  onClick={saveFormula}
                  className="w-full bg-primary text-black font-bold hover:bg-primary/90 hover:shadow-neon transition-all"
                  disabled={!formulaName.trim()}
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Formula
                </Button>

                <div className="pt-3 border-t border-border">
                  <Button
                    onClick={testFormula}
                    variant="outline"
                    className="w-full border-primary text-primary hover:bg-primary/10"
                    disabled={testing}
                  >
                    <PlayCircle className="w-4 h-4 mr-2" />
                    {testing ? 'Testing...' : 'Test with Sample Race'}
                  </Button>
                  <p className="text-xs text-text-muted mt-2 text-center">
                    Test your current weights with sample data
                  </p>
                </div>
              </div>
            </div>

            {/* Saved Formulas */}
            <div className="glass rounded-lg p-6 border border-border">
              <h2 className="font-chivo font-bold text-xl mb-4">
                Saved Formulas ({savedFormulas.length})
              </h2>

              {savedFormulas.length === 0 ? (
                <p className="text-sm text-text-muted text-center py-6">
                  No saved formulas yet
                </p>
              ) : (
                <div className="space-y-3">
                  {savedFormulas.map((formula) => (
                    <div
                      key={formula.id}
                      className="bg-surface-highlight rounded-lg p-3 border border-border hover:border-primary/50 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="font-bold text-sm">{formula.name}</div>
                          {formula.description && (
                            <div className="text-xs text-text-muted">{formula.description}</div>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button
                          onClick={() => loadFormula(formula.id)}
                          size="sm"
                          variant="outline"
                          className="flex-1 border-primary text-primary hover:bg-primary/10 text-xs"
                        >
                          Load
                        </Button>
                        <Button
                          onClick={() => {
                            sessionStorage.setItem('customFormulaId', formula.id);
                            sessionStorage.setItem('customFormulaName', formula.name);
                            navigate('/analysis');
                            toast.info(`Navigate to Analysis to use "${formula.name}"`);
                          }}
                          size="sm"
                          variant="outline"
                          className="border-border text-text-secondary hover:border-primary hover:text-primary text-xs"
                        >
                          <PlayCircle className="w-3 h-3" />
                        </Button>
                        <Button
                          onClick={() => deleteFormula(formula.id, formula.name)}
                          size="sm"
                          variant="ghost"
                          className="text-red-500 hover:text-red-400 text-xs"
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomFormula;
