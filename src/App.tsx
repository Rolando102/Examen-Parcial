import { StrictMode } from 'react'
import { BrowserRouter,Routes, Route, NavLink, useLocation} from 'react-router-dom'
import ExamsAdmin from './components/pages/ExamsAdmin'
import CertificatePage from './components/pages/CertificatePage'
import AssignPage from './components/pages/AssignPage'
import TakeExamPage from './components/pages/TakeExamPage'
import CVPage from './components/pages/CVPage'
import AuthPage from './components/Auth/AuthPage'
import UsersPage from './components/pages/UsersPage'
import AuthProvider from './components/context/authContext'
import { useAuth } from './components/context/useAuth'
import './index.css'

export function UserSection() {
  const { user, logout } = useAuth()

  if (user) {
    return (
      <div className="flex items-center gap-3 rounded-[20px] border border-[var(--border)] bg-[var(--panel)] px-3 py-2 shadow-[0_12px_30px_rgba(34,211,238,0.15)]">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan-600/30 text-lg">
          👤
        </div>
        <div className="text-left">
          <p className="text-[0.65rem] uppercase tracking-[0.24em] text-[var(--muted)]">Sesión activa</p>
          <p className="text-sm font-semibold text-[var(--text)]">{user.name}</p>
        </div>

        <button
          onClick={logout}
          className="ml-1 rounded-xl bg-rose-500/90 px-4 py-2 text-sm font-bold text-white shadow-[0_12px_30px_rgba(244,63,94,0.28)] transition-all duration-300 hover:bg-rose-500 hover:scale-[1.02]"
        >
          Salir
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <NavLink
        to="/auth"
        className="rounded-2xl bg-linear-to-r from-cyan-500 to-sky-600 px-5 py-2.5 text-sm font-bold text-white-950 shadow-[0_16px_40px_rgba(34,211,238,0.28)] transition-all duration-300 hover:scale-[1.03]"
      >
        Entrar
      </NavLink>
    </div>
  )
}

export function Layout() {
  const location = useLocation()
  const isAuthRoute = location.pathname === '/auth' || location.pathname === '/login' || location.pathname === '/registro'

  const link = (to: string, label: string) => (
    <NavLink
      to={to}
      className={({ isActive }: { isActive: boolean }) =>
        `
        min-w-27.5
        rounded-2xl
        px-4
        py-2.5
        text-center
        text-sm
        font-bold
        transition-all
        duration-300
        ${
          isActive
            ? 'bg-linear-to-r from-cyan-500 to-sky-600 text-slate-950 shadow-[0_16px_40px_rgba(34,211,238,0.28)] scale-[1.02]'
            : 'bg-[var(--panel)] text-[var(--text)] border border-[var(--border)] hover:border-[var(--border-strong)] hover:bg-[var(--surface)] hover:scale-[1.02]'
        }
        `
      }
    >
      {label}
    </NavLink>
  )

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <div className="mx-auto max-w-7xl p-4 sm:p-6">
        <header className={`sticky top-0 z-50 overflow-hidden rounded-[30px] border px-5 py-4 shadow-[0_30px_90px_rgba(15,23,42,0.16)] backdrop-blur-2xl sm:px-6 sm:py-5 ${isAuthRoute ? 'border-[var(--auth-header-border)] bg-[var(--auth-header-bg)]' : 'border-[var(--header-border)] bg-[var(--header-bg)]'}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.18),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.14),transparent_25%)]" />

          <div className={`relative ${isAuthRoute ? 'flex flex-col items-center text-center gap-3' : 'flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between'}`}>
            <div className={`flex items-center ${isAuthRoute ? 'flex-col justify-center gap-3 text-center' : 'gap-4'}`}>
              <div className={`flex shrink-0 items-center justify-center rounded-[22px] bg-linear-to-br from-cyan-500 via-sky-500 to-blue-600 text-3xl shadow-[0_18px_40px_rgba(34,211,238,0.3)] ${isAuthRoute ? 'h-16 w-16' : 'h-14 w-14'}`}>
                
              </div>

              <div className={isAuthRoute ? 'max-w-xl' : ''}>
                <p className={`mb-1 font-bold uppercase tracking-[0.35em] ${isAuthRoute ? 'text-emerald-300 text-[0.7rem]' : 'text-[var(--accent)] text-[0.68rem]'}`}>
                  CertificacionesPro
                </p>
                <h1 className={`${isAuthRoute ? 'text-[1.5rem] sm:text-[1.75rem]' : 'max-w-2xl text-[1.4rem] sm:text-[1.7rem]'} font-black tracking-tight text-[var(--text)]`}>
                  {isAuthRoute ? 'Accede a tu cuenta o crea una nueva' : 'Plataforma profesional de evaluaciones y certificados'}
                </h1>
                <p className={`mt-2 text-sm ${isAuthRoute ? 'text-emerald-200/90' : 'text-[var(--muted)]'}`}>
                  {isAuthRoute ? 'Inicia sesión para continuar o regístrate para empezar a usar la plataforma.' : 'Diseña exámenes, asigna usuarios y genera certificados con una experiencia moderna.'}
                </p>
              </div>
            </div>

            {!isAuthRoute && (
              <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:gap-6">
                <nav className="flex flex-wrap items-center justify-center gap-2.5">
                  {link('/', 'Editor')}
                  {link('/asignar', ' Asignar')}
                  {link('/rendir', 'Rendir')}
                  {link('/certificado', 'Certificados')}
                  {link('/cv', ' CV')}
                  {link('/usuarios', 'Usuarios')}
                </nav>

                <div className="flex items-center justify-center">
                  <UserSection />
                </div>
              </div>
            )}
          </div>
        </header>

        <main className="mt-8">
          <Routes>
            <Route path="/" element={<ExamsAdmin />} />
            <Route path="/asignar" element={<AssignPage />} />
            <Route path="/rendir" element={<TakeExamPage />} />
            <Route path="/certificado" element={<CertificatePage />} />
            <Route path="/cv" element={<CVPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/login" element={<AuthPage />} />
            <Route path="/registro" element={<AuthPage />} />
            <Route path="/usuarios" element={<UsersPage />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <StrictMode>
      <BrowserRouter>
        <AuthProvider>
          <Layout />
        </AuthProvider>
      </BrowserRouter>
    </StrictMode>
  )
}
