import { useState } from 'react';
import { useAuth } from '../../Context/AuthContext';
import { supabase } from '../../lib/supabase';
import './Account.css';
import { Link } from 'react-router-dom';

export default function Account() {
  const { user, loading } = useAuth();
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: { preventDefault(): void }) => {
    e.preventDefault();
    setBusy(true);
    setMessage('');

    const { data, error } = isSignup
      ? await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/account` },
        })
      : await supabase.auth.signInWithPassword({ email, password });

    if (error) setMessage(error.message);
    else if (!data.session) setMessage('Check your email to confirm your account.');
    setPassword('');
    setBusy(false);
  };

  if (loading) return <section className="account">Loading...</section>;

  if (user) {
    return (
      <section className="account">
        <div className="account__card">
          <h1>My account</h1>
          <p>{user.email}</p>
          <Link to='/orders'>View my Orders</Link>
          <button type="button" onClick={() => supabase.auth.signOut()}>
            Log out
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="account">
      <form className="account__card" onSubmit={handleSubmit}>
        <h1>{isSignup ? 'Create account' : 'Log in'}</h1>
        <input
          type="email"
          placeholder="Email"
          aria-label="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          aria-label="Password"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" disabled={busy}>
          {busy ? 'Please wait...' : isSignup ? 'Sign up' : 'Log in'}
        </button>
        {message && <p role="status">{message}</p>}
        <button
          type="button"
          className="account__switch"
          onClick={() => {
            setIsSignup(!isSignup);
            setMessage('');
          }}
        >
          {isSignup ? 'Already have an account? Log in' : 'New here? Create an account'}
        </button>
      </form>
    </section>
  );
}