import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Phone, ExternalLink, Shield } from 'lucide-react';

export const ResponsibleGambling = () => {
  return (
    <div className="min-h-screen bg-background pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-10 h-10 text-primary" />
            <h1 className="font-chivo font-black text-4xl md:text-5xl tracking-tight">
              Responsible Gambling
            </h1>
          </div>
          <p className="text-lg text-text-secondary">
            Your wellbeing is our priority. Please gamble responsibly.
          </p>
        </div>

        {/* Help Resources Banner */}
        <div className="mb-8 p-6 bg-red-500/10 border-2 border-red-500/30 rounded-lg">
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-8 h-8 text-red-500 flex-shrink-0 mt-1" />
            <div className="flex-1">
              <h2 className="font-bold text-xl text-red-400 mb-2">Need Help? We're Here 24/7</h2>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" />
                  <span className="font-bold text-primary">US:</span>
                  <a href="tel:1-800-522-4700" className="hover:underline">1-800-522-4700</a>
                  <span className="text-text-muted">(NCPG 24/7 Helpline)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" />
                  <span className="font-bold text-primary">UK:</span>
                  <a href="tel:0808-8020-133" className="hover:underline">0808 8020 133</a>
                  <span className="text-text-muted">(GamCare)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" />
                  <span className="font-bold text-primary">AU:</span>
                  <a href="tel:1800-858-858" className="hover:underline">1800 858 858</a>
                  <span className="text-text-muted">(Gambling Help Online)</span>
                </div>
                <div className="flex items-center gap-2">
                  <ExternalLink className="w-4 h-4 text-primary" />
                  <a href="https://www.gamblersanonymous.org" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    Gamblers Anonymous
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="prose prose-invert max-w-none">
          <div className="p-6 bg-surface-highlight rounded-lg border border-border mb-6">
            <h2 className="font-chivo font-bold text-2xl mb-4 text-primary">Important Disclaimer</h2>
            <p className="text-text-secondary mb-4">
              This content is intended for <strong>informational and entertainment purposes only</strong>. Gambling involves significant risk and is not a solution to financial difficulties. Please engage with gambling activities responsibly by adhering to the following guidelines:
            </p>
          </div>

          {/* 1. Not Income */}
          <div className="p-6 bg-surface rounded-lg border border-border mb-6">
            <h3 className="font-bold text-xl mb-3 flex items-center gap-2">
              <span className="text-primary">1.</span> Gambling is Not a Guaranteed Income Source
            </h3>
            <ul className="space-y-2 text-text-secondary ml-6">
              <li>Always consider the money you use for gambling as an <strong>entertainment expense</strong>, not an investment.</li>
              <li>Never gamble with money you cannot afford to lose—funds needed for essentials like rent, bills, groceries, or debt repayments.</li>
            </ul>
          </div>

          {/* 2. Set Limits */}
          <div className="p-6 bg-surface rounded-lg border border-border mb-6">
            <h3 className="font-bold text-xl mb-3 flex items-center gap-2">
              <span className="text-primary">2.</span> Set Strict Limits and Stick to Them
            </h3>
            <ul className="space-y-2 text-text-secondary ml-6">
              <li><strong>Time Limit:</strong> Decide in advance how long you will play and set an alarm.</li>
              <li><strong>Money Limit:</strong> Set a clear loss limit (the amount you are prepared to lose) and a win goal. Once you hit either limit, stop playing.</li>
              <li>Never attempt to "chase" losses by increasing your bets to recover money you have lost.</li>
            </ul>
          </div>

          {/* 3. Balanced Perspective */}
          <div className="p-6 bg-surface rounded-lg border border-border mb-6">
            <h3 className="font-bold text-xl mb-3 flex items-center gap-2">
              <span className="text-primary">3.</span> Maintain a Balanced Perspective
            </h3>
            <ul className="space-y-2 text-text-secondary ml-6">
              <li>Gambling is a form of entertainment, not a way to escape personal, professional, or emotional problems.</li>
              <li>Balance gambling with other leisure activities. Do not let it interfere with your relationships, work, or responsibilities.</li>
            </ul>
          </div>

          {/* 4. Understand Games */}
          <div className="p-6 bg-surface rounded-lg border border-border mb-6">
            <h3 className="font-bold text-xl mb-3 flex items-center gap-2">
              <span className="text-primary">4.</span> Understand the Games You Play
            </h3>
            <ul className="space-y-2 text-text-secondary ml-6">
              <li>Know the rules, odds, and house edge of the games you participate in.</li>
              <li>Remember that outcomes are predominantly based on chance, and systems or strategies do not guarantee wins.</li>
            </ul>
          </div>

          {/* 5. Never Under Influence */}
          <div className="p-6 bg-surface rounded-lg border border-border mb-6">
            <h3 className="font-bold text-xl mb-3 flex items-center gap-2">
              <span className="text-primary">5.</span> Never Gamble Under the Influence
            </h3>
            <ul className="space-y-2 text-text-secondary ml-6">
              <li>Avoid gambling while impaired by alcohol, drugs, or strong emotions (e.g., anger, depression, or extreme excitement), as this can severely impair your judgment and lead to reckless decisions.</li>
            </ul>
          </div>

          {/* 6. Privacy & Security */}
          <div className="p-6 bg-surface rounded-lg border border-border mb-6">
            <h3 className="font-bold text-xl mb-3 flex items-center gap-2">
              <span className="text-primary">6.</span> Protect Your Privacy and Security
            </h3>
            <ul className="space-y-2 text-text-secondary ml-6">
              <li>Only use licensed, reputable gambling operators that employ secure technology and promote responsible gambling tools (e.g., deposit limits, self-exclusion, time-outs).</li>
            </ul>
          </div>

          {/* 7. Warning Signs */}
          <div className="p-6 bg-yellow-500/10 border-2 border-yellow-500/30 rounded-lg mb-6">
            <h3 className="font-bold text-xl mb-3 flex items-center gap-2 text-yellow-400">
              <AlertTriangle className="w-5 h-5" />
              <span className="text-primary">7.</span> Recognize the Signs of Problem Gambling
            </h3>
            <p className="text-text-secondary mb-3">Be honest with yourself. Warning signs may include:</p>
            <ul className="space-y-2 text-text-secondary ml-6">
              <li>Spending more time or money than intended.</li>
              <li>Lying to friends or family about gambling habits.</li>
              <li>Neglecting work, family, or personal obligations.</li>
              <li>Borrowing money, selling possessions, or using savings to gamble.</li>
              <li>Feeling restless or irritable when trying to cut down or stop.</li>
            </ul>
          </div>

          {/* 8. Seek Help */}
          <div className="p-6 bg-red-500/10 border-2 border-red-500/30 rounded-lg mb-6">
            <h3 className="font-bold text-xl mb-3 flex items-center gap-2 text-red-400">
              <Phone className="w-5 h-5" />
              <span className="text-primary">8.</span> Seek Help If Needed
            </h3>
            <p className="text-text-secondary mb-3">
              If you feel your gambling, or the gambling of someone you know, is becoming a problem, free and confidential help is available immediately. Do not hesitate to contact professional support organizations:
            </p>
            <div className="space-y-3 ml-6">
              <div className="p-3 bg-surface rounded border border-border">
                <div className="font-bold text-primary mb-1">United States</div>
                <div className="text-sm text-text-secondary">National Council on Problem Gambling (NCPG)</div>
                <a href="https://www.ncpgambling.org" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">www.ncpgambling.org</a>
                <div className="text-sm mt-1">Call: <a href="tel:1-800-522-4700" className="text-primary hover:underline">1-800-522-4700</a></div>
              </div>
              <div className="p-3 bg-surface rounded border border-border">
                <div className="font-bold text-primary mb-1">United Kingdom</div>
                <div className="text-sm text-text-secondary">GamCare</div>
                <div className="text-sm mt-1">Call: <a href="tel:0808-8020-133" className="text-primary hover:underline">0808 8020 133</a></div>
              </div>
              <div className="p-3 bg-surface rounded border border-border">
                <div className="font-bold text-primary mb-1">Australia</div>
                <div className="text-sm text-text-secondary">Gambling Help Online</div>
                <div className="text-sm mt-1">Call: <a href="tel:1800-858-858" className="text-primary hover:underline">1800 858 858</a></div>
              </div>
              <div className="p-3 bg-surface rounded border border-border">
                <div className="font-bold text-primary mb-1">International</div>
                <div className="text-sm text-text-secondary">Gamblers Anonymous</div>
                <a href="https://www.gamblersanonymous.org" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">www.gamblersanonymous.org</a>
              </div>
            </div>
          </div>

          {/* Final Acknowledgement */}
          <div className="p-6 bg-surface-highlight rounded-lg border border-border">
            <h3 className="font-bold text-xl mb-3 text-primary">Final Acknowledgement</h3>
            <p className="text-text-secondary">
              By engaging in gambling activities, you acknowledge that you are aware of the risks, are of legal age in your jurisdiction, and accept full responsibility for your actions. The operator or content provider is not liable for any financial losses or personal damages that may occur.
            </p>
            <p className="text-text-muted text-sm mt-4 italic">
              This disclaimer is provided for general informational purposes and is not a substitute for professional advice.
            </p>
          </div>
        </div>

        {/* Back Link */}
        <div className="mt-8 text-center">
          <Link to="/" className="text-primary hover:underline font-bold">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ResponsibleGambling;