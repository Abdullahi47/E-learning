import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Button from '../components/Button.jsx';

const loginInitial = { email: '', password: '', remember: false };
const registerInitial = { name: '', email: '', password: '', confirmPassword: '' };

export default function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectPath = searchParams.get('redirect') || '/courses';

  const [mode, setMode] = useState('login');
  const [login, setLogin] = useState(loginInitial);
  const [register, setRegister] = useState(registerInitial);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  const validateEmail = (email) => /^\S+@\S+\.\S+$/.test(email);

  const handleLogin = (event) => {
    event.preventDefault();

    const nextErrors = {};

    if (!validateEmail(login.email)) {
      nextErrors.email = 'Enter a valid email.';
    }

    if (login.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      localStorage.setItem('learnsphere_user', JSON.stringify({ email: login.email }));
      setMessage('Login successful. Opening your course...');
      setTimeout(() => navigate(redirectPath), 700);
    } else {
      setMessage('');
    }
  };

  const handleRegister = (event) => {
    event.preventDefault();

    const nextErrors = {};

    if (!register.name.trim()) {
      nextErrors.name = 'Full name is required.';
    }

    if (!validateEmail(register.email)) {
      nextErrors.email = 'Enter a valid email.';
    }

    if (register.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }

    if (register.confirmPassword !== register.password) {
      nextErrors.confirmPassword = 'Passwords must match.';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      localStorage.setItem(
        'learnsphere_user',
        JSON.stringify({ email: register.email, name: register.name })
      );
      setMessage('Account created. Opening your course...');
      setTimeout(() => navigate(redirectPath), 700);
    } else {
      setMessage('');
    }
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setErrors({});
    setMessage('');
  };

  return (
    <section className="section-padding">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1fr] lg:items-center">
        <div className="hidden lg:block">
          <img
            src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80"
            alt="Students studying online"
            className="h-[620px] w-full rounded-lg object-cover shadow-soft"
          />
        </div>

        <div className="mx-auto w-full max-w-xl rounded-lg bg-white p-6 shadow-soft ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800 sm:p-8">
          <div>
            <p className="eyebrow">Student account</p>
            <h1 className="section-title">
              {mode === 'login' ? 'Welcome back.' : 'Create your account.'}
            </h1>
          </div>

          <div className="mt-8 grid grid-cols-2 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => switchMode('login')}
              className={`rounded-lg py-3 text-sm font-bold transition ${
                mode === 'login'
                  ? 'bg-white text-primary shadow-sm dark:bg-slate-950'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Login
            </button>

            <button
              type="button"
              onClick={() => switchMode('register')}
              className={`rounded-lg py-3 text-sm font-bold transition ${
                mode === 'register'
                  ? 'bg-white text-primary shadow-sm dark:bg-slate-950'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Register
            </button>
          </div>

          {mode === 'login' ? (
            <form onSubmit={handleLogin} className="mt-8 grid gap-5">
              <AuthField label="Email" error={errors.email}>
                <input
                  className="input-field"
                  value={login.email}
                  onChange={(event) => setLogin({ ...login, email: event.target.value })}
                  placeholder="you@example.com"
                />
              </AuthField>

              <AuthField label="Password" error={errors.password}>
                <input
                  className="input-field"
                  type="password"
                  value={login.password}
                  onChange={(event) => setLogin({ ...login, password: event.target.value })}
                  placeholder="Your password"
                />
              </AuthField>

              <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                <label className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={login.remember}
                    onChange={(event) => setLogin({ ...login, remember: event.target.checked })}
                    className="h-4 w-4 rounded border-slate-300 text-primary"
                  />
                  Remember me
                </label>

                <a href="#" className="font-bold text-primary">
                  Forgot password?
                </a>
              </div>

              <Button type="submit" className="w-full">
                Login
              </Button>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="mt-8 grid gap-5">
              <AuthField label="Full Name" error={errors.name}>
                <input
                  className="input-field"
                  value={register.name}
                  onChange={(event) => setRegister({ ...register, name: event.target.value })}
                  placeholder="Your full name"
                />
              </AuthField>

              <AuthField label="Email" error={errors.email}>
                <input
                  className="input-field"
                  value={register.email}
                  onChange={(event) => setRegister({ ...register, email: event.target.value })}
                  placeholder="you@example.com"
                />
              </AuthField>

              <AuthField label="Password" error={errors.password}>
                <input
                  className="input-field"
                  type="password"
                  value={register.password}
                  onChange={(event) => setRegister({ ...register, password: event.target.value })}
                  placeholder="Create password"
                />
              </AuthField>

              <AuthField label="Confirm Password" error={errors.confirmPassword}>
                <input
                  className="input-field"
                  type="password"
                  value={register.confirmPassword}
                  onChange={(event) =>
                    setRegister({ ...register, confirmPassword: event.target.value })
                  }
                  placeholder="Confirm password"
                />
              </AuthField>

              <Button type="submit" className="w-full">
                Create Account
              </Button>
            </form>
          )}

          {message && (
            <p className="mt-5 rounded-lg bg-teal-50 p-3 text-center text-sm font-bold text-teal-700 dark:bg-teal-950 dark:text-teal-200">
              {message}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

function AuthField({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">
        {label}
      </span>
      {children}
      {error && <span className="mt-2 block text-sm font-semibold text-red-600">{error}</span>}
    </label>
  );
}