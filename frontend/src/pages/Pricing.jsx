import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { subscriptionAPI } from '../lib/api';
import { Button } from '../components/ui/button';
import { Check } from 'lucide-react';
import { toast } from 'sonner';

export const Pricing = () => {
  const { user, isAuthenticated } = useAuth();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadPlans();
  }, []);

  const loadPlans = async () => {
    try {
      const response = await subscriptionAPI.getPlans();
      setPlans(response.data.plans);
    } catch (error) {
      toast.error('Failed to load pricing plans');
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = async (tier) => {
    if (!isAuthenticated) {
      navigate('/register');
      return;
    }

    if (tier === 'free') {
      toast.info('You are already on the free plan');
      return;
    }

    try {
      const response = await subscriptionAPI.createCheckout({ tier, interval: 'month' });
      window.location.href = response.data.checkout_url;
    } catch (error) {
      toast.error('Failed to create checkout session');
    }
  };

  const getPlanColor = (tier) => {
    if (tier === 'pro' || tier === 'enterprise') return 'border-primary';
    return 'border-border';
  };

  const isPlanActive = (tier) => {
    return user?.subscription_tier === tier;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center pt-16">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-text-secondary">Loading plans...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-12 px-4" data-testid="pricing-page">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-chivo font-black text-5xl md:text-6xl tracking-tight mb-4">
            CHOOSE YOUR PLAN
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Start free, upgrade when you're ready. All plans include professional CFS + PRS analysis systems.
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.tier}
              className={`glass rounded-lg p-6 border-2 ${getPlanColor(plan.tier)} ${
                plan.tier === 'pro' ? 'md:scale-105 relative' : ''
              } transition-all hover:border-primary/50`}
              data-testid={`plan-${plan.tier}`}
            >
              {plan.tier === 'pro' && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-black px-4 py-1 rounded-full text-xs font-bold uppercase">
                    Popular
                  </span>
                </div>
              )}

              {/* Plan Name */}
              <div className="mb-6">
                <h3 className="font-chivo font-black text-2xl uppercase mb-2">
                  {plan.tier}
                </h3>
                <div className="flex items-baseline">
                  <span className="font-mono font-bold text-4xl">
                    ${plan.price}
                  </span>
                  {plan.price > 0 && (
                    <span className="text-text-muted ml-2">/month</span>
                  )}
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-text-secondary">
                      {feature.replace(/_/g, ' ')}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button
                onClick={() => handleSubscribe(plan.tier)}
                className={`w-full ${
                  plan.tier === 'free' || isPlanActive(plan.tier)
                    ? 'bg-surface border border-border text-text-secondary'
                    : 'bg-primary text-black font-bold hover:bg-primary/90 hover:shadow-neon'
                } transition-all`}
                disabled={isPlanActive(plan.tier)}
                data-testid={`subscribe-btn-${plan.tier}`}
              >
                {isPlanActive(plan.tier)
                  ? 'Current Plan'
                  : plan.tier === 'free'
                  ? 'Get Started'
                  : 'Subscribe'}
              </Button>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-20 max-w-3xl mx-auto">
          <h2 className="font-chivo font-black text-3xl text-center mb-12">
            FREQUENTLY ASKED QUESTIONS
          </h2>

          <div className="space-y-6">
            <div className="glass rounded-lg p-6 border border-border">
              <h3 className="font-bold text-lg mb-2">Can I cancel anytime?</h3>
              <p className="text-text-secondary">
                Yes, you can cancel your subscription at any time. You'll continue to have access until the end of your billing period.
              </p>
            </div>

            <div className="glass rounded-lg p-6 border border-border">
              <h3 className="font-bold text-lg mb-2">What payment methods do you accept?</h3>
              <p className="text-text-secondary">
                We accept all major credit cards (Visa, Mastercard, Amex) through our secure payment processor Stripe.
              </p>
            </div>

            <div className="glass rounded-lg p-6 border border-border">
              <h3 className="font-bold text-lg mb-2">Can I upgrade or downgrade my plan?</h3>
              <p className="text-text-secondary">
                Yes, you can change your plan at any time from your dashboard. Changes take effect immediately.
              </p>
            </div>

            <div className="glass rounded-lg p-6 border border-border">
              <h3 className="font-bold text-lg mb-2">Is there a free trial?</h3>
              <p className="text-text-secondary">
                Yes! Our FREE tier gives you 2 analyses per day with no credit card required. It's a great way to test the system.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
