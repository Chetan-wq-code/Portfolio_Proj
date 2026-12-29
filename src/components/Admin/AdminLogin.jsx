import React, { useState } from 'react';

const AdminLogin = ({ onSuccess, onBack, statusNotice = '' }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ username, password }),
      });

      let payload = {};
      try {
        payload = await response.json();
      } catch {
        payload = {};
      }

      if (!response.ok) {
        throw new Error(
          payload.error ||
            (response.status === 503
              ? 'Admin auth env vars are not configured on the server.'
              : 'Unable to sign in. Make sure the API server is running.'),
        );
      }

      setPassword('');
      onSuccess?.(payload.username || username.trim());
    } catch (err) {
      setError(
        err.message ||
          'Unable to reach the authentication server. Try again in a moment.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#11071f] text-white flex items-center justify-center px-6 py-12 relative overflow-hidden">
      <div className="cosmic-radial-glow animate-pulse-orb absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full opacity-60 pointer-events-none" />
      <div className="bg-dot-grid absolute inset-0 opacity-25 pointer-events-none" />

      <div className="relative z-10 w-full max-w-md">
        <div className="cosmic-exp-card rounded-2xl p-8 sm:p-10 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-[#2c1250] border border-[#a362ff]/50 flex items-center justify-center text-2xl shadow-[0_0_26px_rgba(163,98,255,0.4)]">
              🔒
            </div>
            <h1 className="font-display text-3xl text-white">Admin Sign In</h1>
            <p className="text-xs text-white/65">
              Sign in with your administrator credentials to manage your portfolio.
            </p>
          </div>

          {statusNotice && (
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs leading-relaxed">
              {statusNotice}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label
                htmlFor="admin-username"
                className="block text-[11px] font-semibold uppercase tracking-widest text-[#ccd6f6]/80"
              >
                Username
              </label>
              <input
                id="admin-username"
                name="username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                required
                className="w-full px-4 py-3 rounded-xl bg-[#11071f]/90 border border-[#4f228d]/80 text-white placeholder-white/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#a362ff]/60 focus:border-[#a362ff] transition-all"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="admin-password"
                className="block text-[11px] font-semibold uppercase tracking-widest text-[#ccd6f6]/80"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  required
                  className="w-full px-4 py-3 pr-16 rounded-xl bg-[#11071f]/90 border border-[#4f228d]/80 text-white placeholder-white/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#a362ff]/60 focus:border-[#a362ff] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-semibold uppercase tracking-wider text-[#a362ff] hover:text-white transition-colors cursor-pointer"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-medium">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-shine w-full py-3.5 rounded-xl bg-[#4f228d] hover:bg-[#693b93] border border-[#a362ff]/50 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm tracking-wide shadow-[0_0_24px_rgba(113,39,186,0.4)] transition-all cursor-pointer"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="pt-4 border-t border-white/10 text-center">
            <button
              type="button"
              onClick={onBack}
              className="text-xs font-semibold text-white/60 hover:text-[#a362ff] transition-colors cursor-pointer"
            >
              ← Back to Live Portfolio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
