import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from './ui/button';

export const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav
      className="fixed top-0 w-full z-50 backdrop-blur-xl border-b border-white/5 bg-black/50"
      data-testid="navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center space-x-3 group"
            data-testid="logo-link"
          >
            <img 
              src="https://customer-assets.emergentagent.com/job_horseform/artifacts/3mdgq893_image.png"
              alt="Racing Mail"
              className="h-10 w-auto group-hover:drop-shadow-[0_0_15px_rgba(0,255,0,0.5)] transition-all duration-300"
            />
            <span className="font-chivo font-black text-xl tracking-tight hidden sm:block">
              RACING MAIL
            </span>
          </Link>

          {/* Navigation Links */}
          {isAuthenticated && (
            <div className="hidden md:flex items-center space-x-8">
              <Link
                to="/dashboard"
                className={`text-sm font-medium uppercase tracking-wider transition-colors ${
                  isActive('/dashboard')
                    ? 'text-primary'
                    : 'text-zinc-400 hover:text-primary'
                }`}
                data-testid="nav-dashboard"
              >
                Dashboard
              </Link>
              <Link
                to="/analysis"
                className={`text-sm font-medium uppercase tracking-wider transition-colors ${
                  isActive('/analysis')
                    ? 'text-primary'
                    : 'text-zinc-400 hover:text-primary'
                }`}
                data-testid="nav-analysis"
              >
                Analysis
              </Link>
              <Link
                to="/history"
                className={`text-sm font-medium uppercase tracking-wider transition-colors ${
                  isActive('/history')
                    ? 'text-primary'
                    : 'text-zinc-400 hover:text-primary'
                }`}
                data-testid="nav-history"
              >
                History
              </Link>
              <Link
                to="/pricing"
                className={`text-sm font-medium uppercase tracking-wider transition-colors ${
                  isActive('/pricing')
                    ? 'text-primary'
                    : 'text-zinc-400 hover:text-primary'
                }`}
                data-testid="nav-pricing"
              >
                Pricing
              </Link>
              {(user?.subscription_tier === 'pro' || user?.subscription_tier === 'enterprise') && (
                <Link
                  to="/custom-formula"
                  className={`text-sm font-medium uppercase tracking-wider transition-colors ${
                    isActive('/custom-formula')
                      ? 'text-primary'
                      : 'text-zinc-400 hover:text-primary'
                  }`}
                  data-testid="nav-custom-formula"
                >
                  🔧 Custom
                </Link>
              )}
            </div>
          )}

          {/* Auth Buttons */}
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <div className="hidden sm:flex items-center space-x-2">
                  <span className="text-sm text-zinc-400">
                    {user?.email}
                  </span>
                  <span className="px-2 py-1 text-xs font-mono font-bold bg-primary/10 text-primary border border-primary/20 rounded">
                    {user?.subscription_tier?.toUpperCase()}
                  </span>
                </div>
                <Button
                  onClick={handleLogout}
                  variant="ghost"
                  className="text-zinc-400 hover:text-white"
                  data-testid="logout-btn"
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button
                    variant="ghost"
                    className="text-zinc-400 hover:text-white"
                    data-testid="login-btn"
                  >
                    Login
                  </Button>
                </Link>
                <Link to="/register">
                  <Button
                    className="bg-primary text-black font-bold hover:bg-primary/90 hover:shadow-neon transition-all"
                    data-testid="register-btn"
                  >
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
