import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { toast } from 'sonner';

export const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!ageConfirmed) {
      toast.error('You must confirm you are 18 years or older');
      return;
    }
    
    if (!termsAccepted) {
      toast.error('You must accept the terms and acknowledge gambling risks');
      return;
    }
    
    setLoading(true);

    try {
      const result = await register(email, password, fullName);
      
      if (result.success) {
        toast.success('Account created successfully!');
        navigate('/dashboard');
      } else {
        toast.error(result.error || 'Registration failed');
      }
    } catch (error) {
      toast.error('An error occurred during registration');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 pt-16" data-testid="register-page">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center mb-4">
            <img 
              src="https://customer-assets.emergentagent.com/job_horseform/artifacts/3mdgq893_image.png"
              alt="Racing Mail"
              className="h-32 w-auto drop-shadow-[0_0_30px_rgba(0,255,0,0.5)]"
            />
          </div>
          <h1 className="font-chivo font-black text-4xl tracking-tight mb-2">
            Get Started
          </h1>
          <p className="text-text-secondary">
            Create your account and start winning
          </p>
        </div>

        {/* Register Form */}
        <div className="glass rounded-lg p-8 border border-border">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-sm font-medium">
                Full Name
              </Label>
              <Input
                id="fullName"
                type="text"
                placeholder="John Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="bg-surface-highlight border-border focus:border-primary"
                data-testid="fullname-input"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-surface-highlight border-border focus:border-primary"
                data-testid="email-input"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="bg-surface-highlight border-border focus:border-primary"
                data-testid="password-input"
              />
            </div>

            {/* Age Verification */}
            <div className="p-4 bg-yellow-500/10 border-2 border-yellow-500/30 rounded-lg">
              <label className="flex items-start gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={ageConfirmed}
                  onChange={(e) => setAgeConfirmed(e.target.checked)}
                  className="mt-1 w-5 h-5 rounded border-2 border-yellow-500 bg-surface checked:bg-yellow-500 cursor-pointer flex-shrink-0"
                  required
                />
                <span className="flex-1 text-sm text-text-secondary group-hover:text-primary transition-colors">
                  <strong className="text-yellow-500">I confirm that I am 18 years of age or older</strong> and legally permitted to participate in gambling activities in my jurisdiction.
                </span>
              </label>
            </div>

            {/* Terms & Gambling Acknowledgment */}
            <div className="p-4 bg-surface-highlight border border-border rounded-lg">
              <label className="flex items-start gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="mt-1 w-5 h-5 rounded border-2 border-primary bg-surface checked:bg-primary cursor-pointer flex-shrink-0"
                  required
                />
                <span className="flex-1 text-sm text-text-secondary group-hover:text-primary transition-colors">
                  I have read and agree to the <Link to="/terms-of-service" className="text-primary hover:underline" target="_blank">Terms of Service</Link>, <Link to="/privacy-policy" className="text-primary hover:underline" target="_blank">Privacy Policy</Link>, and <Link to="/responsible-gambling" className="text-primary hover:underline" target="_blank">Responsible Gambling</Link> guidelines. I understand that gambling involves risk and accept full responsibility for my actions.
                </span>
              </label>
            </div>

            <Button
              type="submit"
              className="w-full bg-primary text-black font-bold hover:bg-primary/90 hover:shadow-neon transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={loading || !ageConfirmed || !termsAccepted}
              data-testid="register-submit-btn"
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-text-secondary">
              Already have an account?{' '}
              <Link
                to="/login"
                className="text-primary hover:underline font-medium"
                data-testid="login-link"
              >
                Login
              </Link>
            </p>
          </div>
        </div>

        {/* Free tier info */}
        <div className="mt-6 text-center text-sm text-text-muted">
          <p>Start with our FREE tier</p>
          <p>• 2 analyses per day • CFS + PRS systems • No credit card required</p>
        </div>
      </div>
    </div>
  );
};

export default Register;
