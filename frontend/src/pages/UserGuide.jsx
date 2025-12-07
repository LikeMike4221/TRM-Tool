import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Book, HelpCircle, Play, Settings, TrendingUp, Globe, Calculator, AlertCircle } from 'lucide-react';

export const UserGuide = () => {
  const [openSection, setOpenSection] = useState('getting-started');

  const sections = [
    { id: 'getting-started', title: 'Getting Started', icon: Play },
    { id: 'features', title: 'Core Features', icon: TrendingUp },
    { id: 'analysis-systems', title: 'Analysis Systems', icon: Calculator },
    { id: 'international', title: 'International Racing', icon: Globe },
    { id: 'troubleshooting', title: 'Troubleshooting', icon: AlertCircle },
    { id: 'faq', title: 'FAQ', icon: HelpCircle },
  ];

  return (
    <div className="min-h-screen bg-background pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Book className="w-10 h-10 text-primary" />
            <h1 className="font-chivo font-black text-4xl md:text-5xl tracking-tight">
              User Guide
            </h1>
          </div>
          <p className="text-lg text-text-secondary">
            Everything you need to master Racing Mail Analytics
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-surface rounded-lg border border-border p-4 sticky top-24">
              <h3 className="font-bold text-sm mb-3 text-primary">Quick Navigation</h3>
              <nav className="space-y-1">
                {sections.map(section => {
                  const Icon = section.icon;
                  return (
                    <button
                      key={section.id}
                      onClick={() => setOpenSection(section.id)}
                      className={`w-full text-left px-3 py-2 rounded text-sm flex items-center gap-2 transition-all ${
                        openSection === section.id
                          ? 'bg-primary/10 text-primary font-bold'
                          : 'text-text-secondary hover:bg-surface-highlight hover:text-primary'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {section.title}
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Getting Started */}
            {openSection === 'getting-started' && (
              <div className="space-y-6">
                <div className="p-6 bg-surface rounded-lg border border-border">
                  <h2 className="font-chivo font-bold text-2xl mb-4 text-primary">Getting Started</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-bold text-lg mb-2">1. Create Your Account</h3>
                      <p className="text-sm text-text-secondary mb-2">
                        Sign up at <Link to="/register" className="text-primary hover:underline">Register</Link> with your email. You must be 18+ years old.
                      </p>
                      <ul className="text-sm text-text-secondary list-disc ml-6 space-y-1">
                        <li>Confirm you are 18+ years old</li>
                        <li>Accept Terms and Responsible Gambling guidelines</li>
                        <li>Verify your email (if required)</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg mb-2">2. Choose Your Plan</h3>
                      <p className="text-sm text-text-secondary mb-2">
                        Start with Free tier to explore, upgrade to Pro for advanced features.
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
                        <div className="p-3 bg-surface-highlight rounded border border-border">
                          <div className="font-bold text-sm text-primary">Free</div>
                          <div className="text-xs text-text-muted">2 analyses/day, CFS only</div>
                        </div>
                        <div className="p-3 bg-surface-highlight rounded border border-primary/30">
                          <div className="font-bold text-sm text-primary">Pro</div>
                          <div className="text-xs text-text-muted">Unlimited + Custom Formulas</div>
                        </div>
                        <div className="p-3 bg-surface-highlight rounded border border-border">
                          <div className="font-bold text-sm text-primary">Enterprise</div>
                          <div className="text-xs text-text-muted">Full Meeting + Priority</div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg mb-2">3. Run Your First Analysis</h3>
                      <ol className="text-sm text-text-secondary list-decimal ml-6 space-y-2">
                        <li>Go to <Link to="/analysis" className="text-primary hover:underline">Analysis</Link> page</li>
                        <li>Select country (e.g., 🇦🇺 Australia)</li>
                        <li>Choose track from dropdown (e.g., Flemington)</li>
                        <li>Enter race number (1-12)</li>
                        <li>Click "Load Sample" for demo or "Auto-Fetch" for live data</li>
                        <li>Review horses and click "Run Analysis"</li>
                      </ol>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Features */}
            {openSection === 'features' && (
              <div className="space-y-6">
                <div className="p-6 bg-surface rounded-lg border border-border">
                  <h2 className="font-chivo font-bold text-2xl mb-4 text-primary">Core Features</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                        🔍 Auto-Fetch Race Data
                      </h3>
                      <p className="text-sm text-text-secondary mb-2">
                        Automatically load race information from live sources (racing.com).
                      </p>
                      <ul className="text-sm text-text-secondary list-disc ml-6 space-y-1">
                        <li>Available for races scheduled today</li>
                        <li>Populates track, horses, jockeys, trainers, odds</li>
                        <li>Falls back to sample data if race not available</li>
                        <li>Best for races happening within 1-2 hours</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                        📅 Today's & Tomorrow's Races
                      </h3>
                      <p className="text-sm text-text-secondary mb-2">
                        Quick access to scheduled meetings.
                      </p>
                      <ul className="text-sm text-text-secondary list-disc ml-6 space-y-1">
                        <li>Click "Today" or "Tomorrow" buttons</li>
                        <li>See list of available races</li>
                        <li>Select and auto-fetch instantly</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                        🏁 Run Full Meeting (Pro+)
                      </h3>
                      <p className="text-sm text-text-secondary mb-2">
                        Analyze ALL races at a meeting in one click.
                      </p>
                      <ul className="text-sm text-text-secondary list-disc ml-6 space-y-1">
                        <li>Analyzes 8-12 races simultaneously</li>
                        <li>Get top pick for each race</li>
                        <li>Perfect for professional punters</li>
                        <li>Results in seconds</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                        ⚙️ Custom Formula Builder (Pro)
                      </h3>
                      <p className="text-sm text-text-secondary mb-2">
                        Create your own scoring models with custom weights.
                      </p>
                      <ul className="text-sm text-text-secondary list-disc ml-6 space-y-1">
                        <li>Adjust 17 different factors</li>
                        <li>Save multiple formulas</li>
                        <li>Test with sample races</li>
                        <li>Use in regular analysis</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Analysis Systems */}
            {openSection === 'analysis-systems' && (
              <div className="space-y-6">
                <div className="p-6 bg-surface rounded-lg border border-border">
                  <h2 className="font-chivo font-bold text-2xl mb-4 text-primary">Analysis Systems</h2>
                  
                  <div className="space-y-6">
                    <div className="p-4 bg-primary/5 border border-primary/30 rounded">
                      <h3 className="font-bold text-lg mb-2">CFS (Comprehensive Form System)</h3>
                      <p className="text-sm text-text-secondary mb-3">
                        Our flagship system analyzing form, class, connections, and patterns.
                      </p>
                      <div className="text-sm text-text-secondary space-y-1">
                        <div><strong>Best For:</strong> Form readers, pattern analysis</div>
                        <div><strong>Factors:</strong> Recent form, jockey/trainer quality, track conditions, market confidence</div>
                        <div><strong>Scoring:</strong> 0-100 points (70+ = strong selection)</div>
                      </div>
                    </div>

                    <div className="p-4 bg-surface-highlight border border-border rounded">
                      <h3 className="font-bold text-lg mb-2">PRS (Performance Rating System)</h3>
                      <p className="text-sm text-text-secondary mb-3">
                        Technical handicapping using performance ratings and class assessment.
                      </p>
                      <div className="text-sm text-text-secondary space-y-1">
                        <div><strong>Best For:</strong> Technical handicappers, class analysis</div>
                        <div><strong>Factors:</strong> Performance ratings, weight adjustments, class levels, trends</div>
                        <div><strong>Scoring:</strong> 0-100 points (75+ = strong selection)</div>
                      </div>
                    </div>

                    <div className="p-4 bg-surface-highlight border border-border rounded">
                      <h3 className="font-bold text-lg mb-2">Hybrid System</h3>
                      <p className="text-sm text-text-secondary mb-3">
                        Combines CFS and PRS for balanced consensus picks.
                      </p>
                      <div className="text-sm text-text-secondary space-y-1">
                        <div><strong>Best For:</strong> Balanced approach, reducing bias</div>
                        <div><strong>Method:</strong> Averages both systems</div>
                        <div><strong>Use Case:</strong> When systems disagree, find middle ground</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* International Racing */}
            {openSection === 'international' && (
              <div className="space-y-6">
                <div className="p-6 bg-surface rounded-lg border border-border">
                  <h2 className="font-chivo font-bold text-2xl mb-4 text-primary">International Racing</h2>
                  
                  <div className="space-y-4">
                    <p className="text-sm text-text-secondary">
                      Access racing from 8 countries with 80+ tracks worldwide.
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <div className="p-3 bg-surface-highlight rounded text-center">
                        <div className="text-2xl mb-1">🇦🇺</div>
                        <div className="text-sm font-bold">Australia</div>
                        <div className="text-xs text-text-muted">51 tracks</div>
                      </div>
                      <div className="p-3 bg-surface-highlight rounded text-center">
                        <div className="text-2xl mb-1">🇬🇧</div>
                        <div className="text-sm font-bold">UK</div>
                        <div className="text-xs text-text-muted">12 tracks</div>
                      </div>
                      <div className="p-3 bg-surface-highlight rounded text-center">
                        <div className="text-2xl mb-1">🇺🇸</div>
                        <div className="text-sm font-bold">USA</div>
                        <div className="text-xs text-text-muted">10 tracks</div>
                      </div>
                      <div className="p-3 bg-surface-highlight rounded text-center">
                        <div className="text-2xl mb-1">🇭🇰</div>
                        <div className="text-sm font-bold">Hong Kong</div>
                        <div className="text-xs text-text-muted">2 tracks</div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg mb-2">How to Use:</h3>
                      <ol className="text-sm text-text-secondary list-decimal ml-6 space-y-1">
                        <li>Click country flag (e.g., 🇬🇧 UK)</li>
                        <li>Select track from dropdown (e.g., Ascot)</li>
                        <li>Enter race number</li>
                        <li>Use Auto-Fetch or Load Sample</li>
                      </ol>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Troubleshooting */}
            {openSection === 'troubleshooting' && (
              <div className="space-y-6">
                <div className="p-6 bg-surface rounded-lg border border-border">
                  <h2 className="font-chivo font-bold text-2xl mb-4 text-primary">Troubleshooting</h2>
                  
                  <div className="space-y-4">
                    <div className="p-4 bg-yellow-500/5 border border-yellow-500/30 rounded">
                      <h3 className="font-bold mb-2">🔴 "Live data unavailable"</h3>
                      <p className="text-sm text-text-secondary mb-2">
                        <strong>Solution:</strong> This is normal. Live data only available for races scheduled today within 1-2 hours of start.
                      </p>
                      <ul className="text-sm text-text-secondary list-disc ml-6 space-y-1">
                        <li>Click "Today's Races" to see what's available</li>
                        <li>Use "Load Sample" for demo data (works identically)</li>
                        <li>Visit racing.com first to find live races</li>
                      </ul>
                    </div>

                    <div className="p-4 bg-yellow-500/5 border border-yellow-500/30 rounded">
                      <h3 className="font-bold mb-2">🔴 Analysis won't run</h3>
                      <p className="text-sm text-text-secondary mb-2">
                        <strong>Check:</strong>
                      </p>
                      <ul className="text-sm text-text-secondary list-disc ml-6 space-y-1">
                        <li>Track name entered correctly</li>
                        <li>Race number is 1-12</li>
                        <li>At least 2 horses added</li>
                        <li>You haven't exceeded daily limit (Free tier: 2/day)</li>
                      </ul>
                    </div>

                    <div className="p-4 bg-yellow-500/5 border border-yellow-500/30 rounded">
                      <h3 className="font-bold mb-2">🔴 Can't access Custom Formulas</h3>
                      <p className="text-sm text-text-secondary mb-2">
                        <strong>Reason:</strong> Custom Formula Builder is a Pro feature.
                      </p>
                      <p className="text-sm text-text-secondary">
                        <strong>Solution:</strong> Upgrade to Pro tier at <Link to="/pricing" className="text-primary hover:underline">Pricing</Link>
                      </p>
                    </div>

                    <div className="p-4 bg-yellow-500/5 border border-yellow-500/30 rounded">
                      <h3 className="font-bold mb-2">🔴 Payment issues</h3>
                      <p className="text-sm text-text-secondary mb-2">
                        <strong>Contact:</strong> <a href="mailto:support@theracingmail.com.au" className="text-primary hover:underline">support@theracingmail.com.au</a>
                      </p>
                      <p className="text-sm text-text-secondary">
                        Include: Account email, error message, transaction ID (if any)
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* FAQ */}
            {openSection === 'faq' && (
              <div className="space-y-6">
                <div className="p-6 bg-surface rounded-lg border border-border">
                  <h2 className="font-chivo font-bold text-2xl mb-4 text-primary">Frequently Asked Questions</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-bold mb-1">Q: How accurate is the analysis?</h3>
                      <p className="text-sm text-text-secondary">
                        Our systems provide professional-grade analysis based on available form data. Accuracy improves with more comprehensive horse history (10+ starts). Always verify current conditions before betting.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-bold mb-1">Q: Can I use this for betting?</h3>
                      <p className="text-sm text-text-secondary">
                        Yes, but remember: This is for informational and entertainment purposes. Gambling involves risk. Never bet more than you can afford to lose. See <Link to="/responsible-gambling" className="text-primary hover:underline">Responsible Gambling</Link>.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-bold mb-1">Q: What's the difference between Free and Pro?</h3>
                      <p className="text-sm text-text-secondary mb-1">
                        <strong>Free:</strong> 2 analyses/day, CFS system only<br/>
                        <strong>Pro:</strong> Unlimited analyses, all systems (CFS, PRS, Hybrid), Custom Formula Builder, priority support
                      </p>
                    </div>

                    <div>
                      <h3 className="font-bold mb-1">Q: Can I get a refund?</h3>
                      <p className="text-sm text-text-secondary">
                        No. All sales are final. See our <Link to="/refund-policy" className="text-primary hover:underline">Refund Policy</Link>. You can cancel anytime to stop future charges.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-bold mb-1">Q: How do I cancel my subscription?</h3>
                      <p className="text-sm text-text-secondary">
                        Go to Dashboard → Settings → Subscription → Cancel. You'll retain access until the end of your billing period.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-bold mb-1">Q: Is my payment information secure?</h3>
                      <p className="text-sm text-text-secondary">
                        Yes. We use Stripe for payment processing (PCI DSS Level 1 certified). We never see or store your full credit card details.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Contact Support */}
            <div className="p-6 bg-primary/10 border border-primary/30 rounded-lg">
              <h3 className="font-bold text-lg mb-2 text-primary">Still Need Help?</h3>
              <p className="text-sm text-text-secondary mb-3">
                Our support team is here to assist you.
              </p>
              <div className="flex items-center gap-4">
                <a 
                  href="mailto:support@theracingmail.com.au"
                  className="px-4 py-2 bg-primary text-black font-bold rounded hover:bg-primary/90 transition-all text-sm"
                >
                  Email Support
                </a>
                <Link 
                  to="/responsible-gambling"
                  className="text-sm text-primary hover:underline"
                >
                  Problem Gambling Help →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserGuide;
