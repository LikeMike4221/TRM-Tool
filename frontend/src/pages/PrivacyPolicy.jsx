import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Lock, Eye, Database, Mail } from 'lucide-react';

export const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-10 h-10 text-primary" />
            <h1 className="font-chivo font-black text-4xl md:text-5xl tracking-tight">
              Privacy Policy
            </h1>
          </div>
          <p className="text-lg text-text-secondary">
            Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        {/* Summary Banner */}
        <div className="mb-8 p-6 bg-primary/10 border border-primary/30 rounded-lg">
          <h2 className="font-bold text-xl text-primary mb-3">Your Privacy Matters</h2>
          <p className="text-text-secondary">
            We are committed to protecting your personal information and your right to privacy. This policy explains what information we collect, how we use it, and your rights regarding your data.
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-6">
          {/* 1. Information We Collect */}
          <div className="p-6 bg-surface rounded-lg border border-border">
            <div className="flex items-center gap-2 mb-3">
              <Database className="w-5 h-5 text-primary" />
              <h3 className="font-bold text-xl text-primary">1. Information We Collect</h3>
            </div>
            
            <h4 className="font-bold text-lg text-primary mt-4 mb-2">Personal Information You Provide</h4>
            <ul className="space-y-2 text-text-secondary ml-6 list-disc">
              <li><strong>Account Information:</strong> Email address, full name, password (encrypted)</li>
              <li><strong>Payment Information:</strong> Processed securely through Stripe (we do not store full credit card numbers)</li>
              <li><strong>Profile Data:</strong> Subscription tier, preferred analysis system, custom formulas</li>
              <li><strong>Communications:</strong> Support requests, feedback, correspondence</li>
            </ul>

            <h4 className="font-bold text-lg text-primary mt-4 mb-2">Automatically Collected Information</h4>
            <ul className="space-y-2 text-text-secondary ml-6 list-disc">
              <li><strong>Usage Data:</strong> Pages visited, features used, time spent on platform</li>
              <li><strong>Device Information:</strong> Browser type, operating system, IP address</li>
              <li><strong>Analysis History:</strong> Races analyzed, systems used, results generated</li>
              <li><strong>Cookies:</strong> Session cookies for authentication, analytics cookies for service improvement</li>
            </ul>
          </div>

          {/* 2. How We Use Your Information */}
          <div className="p-6 bg-surface rounded-lg border border-border">
            <div className="flex items-center gap-2 mb-3">
              <Eye className="w-5 h-5 text-primary" />
              <h3 className="font-bold text-xl text-primary">2. How We Use Your Information</h3>
            </div>
            <p className="text-text-secondary mb-3">We use your information to:</p>
            <ul className="space-y-2 text-text-secondary ml-6 list-disc">
              <li><strong>Provide Services:</strong> Deliver racing analysis, custom formulas, and premium features</li>
              <li><strong>Process Payments:</strong> Handle subscription billing and payment processing</li>
              <li><strong>Personalize Experience:</strong> Save preferences, analysis history, custom settings</li>
              <li><strong>Communicate:</strong> Send account updates, subscription notifications, support responses</li>
              <li><strong>Improve Services:</strong> Analyze usage patterns to enhance features and user experience</li>
              <li><strong>Security:</strong> Detect and prevent fraud, abuse, and unauthorized access</li>
              <li><strong>Legal Compliance:</strong> Meet regulatory requirements and respond to legal requests</li>
            </ul>
          </div>

          {/* 3. Payment Information */}
          <div className="p-6 bg-surface rounded-lg border border-border">
            <div className="flex items-center gap-2 mb-3">
              <Lock className="w-5 h-5 text-primary" />
              <h3 className="font-bold text-xl text-primary">3. Payment & Financial Data</h3>
            </div>
            <p className="text-text-secondary mb-3">
              <strong>We use Stripe for payment processing.</strong> Here's what that means for your data:
            </p>
            <ul className="space-y-2 text-text-secondary ml-6 list-disc">
              <li><strong>What We Store:</strong> Last 4 digits of card, card brand (Visa/Mastercard), expiration date</li>
              <li><strong>What Stripe Stores:</strong> Full payment details, billing address, transaction history</li>
              <li><strong>PCI Compliance:</strong> Stripe is PCI DSS Level 1 certified (highest security standard)</li>
              <li><strong>Encryption:</strong> All payment data is encrypted in transit and at rest</li>
              <li><strong>No Access:</strong> We never see or store your full credit card number or CVV</li>
            </ul>
            <p className="text-text-secondary mt-3">
              Learn more about Stripe's security: <a href="https://stripe.com/docs/security" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">stripe.com/docs/security</a>
            </p>
          </div>

          {/* 4. Data Sharing */}
          <div className="p-6 bg-surface rounded-lg border border-border">
            <h3 className="font-bold text-xl mb-3 text-primary">4. How We Share Your Information</h3>
            <p className="text-text-secondary mb-3">We do NOT sell your personal information. We may share data with:</p>
            
            <h4 className="font-bold text-lg text-primary mt-4 mb-2">Service Providers</h4>
            <ul className="space-y-2 text-text-secondary ml-6 list-disc">
              <li><strong>Stripe:</strong> Payment processing and subscription management</li>
              <li><strong>MongoDB Atlas:</strong> Secure database hosting (data encrypted at rest)</li>
              <li><strong>Hosting Provider:</strong> Application infrastructure and deployment</li>
              <li><strong>Email Service:</strong> Transactional emails (if implemented)</li>
            </ul>

            <h4 className="font-bold text-lg text-primary mt-4 mb-2">Legal Requirements</h4>
            <p className="text-text-secondary">
              We may disclose information if required by law, subpoena, court order, or to protect our rights and safety.
            </p>

            <h4 className="font-bold text-lg text-primary mt-4 mb-2">Business Transfers</h4>
            <p className="text-text-secondary">
              If we are acquired or merge with another company, your information may be transferred to the new entity.
            </p>
          </div>

          {/* 5. Data Security */}
          <div className="p-6 bg-surface rounded-lg border border-border">
            <div className="flex items-center gap-2 mb-3">
              <Lock className="w-5 h-5 text-primary" />
              <h3 className="font-bold text-xl text-primary">5. Data Security</h3>
            </div>
            <p className="text-text-secondary mb-3">We implement industry-standard security measures:</p>
            <ul className="space-y-2 text-text-secondary ml-6 list-disc">
              <li><strong>Encryption:</strong> HTTPS/TLS for all data transmission</li>
              <li><strong>Password Security:</strong> Bcrypt hashing with salt (never stored in plain text)</li>
              <li><strong>Database Security:</strong> Encrypted connections, access controls, regular backups</li>
              <li><strong>Authentication:</strong> JWT tokens with expiration, secure session management</li>
              <li><strong>Monitoring:</strong> Automated threat detection and logging</li>
            </ul>
            <p className="text-text-secondary mt-3">
              <em>Note: No system is 100% secure. We cannot guarantee absolute security but employ best practices.</em>
            </p>
          </div>

          {/* 6. Data Retention */}
          <div className="p-6 bg-surface rounded-lg border border-border">
            <h3 className="font-bold text-xl mb-3 text-primary">6. Data Retention</h3>
            <ul className="space-y-2 text-text-secondary ml-6 list-disc">
              <li><strong>Active Accounts:</strong> Data retained as long as your account is active</li>
              <li><strong>After Cancellation:</strong> Account data retained for 90 days, then permanently deleted</li>
              <li><strong>Payment Records:</strong> Retained for 7 years for legal/tax compliance</li>
              <li><strong>Analysis History:</strong> Deleted with account or upon request</li>
            </ul>
          </div>

          {/* 7. Your Rights */}
          <div className="p-6 bg-primary/10 border border-primary/30 rounded-lg">
            <h3 className="font-bold text-xl mb-3 text-primary">7. Your Privacy Rights</h3>
            <p className="text-text-secondary mb-3">You have the right to:</p>
            <ul className="space-y-2 text-text-secondary ml-6 list-disc">
              <li><strong>Access:</strong> Request a copy of your personal data</li>
              <li><strong>Correction:</strong> Update or correct inaccurate information</li>
              <li><strong>Deletion:</strong> Request deletion of your account and data (\"right to be forgotten\")</li>
              <li><strong>Portability:</strong> Export your data in a machine-readable format</li>
              <li><strong>Opt-Out:</strong> Unsubscribe from marketing emails (transactional emails required for service)</li>
              <li><strong>Object:</strong> Object to certain data processing activities</li>
            </ul>
            <p className="text-text-secondary mt-3">
              To exercise these rights, contact us at <a href="mailto:support@theracingmail.com.au" className="text-primary hover:underline">support@theracingmail.com.au</a>
            </p>
          </div>

          {/* 8. Cookies */}
          <div className="p-6 bg-surface rounded-lg border border-border">
            <h3 className="font-bold text-xl mb-3 text-primary">8. Cookies & Tracking</h3>
            <p className="text-text-secondary mb-3">We use cookies for:</p>
            <ul className="space-y-2 text-text-secondary ml-6 list-disc">
              <li><strong>Essential Cookies:</strong> Authentication, session management (required for service)</li>
              <li><strong>Analytics Cookies:</strong> Understand usage patterns, improve features (optional)</li>
              <li><strong>Preference Cookies:</strong> Remember your settings and preferences</li>
            </ul>
            <p className="text-text-secondary mt-3">
              You can disable cookies in your browser, but this may limit functionality.
            </p>
          </div>

          {/* 9. Children's Privacy */}
          <div className="p-6 bg-surface rounded-lg border border-border">
            <h3 className="font-bold text-xl mb-3 text-primary">9. Children's Privacy</h3>
            <p className="text-text-secondary">
              Our service is not intended for users under 18 years of age. We do not knowingly collect information from minors. If you believe a child has provided us with personal information, contact us immediately to have it removed.
            </p>
          </div>

          {/* 10. International Users */}
          <div className="p-6 bg-surface rounded-lg border border-border">
            <h3 className="font-bold text-xl mb-3 text-primary">10. International Data Transfers</h3>
            <p className="text-text-secondary">
              Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place to protect your data in compliance with GDPR and other privacy laws.
            </p>
          </div>

          {/* 11. Changes to Policy */}
          <div className="p-6 bg-surface rounded-lg border border-border">
            <h3 className="font-bold text-xl mb-3 text-primary">11. Changes to This Policy</h3>
            <p className="text-text-secondary">
              We may update this privacy policy from time to time. We will notify you of significant changes via email or prominent notice on our platform. Continued use of our services after changes constitutes acceptance.
            </p>
          </div>

          {/* Contact */}
          <div className="p-6 bg-surface-highlight rounded-lg border border-border">
            <div className="flex items-center gap-2 mb-3">
              <Mail className="w-5 h-5 text-primary" />
              <h3 className="font-bold text-xl text-primary">12. Contact Us</h3>
            </div>
            <p className="text-text-secondary mb-3">
              If you have questions about this privacy policy or your personal data:
            </p>
            <div className="space-y-2 text-text-secondary">
              <div>Email: <a href="mailto:support@theracingmail.com.au" className="text-primary hover:underline">support@theracingmail.com.au</a></div>
              <div>Support: <a href="mailto:support@theracingmail.com.au" className="text-primary hover:underline">support@theracingmail.com.au</a></div>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="mt-8 flex justify-center gap-6 flex-wrap">
          <Link to="/refund-policy" className="text-primary hover:underline font-bold">
            Refund Policy
          </Link>
          <Link to="/terms-of-service" className="text-primary hover:underline font-bold">
            Terms of Service
          </Link>
          <Link to="/responsible-gambling" className="text-primary hover:underline font-bold">
            Responsible Gambling
          </Link>
          <Link to="/" className="text-primary hover:underline font-bold">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
