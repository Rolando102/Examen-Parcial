import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, UserPlus } from 'lucide-react';
import { useAuth } from '../context/useAuth';

type AuthMode = 'login' | 'register';

const initialLoginState = { identifier: '', password: '' };
const initialRegisterState = {
  id: '',
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
};

export default function AuthPage() {
  const navigate = useNavigate();
  const { user, login, register } = useAuth();
  const [mode, setMode] = useState<AuthMode>('login');
  const [loginData, setLoginData] = useState(initialLoginState);
  const [registerData, setRegisterData] = useState(initialRegisterState);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [navigate, user]);

  const handleLogin = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    const result = login(loginData.identifier.trim(), loginData.password);
    if (!result.ok) {
      setError(result.msg ?? 'No pudimos iniciar sesión.');
      return;
    }

    navigate('/');
  };

  const handleRegister = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (registerData.password !== registerData.confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    const result = register({
      id: registerData.id.trim(),
      name: registerData.name.trim(),
      email: registerData.email.trim(),
      password: registerData.password,
    });

    if (!result.ok) {
      setError(result.msg ?? 'No pudimos registrar al usuario.');
      return;
    }

    navigate('/');
  };

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-8 lg:flex-row">
      <div className="flex-1 rounded-[28px] border border-[var(--auth-header-border)] bg-[var(--auth-header-bg)] p-8 shadow-[0_30px_90px_rgba(16,185,129,0.18)]">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-[24px] bg-emerald-500/20 text-3xl">
          🔐
        </div>
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-300">Acceso seguro</p>
        <h2 className="mt-4 text-3xl font-black text-[var(--text)]">Controla el acceso a la plataforma</h2>
        <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
          Inicia sesión para administrar exámenes y certificados, o crea una cuenta para empezar a usar la plataforma desde cero.
        </p>
        <div className="mt-8 grid gap-3 text-sm text-[var(--muted)] sm:grid-cols-2">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-4">
            <p className="font-semibold text-[var(--text)]">Rápido</p>
            <p className="mt-2">Acceso inmediato con tu ID o correo registrado.</p>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-4">
            <p className="font-semibold text-[var(--text)]">Seguro</p>
            <p className="mt-2">Las credenciales se validan con un hash local.</p>
          </div>
        </div>
      </div>

      <div className="flex-1 rounded-[28px] border border-[var(--header-border)] bg-[var(--panel)] p-6 shadow-[0_30px_90px_rgba(34,211,238,0.18)] sm:p-8">
        <div className="mb-6 flex gap-2 rounded-full bg-[var(--surface)] p-1">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`flex-1 rounded-full px-4 py-2 text-sm font-bold transition ${mode === 'login' ? 'bg-cyan-500 text-slate-950' : 'text-[var(--text)]'}`}
          >
            <span className="inline-flex items-center gap-2"><LogIn className="h-4 w-4" /> Iniciar sesión</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`flex-1 rounded-full px-4 py-2 text-sm font-bold transition ${mode === 'register' ? 'bg-cyan-500 text-slate-950' : 'text-[var(--text)]'}`}
          >
            <span className="inline-flex items-center gap-2"><UserPlus className="h-4 w-4" /> Registro</span>
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-2xl border border-[var(--danger)] bg-[var(--panel)] px-4 py-3 text-sm text-[var(--danger)]">
            {error}
          </div>
        )}

        {mode === 'login' ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[var(--text)]">ID o correo</label>
              <input
                value={loginData.identifier}
                onChange={(event) => setLoginData((prev) => ({ ...prev, identifier: event.target.value }))}
                className="w-full rounded-2xl border border-[var(--border)] bg-[var(--input-bg)] px-4 py-3 text-[var(--text)] outline-none transition focus:border-[var(--border-strong)]"
                placeholder="Ej. 12345678 o correo@empresa.com"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[var(--text)]">Contraseña</label>
              <input
                type="password"
                value={loginData.password}
                onChange={(event) => setLoginData((prev) => ({ ...prev, password: event.target.value }))}
                className="w-full rounded-2xl border border-[var(--border)] bg-[var(--input-bg)] px-4 py-3 text-[var(--text)] outline-none transition focus:border-[var(--border-strong)]"
              />
            </div>

            <button type="submit" className="w-full rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-black text-slate-950 transition hover:bg-cyan-400">
              Entrar a la plataforma
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[var(--text)]">ID</label>
              <input
                value={registerData.id}
                onChange={(event) => setRegisterData((prev) => ({ ...prev, id: event.target.value }))}
                className="w-full rounded-2xl border border-[var(--border)] bg-[var(--input-bg)] px-4 py-3 text-[var(--text)] outline-none transition focus:border-[var(--border-strong)]"
                placeholder="DNI, código o identificador"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[var(--text)]">Nombre</label>
              <input
                value={registerData.name}
                onChange={(event) => setRegisterData((prev) => ({ ...prev, name: event.target.value }))}
                className="w-full rounded-2xl border border-[var(--border)] bg-[var(--input-bg)] px-4 py-3 text-[var(--text)] outline-none transition focus:border-[var(--border-strong)]"
                placeholder="Nombre completo"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[var(--text)]">Correo</label>
              <input
                type="email"
                value={registerData.email}
                onChange={(event) => setRegisterData((prev) => ({ ...prev, email: event.target.value }))}
                className="w-full rounded-2xl border border-[var(--border)] bg-[var(--input-bg)] px-4 py-3 text-[var(--text)] outline-none transition focus:border-[var(--border-strong)]"
                placeholder="correo@empresa.com"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[var(--text)]">Contraseña</label>
              <input
                type="password"
                value={registerData.password}
                onChange={(event) => setRegisterData((prev) => ({ ...prev, password: event.target.value }))}
                className="w-full rounded-2xl border border-[var(--border)] bg-[var(--input-bg)] px-4 py-3 text-[var(--text)] outline-none transition focus:border-[var(--border-strong)]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[var(--text)]">Confirmar contraseña</label>
              <input
                type="password"
                value={registerData.confirmPassword}
                onChange={(event) => setRegisterData((prev) => ({ ...prev, confirmPassword: event.target.value }))}
                className="w-full rounded-2xl border border-[var(--border)] bg-[var(--input-bg)] px-4 py-3 text-[var(--text)] outline-none transition focus:border-[var(--border-strong)]"
              />
            </div>

            <button type="submit" className="w-full rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-black text-slate-950 transition hover:bg-cyan-400">
              Crear cuenta
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
