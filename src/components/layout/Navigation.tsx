import { User } from '../types';
import { storage } from '../../services/storage';
import { LogOut, BookOpen, Award, User as UserIcon, FileText, Home, type LucideIcon } from 'lucide-react';

interface NavigationProps {
  user: User;
  currentView: string;
  onNavigate: (view: string) => void;
  onLogout: () => void;
}

export const Navigation = ({ user, currentView, onNavigate, onLogout }: NavigationProps) => {
  const handleLogout = () => {
    if (confirm('¿Estás seguro de cerrar sesión?')) {
      storage.setCurrentUser(null);
      onLogout();
    }
  };

  const NavButton = ({ view, icon: Icon, label }: { view: string; icon: LucideIcon; label: string }) => (
    <button
      onClick={() => onNavigate(view)}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
        currentView === view
          ? 'bg-blue-800 text-white'
          : 'text-blue-200 hover:bg-blue-800'
      }`}
    >
      <Icon className="w-5 h-5" />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-8 h-8" />
            <div>
              <h1 className="text-xl font-bold">Sistema de Certificación</h1>
              <p className="text-xs text-blue-200">UNCP - Facultad de Ingeniería de Sistemas</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <UserIcon className="w-5 h-5" />
              <div className="text-right">
                <p className="font-medium">{user.fullName}</p>
                <p className="text-xs text-blue-200">
                  {user.isCommittee ? 'Comité Técnico' : 'Usuario'}
                </p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-blue-950 rounded-lg hover:bg-blue-950 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Salir</span>
            </button>
          </div>
        </div>

        <div className="flex gap-2 mt-4">
          <NavButton view="home" icon={Home} label="Inicio" />
          {user.isCommittee ? (
            <NavButton view="manage-exams" icon={BookOpen} label="Gestionar Exámenes" />
          ) : (
            <NavButton view="exams" icon={BookOpen} label="Exámenes" />
          )}
          <NavButton view="certificates" icon={Award} label="Mis Certificados" />
          <NavButton view="curriculum" icon={FileText} label="Mi Currículum" />
        </div>
      </div>
    </nav>
  );
};
