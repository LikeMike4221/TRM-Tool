import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, AlertTriangle, FileText, Lock } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1">
            <h3 className="font-chivo font-bold text-xl text-primary mb-3">
              Racing Mail Analytics
            </h3>
            <p className="text-sm text-text-secondary mb-4">
              Professional horse racing analysis powered by advanced systems and international data.
            </p>
            <div className="flex items-center gap-2 text-xs text-yellow-500 font-bold">
              <AlertTriangle className="w-4 h-4" />
              18+ ONLY
            </div>
          </div>

          {/* Legal Links */}
          <div className="col-span-1">
            <h4 className="font-bold text-sm mb-3 text-primary">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link 
                  to="/responsible-gambling" 
                  className="text-text-secondary hover:text-primary transition-colors flex items-center gap-2"
                >
                  <Shield className="w-4 h-4" />
                  Responsible Gambling
                </Link>
              </li>
              <li>
                <Link 
                  to="/privacy-policy" 
                  className="text-text-secondary hover:text-primary transition-colors flex items-center gap-2"
                >
                  <Lock className="w-4 h-4" />
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link 
                  to="/refund-policy" 
                  className="text-text-secondary hover:text-primary transition-colors flex items-center gap-2"
                >
                  <FileText className="w-4 h-4" />
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link 
                  to="/terms-of-service" 
                  className="text-text-secondary hover:text-primary transition-colors flex items-center gap-2"
                >
                  <FileText className="w-4 h-4" />
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Help Resources */}
          <div className="col-span-1">
            <h4 className="font-bold text-sm mb-3 text-red-400">Need Help?</h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>
                <strong className="text-primary">US:</strong> 
                <a href="tel:1-800-522-4700" className="ml-1 hover:text-primary">1-800-522-4700</a>
              </li>
              <li>
                <strong className="text-primary">UK:</strong> 
                <a href="tel:0808-8020-133" className="ml-1 hover:text-primary">0808 8020 133</a>
              </li>
              <li>
                <strong className="text-primary">AU:</strong> 
                <a href="tel:1800-858-858" className="ml-1 hover:text-primary">1800 858 858</a>
              </li>
              <li>
                <a 
                  href="https://www.gamblersanonymous.org" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-primary"
                >
                  Gamblers Anonymous →
                </a>
              </li>
            </ul>
          </div>

          {/* Platform */}
          <div className="col-span-1">
            <h4 className="font-bold text-sm mb-3 text-primary">Platform</h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>
                <Link to="/help" className="hover:text-primary transition-colors">
                  User Guide
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-primary transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-primary transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/analysis" className="hover:text-primary transition-colors">
                  Analysis
                </Link>
              </li>
              <li>
                <a href="mailto:support@theracingmail.com.au" className="hover:text-primary transition-colors">
                  Contact Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Responsible Gambling Notice */}
        <div className="border-t border-border pt-6 mb-6">
          <div className="p-4 bg-yellow-500/5 border border-yellow-500/20 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-xs text-text-secondary">
                  <strong className="text-yellow-500">Gamble Responsibly:</strong> This service is for entertainment and informational purposes only. 
                  Gambling involves risk. Never bet more than you can afford to lose. If you or someone you know has a gambling problem, 
                  help is available 24/7. <Link to="/responsible-gambling" className="text-primary hover:underline font-bold">Learn More</Link>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-text-muted">
            <div>
              © {currentYear} Racing Mail Analytics. All rights reserved.
            </div>
            <div className="flex items-center gap-4">
              <span className="px-3 py-1 bg-yellow-500/10 border border-yellow-500/30 rounded text-yellow-500 font-bold text-xs">
                18+ ONLY
              </span>
              <span className="text-xs">
                Powered by <span className="text-primary font-mono">Emergent AI</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
