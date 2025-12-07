import React from 'react';
import { Link } from 'react-router-dom';
import { XCircle, CreditCard, Mail } from 'lucide-react';

export const RefundPolicy = () => {
  return (
    <div className="min-h-screen bg-background pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <CreditCard className="w-10 h-10 text-primary" />
            <h1 className="font-chivo font-black text-4xl md:text-5xl tracking-tight">
              Payment & Refund Policy
            </h1>
          </div>
          <p className="text-lg text-text-secondary">
            Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        {/* No Refunds Banner */}
        <div className="mb-8 p-6 bg-red-500/10 border-2 border-red-500/30 rounded-lg">
          <div className="flex items-start gap-4">
            <XCircle className="w-8 h-8 text-red-500 flex-shrink-0 mt-1" />
            <div>
              <h2 className="font-bold text-xl text-red-400 mb-2">No Refunds Policy</h2>
              <p className="text-text-secondary">
                All sales are final. We do not offer refunds for any subscription plans, one-time purchases, or services rendered through this platform.
              </p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-6">
          {/* 1. Nature of Service */}
          <div className="p-6 bg-surface rounded-lg border border-border">
            <h3 className="font-bold text-xl mb-3 text-primary">1. Nature of Service</h3>
            <p className="text-text-secondary mb-3">
              Racing Mail Analytics provides digital racing analysis tools, data, and information services. Due to the nature of our digital products and services:
            </p>
            <ul className="space-y-2 text-text-secondary ml-6 list-disc">
              <li>Services are delivered immediately upon purchase or subscription activation</li>
              <li>Analysis data and racing information cannot be "returned" once accessed</li>
              <li>Custom formulas and analysis results are generated in real-time for your use</li>
              <li>Historical data and analysis cannot be revoked once viewed</li>
            </ul>
          </div>

          {/* 2. Subscription Plans */}
          <div className="p-6 bg-surface rounded-lg border border-border">
            <h3 className="font-bold text-xl mb-3 text-primary">2. Subscription Plans</h3>
            <p className="text-text-secondary mb-3">
              When you subscribe to any of our paid plans (Basic, Pro, or Enterprise):
            </p>
            <ul className="space-y-2 text-text-secondary ml-6 list-disc">
              <li><strong>Billing:</strong> You will be billed immediately upon subscription</li>
              <li><strong>Recurring Charges:</strong> Subscriptions automatically renew at the end of each billing period (monthly or yearly)</li>
              <li><strong>No Partial Refunds:</strong> We do not provide refunds for partial months or unused portions of your subscription</li>
              <li><strong>Cancellation:</strong> You may cancel your subscription at any time, but you will retain access until the end of your current billing period</li>
              <li><strong>No Refunds on Cancellation:</strong> Cancelling your subscription does not entitle you to a refund for the current billing period</li>
            </ul>
          </div>

          {/* 3. Payment Methods */}
          <div className="p-6 bg-surface rounded-lg border border-border">
            <h3 className="font-bold text-xl mb-3 text-primary">3. Accepted Payment Methods</h3>
            <p className="text-text-secondary mb-3">
              We accept payments through Stripe, which supports:
            </p>
            <ul className="space-y-2 text-text-secondary ml-6 list-disc">
              <li>Credit cards (Visa, Mastercard, American Express, Discover)</li>
              <li>Debit cards</li>
              <li>Digital wallets (Apple Pay, Google Pay)</li>
            </ul>
            <p className="text-text-secondary mt-3">
              All payment processing is handled securely by Stripe. We do not store your full credit card information on our servers.
            </p>
          </div>

          {/* 4. Free Trial */}
          <div className="p-6 bg-surface rounded-lg border border-border">
            <h3 className="font-bold text-xl mb-3 text-primary">4. Free Trial Period (If Applicable)</h3>
            <p className="text-text-secondary mb-3">
              If we offer a free trial period:
            </p>
            <ul className="space-y-2 text-text-secondary ml-6 list-disc">
              <li>You must provide payment information to start the trial</li>
              <li>You can cancel anytime during the trial period without being charged</li>
              <li>If you don't cancel before the trial ends, you will be automatically charged for the first billing period</li>
              <li>Once charged, our no-refund policy applies</li>
            </ul>
          </div>

          {/* 5. Billing Issues */}
          <div className="p-6 bg-surface rounded-lg border border-border">
            <h3 className="font-bold text-xl mb-3 text-primary">5. Billing Errors & Disputes</h3>
            <p className="text-text-secondary mb-3">
              In the rare case of a billing error or technical issue:
            </p>
            <ul className="space-y-2 text-text-secondary ml-6 list-disc">
              <li><strong>Duplicate Charges:</strong> If you are accidentally charged twice for the same service, we will refund the duplicate charge</li>
              <li><strong>Technical Errors:</strong> If a technical error results in an incorrect charge amount, we will correct the charge</li>
              <li><strong>Unauthorized Charges:</strong> If you believe a charge was made without your authorization, contact us immediately</li>
            </ul>
            <p className="text-text-secondary mt-3">
              To dispute a charge, you must contact us within <strong>7 days</strong> of the charge date.
            </p>
          </div>

          {/* 6. Service Interruptions */}
          <div className="p-6 bg-surface rounded-lg border border-border">
            <h3 className="font-bold text-xl mb-3 text-primary">6. Service Interruptions</h3>
            <p className="text-text-secondary">
              While we strive to provide uninterrupted service, we do not offer refunds for:
            </p>
            <ul className="space-y-2 text-text-secondary ml-6 list-disc">
              <li>Temporary service outages or maintenance</li>
              <li>Issues caused by your internet connection or device</li>
              <li>Third-party data provider interruptions (e.g., racing data sources)</li>
              <li>Force majeure events beyond our control</li>
            </ul>
            <p className="text-text-secondary mt-3">
              In case of extended service disruptions (more than 48 consecutive hours), we may, at our sole discretion, offer service credit or subscription extension.
            </p>
          </div>

          {/* 7. Account Termination */}
          <div className="p-6 bg-surface rounded-lg border border-border">
            <h3 className="font-bold text-xl mb-3 text-primary">7. Account Termination</h3>
            <p className="text-text-secondary">
              If we terminate your account due to violation of our Terms of Service:
            </p>
            <ul className="space-y-2 text-text-secondary ml-6 list-disc">
              <li>No refunds will be provided for the current billing period</li>
              <li>You will lose access to all premium features immediately</li>
              <li>Any unused subscription time is forfeited</li>
            </ul>
          </div>

          {/* 8. How to Cancel */}
          <div className="p-6 bg-primary/10 border border-primary/30 rounded-lg">
            <h3 className="font-bold text-xl mb-3 text-primary">8. How to Cancel Your Subscription</h3>
            <p className="text-text-secondary mb-3">
              You can cancel your subscription at any time through:
            </p>
            <ol className="space-y-2 text-text-secondary ml-6 list-decimal">
              <li>Log in to your account</li>
              <li>Navigate to <strong>Settings → Subscription</strong></li>
              <li>Click <strong>Cancel Subscription</strong></li>
              <li>Confirm your cancellation</li>
            </ol>
            <p className="text-text-secondary mt-3">
              Your subscription will remain active until the end of the current billing period. You will not be charged again.
            </p>
          </div>

          {/* 9. Contact Us */}
          <div className="p-6 bg-surface-highlight rounded-lg border border-border">
            <h3 className="font-bold text-xl mb-3 text-primary">9. Contact Us</h3>
            <p className="text-text-secondary mb-3">
              If you have questions about billing, payments, or believe there has been a billing error, please contact us:
            </p>
            <div className="flex items-center gap-2 text-text-secondary">
              <Mail className="w-5 h-5 text-primary" />
              <span>Email: <a href="mailto:support@theracingmail.com.au" className="text-primary hover:underline">support@theracingmail.com.au</a></span>
            </div>
            <p className="text-text-muted text-sm mt-4">
              Please include your account email, transaction ID, and a description of the issue.
            </p>
          </div>

          {/* 10. Changes to Policy */}
          <div className="p-6 bg-surface rounded-lg border border-border">
            <h3 className="font-bold text-xl mb-3 text-primary">10. Changes to This Policy</h3>
            <p className="text-text-secondary">
              We reserve the right to modify this refund policy at any time. Changes will be effective immediately upon posting to this page. Your continued use of our services after any changes constitutes acceptance of the new policy.
            </p>
          </div>

          {/* Final Notice */}
          <div className="p-6 bg-surface-highlight rounded-lg border border-border">
            <h3 className="font-bold text-xl mb-3 text-red-400">Important Notice</h3>
            <p className="text-text-secondary">
              By subscribing to any of our paid services, you acknowledge that you have read, understood, and agree to this no-refund policy. All sales are final and non-refundable except in cases of billing errors as outlined above.
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="mt-8 flex justify-center gap-6">
          <Link to="/privacy-policy" className="text-primary hover:underline font-bold">
            Privacy Policy
          </Link>
          <Link to="/terms-of-service" className="text-primary hover:underline font-bold">
            Terms of Service
          </Link>
          <Link to="/" className="text-primary hover:underline font-bold">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicy;