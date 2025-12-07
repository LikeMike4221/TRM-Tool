import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { analysisAPI, dataAPI } from '../lib/api';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { toast } from 'sonner';
import { PlayCircle, Plus, Trash2, TrendingUp, Award } from 'lucide-react';
import { RACING_COUNTRIES, getTracksByCountry, getMajorTracks, getAustralianTracksByState, getStateFullName } from '../data/tracks';

export const Analysis = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [analysisSystem, setAnalysisSystem] = useState('cfs');
  const [customFormulaId, setCustomFormulaId] = useState(null);
  const [customFormulaName, setCustomFormulaName] = useState('');
  const resultsRef = React.useRef(null);
  
  // Race data
  const [track, setTrack] = useState('');
  const [raceNumber, setRaceNumber] = useState('');
  
  // Horses array
  const [horses, setHorses] = useState([
    { name: '', barrier: '', weight: '', jockey: '', trainer: '', current_odds: '', last_starts: [], career_stats: {} }
  ]);

  const [loadingSampleData, setLoadingSampleData] = useState(false);
  const [showingMeetings, setShowingMeetings] = useState(false);
  const [runningFullMeeting, setRunningFullMeeting] = useState(false);
  const [meetingResults, setMeetingResults] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState('AU');
  const [availableTracks, setAvailableTracks] = useState([]);
  const [showTrackSelector, setShowTrackSelector] = useState(false);

  // Check for custom formula from session storage
  useEffect(() => {
    const formulaId = sessionStorage.getItem('customFormulaId');
    const formulaName = sessionStorage.getItem('customFormulaName');
    if (formulaId && formulaName && (user?.subscription_tier === 'pro' || user?.subscription_tier === 'enterprise')) {
      setCustomFormulaId(formulaId);
      setCustomFormulaName(formulaName);
      setAnalysisSystem('custom');
      toast.info(`Using custom formula: ${formulaName}`);
      // Clear from session storage
      sessionStorage.removeItem('customFormulaId');
      sessionStorage.removeItem('customFormulaName');
    }
  }, [user]);

  // Update available tracks when country changes
  useEffect(() => {
    if (selectedCountry === 'AU') {
      // For Australia, get all tracks (we'll group by state in UI)
      const tracks = getTracksByCountry('AU');
      setAvailableTracks(tracks);
    } else {
      // For other countries, show major tracks
      const tracks = getMajorTracks(selectedCountry);
      setAvailableTracks(tracks);
    }
  }, [selectedCountry]);

  const handleCountryChange = (countryCode) => {
    setSelectedCountry(countryCode);
    setTrack(''); // Clear current track
    setShowTrackSelector(true);
  };

  const handleTrackSelect = (trackName) => {
    setTrack(trackName);
    setShowTrackSelector(false);
  };

  const addHorse = () => {
    setHorses([...horses, { 
      name: '', barrier: '', weight: '', jockey: '', trainer: '', current_odds: '',
      last_starts: [], career_stats: {}
    }]);
  };

  const removeHorse = (index) => {
    const newHorses = horses.filter((_, i) => i !== index);
    setHorses(newHorses);
  };

  const updateHorse = (index, field, value) => {
    const newHorses = [...horses];
    newHorses[index][field] = value;
    setHorses(newHorses);
  };

  const loadSampleRace = async () => {
    setLoadingSampleData(true);
    try {
      const response = await dataAPI.getRaceCard('Flemington', 1);
      const raceCard = response.data;
      
      setTrack(raceCard.track);
      setRaceNumber(raceCard.race_number.toString());
      
      const horsesData = raceCard.horses.map(h => ({
        name: h.name,
        barrier: h.barrier.toString(),
        weight: h.weight.toString(),
        jockey: h.jockey,
        trainer: h.trainer,
        current_odds: h.current_odds ? h.current_odds.toString() : '',
        last_starts: h.last_starts || [],
        career_stats: h.career_stats || {}
      }));
      
      setHorses(horsesData);
      toast.success('Sample race loaded');
    } catch (error) {
      toast.error('Failed to load sample race');
    } finally {
      setLoadingSampleData(false);
    }
  };

  const showTodaysRaces = async () => {
    setShowingMeetings(true);
    try {
      const response = await dataAPI.getTodaysMeetings();
      const meetings = response.data.meetings || [];
      const dateLabel = response.data.date_label || 'Today';
      
      if (meetings.length > 0) {
        const raceList = meetings.slice(0, 5).map(m => 
          `${m.track} R${m.race_number} (${m.distance}m)`
        ).join(', ');
        toast.info(`${dateLabel}'s Races: ${raceList}`, { duration: 8000 });
      } else {
        toast.warning(`No scheduled races found for ${dateLabel.toLowerCase()}. Use "Load Sample" for demo data.`);
      }
    } catch (error) {
      toast.error('Could not fetch today\'s schedule');
    } finally {
      setShowingMeetings(false);
    }
  };

  const showTomorrowsRaces = async () => {
    setShowingMeetings(true);
    try {
      const response = await dataAPI.getTomorrowsMeetings();
      const meetings = response.data.meetings || [];
      const dateLabel = response.data.date_label || 'Tomorrow';
      
      if (meetings.length > 0) {
        const raceList = meetings.slice(0, 5).map(m => 
          `${m.track} R${m.race_number} (${m.distance}m)`
        ).join(', ');
        toast.info(`${dateLabel}'s Races: ${raceList}`, { duration: 8000 });
      } else {
        toast.warning(`No scheduled races found for ${dateLabel.toLowerCase()}. Check back later.`);
      }
    } catch (error) {
      toast.error('Could not fetch tomorrow\'s schedule');
    } finally {
      setShowingMeetings(false);
    }
  };

  const runFullMeeting = async () => {
    if (!track || track.trim() === '') {
      toast.error('Please enter a track name first');
      return;
    }

    setRunningFullMeeting(true);
    setMeetingResults(null);

    try {
      const response = await dataAPI.runFullMeeting({
        track: track,
        date: new Date().toISOString().split('T')[0],
        system: analysisSystem === 'custom' ? 'cfs' : analysisSystem
      });

      const data = response.data;
      setMeetingResults(data);
      
      toast.success(`🏁 Analyzed ${data.num_races} races at ${track}!`, {
        description: `Processed in ${data.processing_time.toFixed(2)}s`
      });

      // Scroll to results
      setTimeout(() => {
        const resultsElement = document.getElementById('meeting-results');
        if (resultsElement) {
          resultsElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);

    } catch (error) {
      toast.error('Failed to analyze full meeting', {
        description: error.response?.data?.detail || 'Please try again'
      });
    } finally {
      setRunningFullMeeting(false);
    }
  };

  const autoFetchRace = async () => {
    if (!track || !raceNumber) {
      toast.error('Please enter track name and race number first');
      return;
    }

    setLoadingSampleData(true);
    try {
      const response = await dataAPI.autoFetchRace(track, parseInt(raceNumber));
      const result = response.data;
      
      if (result.success) {
        const raceCard = result.data;
        
        // Update horses
        if (raceCard.horses && raceCard.horses.length > 0) {
          const horsesData = raceCard.horses.map(h => ({
            name: h.name || '',
            barrier: h.barrier?.toString() || '',
            weight: h.weight?.toString() || '57.0',
            jockey: h.jockey || '',
            trainer: h.trainer || '',
            current_odds: h.current_odds ? h.current_odds.toString() : '',
            last_starts: h.last_starts || [],
            career_stats: h.career_stats || {}
          }));
          
          setHorses(horsesData);
          
          if (result.source === 'live') {
            toast.success(`✅ Live race data loaded for ${track} R${raceNumber}!`, {
              description: 'Using real-time data from racing.com'
            });
          } else {
            toast.info(`📋 ${track} R${raceNumber} - Using Sample Data`, {
              description: 'Live race not found on racing.com. Loaded realistic sample data for demonstration. Visit racing.com to find races happening now.',
              duration: 6000
            });
          }
        } else {
          toast.warning('No horse data found. Try another race or use sample data.');
        }
      }
    } catch (error) {
      const errorMsg = error.response?.data?.detail || 'Failed to fetch race data';
      toast.error(errorMsg);
      toast.info('Tip: Try "Load Sample" to test with demo data');
    } finally {
      setLoadingSampleData(false);
    }
  };

  const runAnalysis = async () => {
    // Validation
    if (!track || !distance || !raceClass || !trackCondition) {
      toast.error('Please fill in all race details');
      return;
    }

    if (horses.length === 0 || !horses[0].name) {
      toast.error('Please add at least one horse');
      return;
    }

    setLoading(true);
    setResults(null);

    try {
      const raceData = {
        track,
        race_number: parseInt(raceNumber),
        distance: 1400, // Default distance
        race_class: 'BM78', // Default class
        track_condition: 'Good 4', // Default condition
        horses: horses.map(h => ({
          name: h.name,
          barrier: parseInt(h.barrier) || 1,
          weight: parseFloat(h.weight) || 57.0,
          jockey: h.jockey,
          trainer: h.trainer,
          current_odds: h.current_odds ? parseFloat(h.current_odds) : null,
          last_starts: h.last_starts || [],
          career_stats: h.career_stats || { starts: 0, wins: 0, places: 0, earnings: 0 }
        }))
      };

      let response;
      if (analysisSystem === 'custom' && customFormulaId) {
        // Use custom formula endpoint
        response = await analysisAPI.runCustomAnalysis({
          formula_id: customFormulaId,
          race_data: raceData
        });
      } else {
        // Use standard analysis endpoint
        const payload = {
          race_data: raceData,
          system: analysisSystem
        };
        response = await analysisAPI.runAnalysis(payload);
      }
      setResults(response.data);
      toast.success('Analysis complete!');
      
      // Scroll results into view
      setTimeout(() => {
        if (resultsRef.current) {
          resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } catch (error) {
      const message = error.response?.data?.detail || 'Analysis failed';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background pt-24 pb-12 px-4" data-testid="analysis-page">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-chivo font-black text-4xl md:text-5xl tracking-tight mb-2">
            Race Analysis
          </h1>
          <p className="text-text-secondary mb-4">
            Run comprehensive form analysis on any race using professional systems
          </p>
          
          {/* Responsible Gambling Reminder */}
          <div className="p-3 bg-yellow-500/5 border border-yellow-500/20 rounded-lg mb-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 flex-1">
                <span className="text-yellow-500 text-sm">⚠️</span>
                <p className="text-xs text-text-secondary">
                  <strong className="text-yellow-500">Gamble Responsibly</strong> • For entertainment only • Never bet more than you can afford to lose
                </p>
              </div>
              <Link 
                to="/responsible-gambling" 
                className="text-xs text-primary hover:underline whitespace-nowrap font-bold"
              >
                Get Help →
              </Link>
            </div>
          </div>

          {/* Professional Analysis Disclaimer */}
          <div className="p-4 bg-surface-highlight border border-primary/30 rounded-lg mb-4">
            <div className="flex items-start gap-3">
              <div className="text-2xl">📊</div>
              <div className="flex-1">
                <p className="text-sm font-bold text-primary mb-2">Understanding Your Analysis</p>
                <div className="text-xs text-text-secondary space-y-2">
                  <p>
                    <strong className="text-primary">Data Currency:</strong> Our analysis is based on information available at the time of data collection. Racing conditions, jockey changes, track conditions, and odds can change significantly between analysis and race time.
                  </p>
                  <p>
                    <strong className="text-primary">Form Depth Matters:</strong> The quality of analysis improves with more comprehensive form data. Horses with extensive racing history (10+ starts) and detailed last-start information produce more accurate ratings than those with limited exposed form.
                  </p>
                  <p>
                    <strong className="text-primary">Pre-Race Updates:</strong> Always verify current race conditions, scratching, barrier changes, and market movements immediately before betting. Late changes can significantly impact outcomes.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Live Data Explainer */}
          <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
            <div className="flex items-start gap-3">
              <div className="text-xl">ℹ️</div>
              <div className="flex-1">
                <p className="text-sm font-bold text-blue-400 mb-1">About Live Data</p>
                <p className="text-xs text-text-secondary">
                  Live race data is fetched from <strong>racing.com</strong> for races happening today. If a race isn't currently available, the system uses <strong>high-quality sample data</strong> that works identically for all analysis features. For best results, visit racing.com first to find races happening now, then use Auto-Fetch.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Input Form */}
          <div className="lg:col-span-2">
            <div className="glass rounded-lg p-6 border border-border mb-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-chivo font-bold text-2xl">Race Details</h2>
                <div className="flex items-center gap-3">
                  {/* Date Selector Group */}
                  <div className="flex items-center gap-1 p-1 bg-surface-highlight rounded-lg border border-border">
                    <button
                      onClick={showTodaysRaces}
                      disabled={showingMeetings}
                      className="px-3 py-1.5 text-xs font-bold rounded transition-all hover:shadow-neon disabled:opacity-50 bg-primary/10 border border-primary/30 text-primary hover:bg-primary/20"
                    >
                      {showingMeetings ? '⏳' : '📅 Today'}
                    </button>
                    <button
                      onClick={showTomorrowsRaces}
                      disabled={showingMeetings}
                      className="px-3 py-1.5 text-xs font-bold rounded transition-all hover:shadow-neon disabled:opacity-50 bg-primary/10 border border-primary/30 text-primary hover:bg-primary/20"
                    >
                      {showingMeetings ? '⏳' : '📅 Tomorrow'}
                    </button>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="h-6 w-px bg-border"></div>
                  
                  <Button
                    onClick={autoFetchRace}
                    className="bg-primary text-black font-bold hover:bg-primary/90 hover:shadow-neon transition-all"
                    disabled={loadingSampleData || !track || !raceNumber || track.trim() === '' || raceNumber.trim() === ''}
                    data-testid="auto-fetch-btn"
                  >
                    {loadingSampleData ? '⏳ Fetching...' : '🔍 Auto-Fetch Race'}
                  </Button>
                  
                  <Button
                    onClick={loadSampleRace}
                    variant="outline"
                    className="border-border text-text-secondary hover:border-primary hover:text-primary"
                    disabled={loadingSampleData}
                    data-testid="load-sample-btn"
                  >
                    Load Sample
                  </Button>
                </div>
              </div>

              {/* Analysis System Selector */}
              <div className="mb-6 p-4 bg-surface-highlight rounded-lg border border-border">
                <Label className="text-sm font-medium mb-3 block">Analysis System</Label>
                <div className={`grid gap-3 ${(user?.subscription_tier === 'pro' || user?.subscription_tier === 'enterprise') ? 'grid-cols-4' : 'grid-cols-3'}`}>
                  <button
                    onClick={() => setAnalysisSystem('cfs')}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      analysisSystem === 'cfs'
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border bg-surface text-text-secondary hover:border-primary/50'
                    }`}
                    data-testid="system-cfs"
                  >
                    <div className="font-bold text-sm mb-1">CFS</div>
                    <div className="text-xs opacity-80">Form System</div>
                  </button>
                  <button
                    onClick={() => setAnalysisSystem('prs')}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      analysisSystem === 'prs'
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border bg-surface text-text-secondary hover:border-primary/50'
                    }`}
                    data-testid="system-prs"
                  >
                    <div className="font-bold text-sm mb-1">PRS</div>
                    <div className="text-xs opacity-80">Performance</div>
                  </button>
                  <button
                    onClick={() => setAnalysisSystem('hybrid')}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      analysisSystem === 'hybrid'
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border bg-surface text-text-secondary hover:border-primary/50'
                    }`}
                    data-testid="system-hybrid"
                  >
                    <div className="font-bold text-sm mb-1">Hybrid</div>
                    <div className="text-xs opacity-80">Both Systems</div>
                  </button>
                  {(user?.subscription_tier === 'pro' || user?.subscription_tier === 'enterprise') && (
                    <button
                      onClick={() => {
                        if (!customFormulaId) {
                          toast.info('Go to Custom Formula Builder to create a formula first');
                          return;
                        }
                        setAnalysisSystem('custom');
                      }}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        analysisSystem === 'custom'
                          ? 'border-yellow-500 bg-yellow-500/10 text-yellow-500'
                          : 'border-border bg-surface text-text-secondary hover:border-yellow-500/50'
                      }`}
                      data-testid="system-custom"
                    >
                      <div className="font-bold text-sm mb-1">Custom</div>
                      <div className="text-xs opacity-80">{customFormulaName || 'Your Formula'}</div>
                    </button>
                  )}
                </div>
              </div>

              {/* Instructions */}
              <div className="mb-4 p-3 bg-surface-highlight border border-border rounded-lg">
                <div className="flex items-start gap-3">
                  <div className="text-2xl">💡</div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-primary mb-2">Getting Live Race Data:</p>
                    <ol className="text-xs text-text-secondary space-y-1 ml-4 list-decimal">
                      <li>Visit <a href="https://www.racing.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">racing.com</a> to see today's actual races</li>
                      <li>Find a race happening soon (e.g., "Flemington Race 5")</li>
                      <li>Enter that track name and race number here</li>
                      <li>Click <span className="font-bold text-primary">"Auto-Fetch"</span> - if the race is live, data loads automatically!</li>
                    </ol>
                    <p className="text-xs text-text-muted mt-2">
                      <span className="font-bold">💡 Quick Demo:</span> Click <span className="font-mono bg-surface px-1 rounded">"Load Sample"</span> for instant realistic demo data - works perfectly for testing all features!
                    </p>
                  </div>
                </div>
              </div>

              {/* International Track Selector */}
              <div className="mb-6 p-4 bg-surface-highlight rounded-lg border border-border">
                <div className="flex items-center justify-between mb-4">
                  <Label className="text-sm font-medium">🌍 International Racing</Label>
                  <button
                    onClick={runFullMeeting}
                    disabled={runningFullMeeting || !track}
                    className="px-4 py-2 bg-yellow-500/10 border border-yellow-500/30 text-yellow-500 rounded-lg text-sm font-bold hover:bg-yellow-500/20 hover:shadow-neon transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {runningFullMeeting ? '⏳ Analyzing...' : '🏁 Run Full Meeting'}
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Country Selector */}
                  <div className="space-y-2">
                    <Label className="text-xs text-text-muted">Country</Label>
                    <div className="grid grid-cols-4 gap-1">
                      {RACING_COUNTRIES.map(country => (
                        <button
                          key={country.code}
                          onClick={() => handleCountryChange(country.code)}
                          className={`p-2 rounded-lg border-2 transition-all text-center ${
                            selectedCountry === country.code
                              ? 'border-primary bg-primary/10 shadow-neon'
                              : 'border-border bg-surface hover:border-primary/50'
                          }`}
                          title={country.name}
                        >
                          <div className="text-2xl">{country.flag}</div>
                          <div className="text-xs font-bold mt-1">{country.code}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  {/* Track Selector */}
                  <div className="space-y-2">
                    <Label className="text-xs text-text-muted">Track</Label>
                    <div className="relative">
                      <Input
                        value={track}
                        onChange={(e) => setTrack(e.target.value)}
                        onFocus={() => setShowTrackSelector(true)}
                        placeholder="Select or type track name"
                        className="bg-surface border-border"
                        data-testid="track-input"
                      />
                      {showTrackSelector && availableTracks.length > 0 && (
                        <div className="absolute z-10 w-full mt-1 bg-surface border border-border rounded-lg shadow-lg max-h-80 overflow-y-auto">
                          {selectedCountry === 'AU' ? (
                            // Australian tracks grouped by state
                            Object.entries(getAustralianTracksByState()).map(([stateCode, stateTracks]) => (
                              <div key={stateCode}>
                                <div className="px-3 py-2 bg-surface-highlight border-b border-border sticky top-0">
                                  <div className="text-xs font-bold text-primary">{stateCode} - {getStateFullName(stateCode)}</div>
                                </div>
                                {stateTracks.map((t, idx) => (
                                  <button
                                    key={`${stateCode}-${idx}`}
                                    onClick={() => handleTrackSelect(t.name)}
                                    className="w-full px-4 py-2 text-left text-sm hover:bg-primary/10 hover:text-primary transition-all border-b border-border/50 last:border-0"
                                  >
                                    <div className="flex items-center justify-between">
                                      <div>
                                        <div className="font-bold">{t.name}</div>
                                        <div className="text-xs text-text-muted">{t.city}</div>
                                      </div>
                                      {t.major && <span className="text-yellow-500">⭐</span>}
                                    </div>
                                  </button>
                                ))}
                              </div>
                            ))
                          ) : (
                            // Other countries - simple list
                            availableTracks.map((t, idx) => (
                              <button
                                key={idx}
                                onClick={() => handleTrackSelect(t.name)}
                                className="w-full px-3 py-2 text-left text-sm hover:bg-primary/10 hover:text-primary transition-all border-b border-border last:border-0"
                              >
                                <div className="font-bold">{t.name}</div>
                                <div className="text-xs text-text-muted">
                                  {t.city} {t.state || t.region} {t.major && '⭐'}
                                </div>
                              </button>
                            ))
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Race Number */}
                  <div className="space-y-2">
                    <Label className="text-xs text-text-muted">Race Number</Label>
                    <Input
                      type="number"
                      value={raceNumber}
                      onChange={(e) => setRaceNumber(e.target.value)}
                      placeholder="1-12"
                      min="1"
                      max="12"
                      className="bg-surface border-border"
                      data-testid="race-number-input"
                    />
                  </div>
                </div>
              </div>

            </div>

            {/* Horses */}
            <div className="glass rounded-lg p-6 border border-border">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-chivo font-bold text-2xl">Horses ({horses.length})</h2>
                <Button
                  onClick={addHorse}
                  size="sm"
                  className="bg-primary text-black font-bold hover:bg-primary/90"
                  data-testid="add-horse-btn"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Horse
                </Button>
              </div>

              <div className="space-y-4">
                {horses.map((horse, idx) => (
                  <div key={idx} className="border border-border rounded-lg p-4 bg-surface-highlight">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono font-bold">Horse #{idx + 1}</span>
                      {horses.length > 1 && (
                        <Button
                          onClick={() => removeHorse(idx)}
                          variant="ghost"
                          size="sm"
                          className="text-red-500 hover:text-red-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="md:col-span-3">
                        <Input
                          placeholder="Horse Name"
                          value={horse.name}
                          onChange={(e) => updateHorse(idx, 'name', e.target.value)}
                          className="bg-surface border-border"
                          data-testid={`horse-${idx}-name`}
                        />
                      </div>
                      <Input
                        type="number"
                        placeholder="Barrier"
                        value={horse.barrier}
                        onChange={(e) => updateHorse(idx, 'barrier', e.target.value)}
                        className="bg-surface border-border"
                        data-testid={`horse-${idx}-barrier`}
                      />
                      <Input
                        type="number"
                        step="0.5"
                        placeholder="Weight (kg)"
                        value={horse.weight}
                        onChange={(e) => updateHorse(idx, 'weight', e.target.value)}
                        className="bg-surface border-border"
                        data-testid={`horse-${idx}-weight`}
                      />
                      <Input
                        type="number"
                        step="0.1"
                        placeholder="Odds"
                        value={horse.current_odds}
                        onChange={(e) => updateHorse(idx, 'current_odds', e.target.value)}
                        className="bg-surface border-border"
                        data-testid={`horse-${idx}-odds`}
                      />
                      <Input
                        placeholder="Jockey"
                        value={horse.jockey}
                        onChange={(e) => updateHorse(idx, 'jockey', e.target.value)}
                        className="bg-surface border-border md:col-span-3"
                        data-testid={`horse-${idx}-jockey`}
                      />
                      <Input
                        placeholder="Trainer"
                        value={horse.trainer}
                        onChange={(e) => updateHorse(idx, 'trainer', e.target.value)}
                        className="bg-surface border-border md:col-span-3"
                        data-testid={`horse-${idx}-trainer`}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <Button
                onClick={runAnalysis}
                className="w-full mt-6 bg-primary text-black font-bold hover:bg-primary/90 hover:shadow-neon transition-all text-lg py-6"
                disabled={loading}
                data-testid="run-analysis-btn"
              >
                {loading ? (
                  <>Analyzing...</>
                ) : (
                  <>
                    <PlayCircle className="w-5 h-5 mr-2" />
                    Run Analysis
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-1" ref={resultsRef}>
            {results ? (
              <div className="glass rounded-lg p-6 border border-border sticky top-24" data-testid="analysis-results-panel">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-chivo font-bold text-2xl">Results</h2>
                  <span className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-xs font-mono font-bold text-primary">
                    {results.system_used?.replace('_', '-').toUpperCase() || 'ANALYSIS'}
                  </span>
                </div>

                {/* Top Pick */}
                {results.top_pick && (
                  <div className="mb-6 p-4 bg-primary/10 border border-primary/30 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <Award className="w-5 h-5 text-primary" />
                      <span className="text-sm text-primary uppercase font-bold tracking-wider">Top Pick</span>
                    </div>
                    <h3 className="font-chivo font-bold text-2xl mb-1">
                      {results.top_pick.horse_name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-3xl font-bold text-primary">
                        {results.top_pick.scores.total.toFixed(1)}
                      </span>
                      <div className="text-right">
                        <div className="text-xs text-text-muted">Fair Price</div>
                        <div className="font-mono font-bold">${results.top_pick.fair_price.toFixed(2)}</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* All Results */}
                <div className="space-y-3">
                  {results.results.map((result, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-lg border ${
                        idx === 0
                          ? 'bg-primary/5 border-primary/40'
                          : 'bg-surface border-border'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="font-mono font-bold text-lg">{result.horse_name}</div>
                          <div className="text-xs text-text-muted">
                            {result.jockey}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-mono font-bold text-xl text-primary">
                            {result.scores.total.toFixed(1)}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs mb-2">
                        <div>
                          <span className="text-text-muted">Fair:</span>
                          <span className="font-mono font-bold ml-1">${result.fair_price.toFixed(2)}</span>
                        </div>
                        {result.market_price && (
                          <div>
                            <span className="text-text-muted">Market:</span>
                            <span className="font-mono font-bold ml-1">${result.market_price.toFixed(2)}</span>
                          </div>
                        )}
                      </div>

                      <span className={`inline-block px-2 py-1 rounded text-xs font-bold ${
                        result.recommendation.includes('VALUE') || result.recommendation.includes('BET')
                          ? 'bg-primary/10 text-primary'
                          : 'bg-zinc-800 text-zinc-400'
                      }`}>
                        {result.recommendation.replace(/_/g, ' ')}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-border space-y-3">
                  <div className="p-3 bg-blue-500/5 border border-blue-500/20 rounded">
                    <p className="text-xs text-text-secondary">
                      <strong className="text-blue-400">⏱️ Time-Sensitive:</strong> Verify current race conditions, scratchings, and market movements before betting. Analysis based on data at time of collection.
                    </p>
                  </div>
                  <div className="text-xs text-text-muted">
                    Processing time: {results.processing_time?.toFixed(2)}s
                  </div>
                </div>
              </div>
            ) : (
              <div className="glass rounded-lg p-12 border border-border text-center sticky top-24">
                <TrendingUp className="w-16 h-16 text-primary/30 mx-auto mb-4" />
                <p className="text-text-secondary">
                  Fill in race details and run analysis to see results
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Full Meeting Results */}
        {meetingResults && (
          <div id="meeting-results" className="mt-8 animate-fade-in">
            <div className="p-6 bg-surface-highlight rounded-lg border border-border mb-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-chivo font-bold text-3xl mb-2">
                    🏁 {meetingResults.track} Meeting Results
                  </h2>
                  <p className="text-sm text-text-secondary">
                    {meetingResults.num_races} races analyzed in {meetingResults.processing_time.toFixed(2)}s using {meetingResults.system.toUpperCase()} system
                  </p>
                </div>
                <button
                  onClick={() => setMeetingResults(null)}
                  className="px-4 py-2 bg-surface border border-border rounded-lg text-sm hover:border-primary hover:text-primary transition-all"
                >
                  ✕ Close
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {meetingResults.results.map((race, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-surface rounded-lg border border-border hover:border-primary/50 transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-chivo font-bold text-xl">
                      Race {race.race_number}
                    </h3>
                    {race.status === 'analyzed' ? (
                      <span className="px-2 py-1 bg-primary/10 border border-primary/30 rounded text-xs text-primary font-bold">
                        ✓ ANALYZED
                      </span>
                    ) : (
                      <span className="px-2 py-1 bg-surface-highlight border border-border rounded text-xs text-text-muted">
                        NO DATA
                      </span>
                    )}
                  </div>

                  <div className="text-xs text-text-muted mb-3">
                    {race.distance}m • {race.race_class} • {race.num_runners} runners
                  </div>

                  {race.top_pick ? (
                    <>
                      <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg mb-2">
                        <div className="flex items-center gap-2 mb-1">
                          <Award className="w-4 h-4 text-primary" />
                          <span className="text-xs text-primary font-bold">TOP PICK</span>
                        </div>
                        <div className="font-chivo font-bold text-lg">
                          {race.top_pick.horse_name}
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <span className="font-mono text-2xl font-bold text-primary">
                            {race.top_pick.scores.total.toFixed(1)}
                          </span>
                          <span className="text-xs text-text-secondary">
                            ${race.top_pick.fair_price.toFixed(2)}
                          </span>
                        </div>
                      </div>

                      {race.all_results && race.all_results.length > 1 && (
                        <div className="space-y-1">
                          <div className="text-xs text-text-muted font-bold mb-1">Other Contenders:</div>
                          {race.all_results.slice(1, 3).map((horse, hIdx) => (
                            <div
                              key={hIdx}
                              className="flex items-center justify-between text-xs p-2 bg-surface-highlight rounded"
                            >
                              <span className="font-medium">{horse.horse_name}</span>
                              <span className="font-mono text-primary">{horse.scores.total.toFixed(1)}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <p className="text-xs text-text-muted italic">{race.message || 'Race card not available'}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Analysis;
