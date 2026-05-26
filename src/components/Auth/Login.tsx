import { useState } from 'react';
import { LogIn } from 'lucide-react';
import { useAuth } from '../context/useAuth';

interface LoginProps {
  onSuccess: () => void;
  onToggleMode: () => void;
}

export const Login = ({ onSuccess, onToggleMode }: LoginProps) => {
  const { login } = useAuth();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    const result = login(identifier.trim(), password);
    if (!result.ok) {
      setError(result.msg ?? 'No pudimos iniciar sesión.');
      return;
    }

    onSuccess();
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <div className="mb-6 flex items-center justify-center">
          <LogIn className="h-12 w-12 text-blue-600" />
        </div>
        <h2 className="mb-2 text-center text-3xl font-bold text-slate-800">Iniciar Sesión</h2>
        <p className="mb-8 text-center text-slate-600">Sistema de Certificación en Línea</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              ID o correo
            </label>
            <input
              type="text"
              value={identifier}
              onChange={(event) => setIdentifier(event.target.value)}
              className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Ingresar
          </button>
        </form>

        <p className="mt-6 text-center text-slate-600">
          ¿No tienes una cuenta?{' '}
          <button
            onClick={onToggleMode}
            className="font-medium text-blue-600 hover:underline"
          >
            Registrarse
          </button>
        </p>
      </div>
    </div>
  );
};
