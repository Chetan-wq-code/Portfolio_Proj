import React, { useEffect, useState } from 'react';
import AdminDashboard from './AdminDashboard';
import AdminLogin from './AdminLogin';

const AdminGate = ({ onBack }) => {
  const [authState, setAuthState] = useState({
    checking: true,
    authenticated: false,
    username: '',
    notice: '',
  });

  useEffect(() => {
    let active = true;

    const checkSession = async () => {
      try {
        const response = await fetch('/api/admin/session', {
          method: 'GET',
          credentials: 'same-origin',
        });

        const contentType = response.headers.get('content-type') || '';
        if (!response.ok || !contentType.includes('application/json')) {
          if (active) {
            setAuthState({
              checking: false,
              authenticated: false,
              username: '',
              notice:
                'Auth API is unreachable. Start the local backend (node server.js) or deploy to Vercel.',
            });
          }
          return;
        }

        const payload = await response.json();
        if (!active) return;

        if (payload.authenticated) {
          setAuthState({
            checking: false,
            authenticated: true,
            username: payload.username || 'admin',
            notice: '',
          });
        } else {
          setAuthState({
            checking: false,
            authenticated: false,
            username: '',
            notice:
              payload.configured === false
                ? 'Admin authentication is not configured yet. Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET in your environment (.env locally or Vercel Environment Variables).'
                : '',
          });
        }
      } catch {
        if (active) {
          setAuthState({
            checking: false,
            authenticated: false,
            username: '',
            notice:
              'Auth API is unreachable. Start the local backend (node server.js) or deploy to Vercel.',
          });
        }
      }
    };

    checkSession();
    return () => {
      active = false;
    };
  }, []);

  const handleLoginSuccess = (username) => {
    setAuthState({
      checking: false,
      authenticated: true,
      username,
      notice: '',
    });
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', {
        method: 'POST',
        credentials: 'same-origin',
      });
    } catch {
      // Clear local view state even if network request fails
    }

    setAuthState({
      checking: false,
      authenticated: false,
      username: '',
      notice: '',
    });
  };

  if (authState.checking) {
    return (
      <div className="min-h-screen bg-[#11071f] text-white flex flex-col items-center justify-center gap-4 px-6">
        <div className="w-10 h-10 rounded-full border-2 border-[#a362ff]/30 border-t-[#a362ff] animate-spin" />
        <p className="font-display text-sm text-white/70">
          Verifying admin session...
        </p>
      </div>
    );
  }

  if (!authState.authenticated) {
    return (
      <AdminLogin
        onSuccess={handleLoginSuccess}
        onBack={onBack}
        statusNotice={authState.notice}
      />
    );
  }

  return (
    <AdminDashboard
      onBack={onBack}
      onLogout={handleLogout}
      username={authState.username}
    />
  );
};

export default AdminGate;
