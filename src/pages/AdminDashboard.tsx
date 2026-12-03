
import React, { useState, useEffect } from 'react';
import {
  fetchGuestVisits,
  type GuestVisit,
  SUPABASE_CONFIGURED,
  supabase,
} from '../lib/supabase';
import '../styles/AdminDashboard.css';

type Phase = 'login' | 'loading' | 'dashboard';

const AdminDashboard: React.FC = () => {
  const [phase, setPhase] = useState<Phase>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [guests, setGuests] = useState<GuestVisit[]>([]);

  // Check existing Supabase login session
  useEffect(() => {
    let mounted = true;

    const checkSession = async () => {
      if (!supabase) return;

      const { data: { session } } = await supabase.auth.getSession();

      if (session && mounted) {
        setPhase('loading');

        const data = await fetchGuestVisits();

        if (mounted) {
          setGuests(data);
          setPhase('dashboard');
        }
      }
    };

    checkSession();

    return () => {
      mounted = false;
    };
  }, []);

  const loadData = async () => {
    const data = await fetchGuestVisits();
    setGuests(data);
    setPhase('dashboard');
  };

  // Admin login
  const handleLogin = async () => {
    if (!supabase) {
      setError('Supabase is not configured.');
      return;
    }

    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }

    setError('');
    setPhase('loading');

    const { error: loginError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (loginError) {
      setError(loginError.message);
      setPhase('login');
      return;
    }

    await loadData();
  };

  // Admin logout
  const handleLogout = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }

    setEmail('');
    setPassword('');
    setGuests([]);
    setError('');
    setPhase('login');
  };

  const formatDate = (iso: string | undefined) => {
    if (!iso) return '—';

    return new Date(iso).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const todayCount = guests.filter(g => {
    if (!g.created_at) return false;

    return new Date(g.created_at).toDateString() ===
      new Date().toDateString();
  }).length;

  // LOGIN SCREEN
  if (phase === 'login') {
    return (
      <div className="admin-wrapper">
        <div className="admin-login-card">
          <div className="admin-login-ornament">✦</div>

          <h1 className="admin-title">Admin Dashboard</h1>
          <p className="admin-subtitle">
            Manisha &amp; Shravan — Guest Tracking
          </p>

          <div className="admin-divider" />

          {!SUPABASE_CONFIGURED && (
            <p className="admin-error">
              Supabase is not configured. Please check your .env.local file.
            </p>
          )}

          <label className="admin-label">Admin Email</label>
          <input
            type="email"
            className="admin-input"
            placeholder="Enter your admin email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

          <label className="admin-label">Password</label>
          <input
            type="password"
            className="admin-input"
            placeholder="Enter your password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
          />

          {error && (
            <p className="admin-error">⚠ {error}</p>
          )}

          <button
            className="admin-btn"
            onClick={handleLogin}
            disabled={!SUPABASE_CONFIGURED}
          >
            Enter Dashboard
          </button>
        </div>
      </div>
    );
  }

  // LOADING SCREEN
  if (phase === 'loading') {
    return (
      <div className="admin-wrapper">
        <div className="admin-loading">
          <div className="admin-spinner" />
          <p>Loading guest data…</p>
        </div>
      </div>
    );
  }

  // DASHBOARD SCREEN
  return (
    <div className="admin-wrapper admin-dashboard">
      <div className="admin-header">
        <div>
          <h1 className="admin-title">Guest Dashboard</h1>
          <p className="admin-subtitle">
            Manisha &amp; Shravan Wedding
          </p>
        </div>

        <button
          className="admin-logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      {/* Stats */}
      <div className="admin-stats-row">
        <div className="admin-stat-card">
          <div className="admin-stat-number">{guests.length}</div>
          <div className="admin-stat-label">Total Entries</div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-number">{todayCount}</div>
          <div className="admin-stat-label">Today</div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-number">✓</div>
          <div className="admin-stat-label">Database Connected</div>
        </div>
      </div>

      {/* Guest table */}
      <div className="admin-table-wrap">
        <h2 className="admin-section-title">Guest Invitations</h2>

        {guests.length === 0 ? (
          <div className="admin-empty">
            No guest entries yet. Share your wedding website to get started!
          </div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Guest Name</th>
                <th>Blessing Message</th>
                <th>Date &amp; Time</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {guests.map((g, i) => (
                <tr key={g.id || i}>
                  <td>{i + 1}</td>

                  <td className="admin-guest-name">
                    {g.guest_name}
                  </td>

                  <td>
                    {g.guest_message || '—'}
                  </td>

                  <td>{formatDate(g.created_at)}</td>

                  <td>
                    <span className="admin-badge">
                      {g.invitation_generated
                        ? '✓ Invitation Generated'
                        : '— Visited'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="admin-footer">
        <p>
          Guest entries are protected by Supabase Row Level Security.
        </p>
      </div>
    </div>
  );
};

export default AdminDashboard;
