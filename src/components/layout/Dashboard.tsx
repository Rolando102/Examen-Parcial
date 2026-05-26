import { User } from '../types';
import { storage } from '../../services/storage';
import { Award, BookOpen, CheckCircle, Clock, type LucideIcon } from 'lucide-react';

interface DashboardProps {
  user: User;
  onNavigate: (view: string) => void;
}

export const Dashboard = ({ user, onNavigate }: DashboardProps) => {
  const exams = storage.getExams();
  const userAttempts = storage.getUserAttempts(user.id);
  const userCertificates = storage.getUserCertificates(user.id);

  const completedExams = userAttempts.length;
  const passedExams = userAttempts.filter(a => a.passed).length;
  const availableExams = exams.length - completedExams;

  const StatCard = ({
    icon: Icon,
    title,
    value,
    color,
    action
  }: {
    icon: LucideIcon;
    title: string;
    value: number;
    color: string;
    action?: () => void;
  }) => (
    <div
      className={`bg-white rounded-lg shadow-md p-6 ${action ? 'cursor-pointer hover:shadow-lg transition-shadow' : ''}`}
      onClick={action}
    >
      <div className="flex items-center justify-between mb-4">
        <Icon className={`w-8 h-8 ${color}`} />
        <span className={`text-3xl font-bold ${color}`}>{value}</span>
      </div>
      <h3 className="text-slate-600 font-medium">{title}</h3>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">
          Bienvenido, {user.fullName}
        </h2>
        <p className="text-slate-600">
          {user.isCommittee
            ? 'Panel de administración del Comité Técnico'
            : 'Comienza a certificar tus conocimientos'}
        </p>
      </div>

      {user.isCommittee ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard
            icon={BookOpen}
            title="Total de Exámenes"
            value={exams.length}
            color="text-blue-600"
            action={() => onNavigate('manage-exams')}
          />
          <StatCard
            icon={Clock}
            title="Intentos Totales"
            value={storage.getAttempts().length}
            color="text-yellow-600"
          />
          <StatCard
            icon={Award}
            title="Certificados Emitidos"
            value={storage.getCertificates().length}
            color="text-green-600"
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={BookOpen}
            title="Exámenes Disponibles"
            value={availableExams}
            color="text-blue-600"
            action={() => onNavigate('exams')}
          />
          <StatCard
            icon={Clock}
            title="Exámenes Completados"
            value={completedExams}
            color="text-yellow-600"
          />
          <StatCard
            icon={CheckCircle}
            title="Exámenes Aprobados"
            value={passedExams}
            color="text-green-600"
          />
          <StatCard
            icon={Award}
            title="Certificados Obtenidos"
            value={userCertificates.length}
            color="text-purple-600"
            action={() => onNavigate('certificates')}
          />
        </div>
      )}

      {user.isCommittee ? (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-slate-800 mb-4">Acciones Rápidas</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => onNavigate('manage-exams')}
              className="flex items-center gap-3 p-4 border-2 border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
            >
              <BookOpen className="w-6 h-6 text-blue-600" />
              <div className="text-left">
                <h4 className="font-bold text-slate-800">Crear Nuevo Examen</h4>
                <p className="text-sm text-slate-600">Agregar preguntas y configurar criterios</p>
              </div>
            </button>
            <button
              onClick={() => onNavigate('certificates')}
              className="flex items-center gap-3 p-4 border-2 border-green-200 rounded-lg hover:bg-green-50 transition-colors"
            >
              <Award className="w-6 h-6 text-green-600" />
              <div className="text-left">
                <h4 className="font-bold text-slate-800">Ver Certificados</h4>
                <p className="text-sm text-slate-600">Revisar certificados emitidos</p>
              </div>
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-slate-800 mb-4">Próximos Pasos</h3>
          <div className="space-y-3">
            {availableExams > 0 && (
              <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
                <BookOpen className="w-6 h-6 text-blue-600 mt-1" />
                <div>
                  <h4 className="font-bold text-slate-800">Rinde un Examen</h4>
                  <p className="text-sm text-slate-600 mb-2">
                    Tienes {availableExams} examen{availableExams !== 1 ? 'es' : ''} disponible{availableExams !== 1 ? 's' : ''} para rendir
                  </p>
                  <button
                    onClick={() => onNavigate('exams')}
                    className="text-sm font-medium text-blue-600 hover:text-blue-800"
                  >
                    Ver Exámenes →
                  </button>
                </div>
              </div>
            )}
            <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg">
              <Award className="w-6 h-6 text-slate-600 mt-1" />
              <div>
                <h4 className="font-bold text-slate-800">Completa tu Currículum</h4>
                <p className="text-sm text-slate-600 mb-2">
                  Agrega tu experiencia y formación académica
                </p>
                <button
                  onClick={() => onNavigate('curriculum')}
                  className="text-sm font-medium text-slate-600 hover:text-slate-800"
                >
                  Editar Currículum →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
