'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();
  const [mode, setMode] = useState<'in' | 'up'>('in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const { error } =
      mode === 'in'
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });

    if (error) setMsg(error.message);
    else if (mode === 'up') setMsg('Check your email to confirm your account, then sign in.');
    else {
      router.push('/hub');
      router.refresh();
    }
  }

  return (
    <main>
      <img src="/emblem.png" alt="JOWECHY'S STUDY HUB logo" style={{ display: 'block', width: 200, maxWidth: '100%', margin: '0 auto 12px', borderRadius: 12 }} />
      <h1>{mode === 'in' ? 'Sign in' : 'Create account'}</h1>
      <form onSubmit={submit} style={{ display: 'grid', gap: 8, maxWidth: 320 }}>
        <input type="email" required placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input type="password" required minLength={6} placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
        <button type="submit">{mode === 'in' ? 'Sign in' : 'Sign up'}</button>
      </form>
      <p>
        <button onClick={() => setMode(mode === 'in' ? 'up' : 'in')}>
          {mode === 'in' ? 'Need an account? Sign up' : 'Have an account? Sign in'}
        </button>
      </p>
      {msg && <p>{msg}</p>}
    </main>
  );
}
