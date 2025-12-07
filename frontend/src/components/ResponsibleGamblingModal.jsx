import React, { useState, useEffect } from 'react';
import { AlertTriangle, Shield, X } from 'lucide-react';
import { Button } from './ui/button';

export const ResponsibleGamblingModal = ({ user, onAcknowledge }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasRead, setHasRead] = useState(false);

  useEffect(() => {
    if (user && !user.gambling_disclaimer_acknowledged) {
      // Show modal after 1 second delay
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [user]);

  const handleAcknowledge = () => {
    if (hasRead) {
      onAcknowledge();
      setIsOpen(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-surface rounded-lg border-2 border-yellow-500/30 shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-surface border-b border-border p-6 z-10">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-yellow-500" />
              <div>
                <h2 className="font-chivo font-bold text-2xl text-yellow-500">
                  Important Notice
                </h2>
                <p className="text-sm text-text-secondary mt-1">
                  Please read carefully before continuing
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Warning Banner */}
          <div className="p-4 bg-red-500/10 border-2 border-red-500/30 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-lg text-red-400 mb-2">
                  Gambling Can Be Addictive
                </h3>
                <p className="text-sm text-text-secondary">
                  This platform provides racing analysis for <strong>entertainment purposes only</strong>. 
                  Gambling involves significant risk and is not a solution to financial problems.
                </p>
              </div>
            </div>
          </div>

          {/* Key Points */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg text-primary">You Must Acknowledge:</h3>
            
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-surface-highlight rounded border border-border">
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-primary font-bold text-sm">1</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-text-secondary">
                    <strong className="text-primary">You are 18 years or older</strong> and legally permitted to gamble in your jurisdiction
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-surface-highlight rounded border border-border">
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-primary font-bold text-sm">2</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-text-secondary">
                    <strong className="text-primary">Gambling is not guaranteed income.</strong> Never gamble with money you cannot afford to lose
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-surface-highlight rounded border border-border">
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-primary font-bold text-sm">3</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-text-secondary">
                    <strong className="text-primary">Set strict limits.</strong> Decide time and money limits before gambling and stick to them
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-surface-highlight rounded border border-border">
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-primary font-bold text-sm">4</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-text-secondary">
                    <strong className="text-primary">Analysis is not certainty.</strong> All racing outcomes involve chance. No system guarantees wins
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-surface-highlight rounded border border-border">
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-primary font-bold text-sm">5</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-text-secondary">
                    <strong className="text-primary">You accept full responsibility</strong> for your gambling decisions and any resulting financial losses
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Help Resources */}
          <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
            <h4 className="font-bold text-red-400 mb-2">Problem Gambling Help (24/7)</h4>
            <div className="space-y-1 text-sm text-text-secondary">
              <div><strong className="text-primary">US:</strong> <a href="tel:1-800-522-4700" className="hover:text-primary">1-800-522-4700</a> (NCPG)</div>
              <div><strong className="text-primary">UK:</strong> <a href="tel:0808-8020-133" className="hover:text-primary">0808 8020 133</a> (GamCare)</div>
              <div><strong className="text-primary">AU:</strong> <a href="tel:1800-858-858" className="hover:text-primary">1800 858 858</a> (Gambling Help Online)</div>
            </div>
          </div>

          {/* Checkbox */}
          <div className="border-t border-border pt-6">
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={hasRead}
                onChange={(e) => setHasRead(e.target.checked)}
                className="mt-1 w-5 h-5 rounded border-2 border-primary bg-surface checked:bg-primary cursor-pointer"
              />
              <span className="flex-1 text-sm text-text-secondary group-hover:text-primary transition-colors">
                <strong className="text-primary">I acknowledge</strong> that I have read and understood this notice. 
                I am 18+ years old, aware of the risks of gambling, and accept full responsibility for my actions. 
                I understand that the operator is not liable for any financial losses or damages.
              </span>
            </label>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-surface border-t border-border p-6 z-10">
          <div className="flex items-center justify-between gap-4">
            <a
              href="/responsible-gambling"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary hover:underline"
            >
              Read Full Responsible Gambling Policy →
            </a>
            <Button
              onClick={handleAcknowledge}
              disabled={!hasRead}
              className="bg-primary text-black font-bold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              I Acknowledge & Continue
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResponsibleGamblingModal;
