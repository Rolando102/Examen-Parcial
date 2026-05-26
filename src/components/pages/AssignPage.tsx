import { useMemo, useState } from 'react';
import { loadAssignments, loadExams, saveAssignments, uid } from '../utils/localStorageHelpers';
import { useAuth } from '../context/useAuth';
import type { Assignment, Exam } from '../types';

export default function AssignPage(){
  const { usersCount } = useAuth();
  const [exams] = useState<Exam[]>(() => loadExams());
  const [rows, setRows] = useState<Assignment[]>(() => loadAssignments());

  const [userId, setUserId] = useState('');
  const [userName, setUserName] = useState('');
  const [examId, setExamId] = useState('');

  const error = useMemo(()=>{
    if (!userId.trim()) return 'Ingresa el identificador del usuario.';
    if (!userName.trim()) return 'Ingresa el nombre del usuario.';
    if (!examId) return 'Selecciona un examen.';
    return null;
  }, [userId, userName, examId]);

  const assign = () => {
    if (error) { alert(error); return; }
    const row: Assignment = { id: uid(), userId: userId.trim(), userName: userName.trim(), examId, createdAt: new Date().toISOString() };
    const up = [row, ...rows];
    setRows(up); saveAssignments(up);
    setUserId(''); setUserName(''); setExamId('');
    alert('Examen asignado.');
  };

  const remove = (id: string) => {
    const up = rows.filter(r => r.id !== id);
    setRows(up); saveAssignments(up);
  };

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Asignar usuarios</p>
            <h2 className="title mt-2">Envía exámenes a los usuarios correctos</h2>
            <p className="helper max-w-2xl">Coordina el flujo desde una vista centrada en acción, con un resumen rápido del estado actual de tu plataforma.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="badge">{usersCount} usuarios registrados</span>
            <span className="badge">{exams.length} exámenes disponibles</span>
            <span className="badge">{rows.length} asignaciones activas</span>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-cyan-400/20 bg-slate-950/70 p-4">
            <p className="text-sm text-slate-300">Usuarios listos</p>
            <p className="mt-2 text-2xl font-bold text-white">{usersCount}</p>
          </div>
          <div className="rounded-2xl border border-cyan-400/20 bg-slate-950/70 p-4">
            <p className="text-sm text-slate-300">Exámenes disponibles</p>
            <p className="mt-2 text-2xl font-bold text-white">{exams.length}</p>
          </div>
          <div className="rounded-2xl border border-cyan-400/20 bg-slate-950/70 p-4">
            <p className="text-sm text-slate-300">Asignaciones activas</p>
            <p className="mt-2 text-2xl font-bold text-white">{rows.length}</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="card">
          <h3 className="text-lg font-semibold text-white">Nueva asignación</h3>
          <p className="helper mt-1">Completa los datos del usuario y selecciona el examen. El usuario podrá continuar en “Rendir”.</p>
          <div className="mt-4 space-y-4">
            <div>
              <label className="block text-sm text-slate-300">ID usuario</label>
              <input value={userId} onChange={e=>setUserId(e.target.value)} placeholder="DNI/código/email"/>
            </div>
            <div>
              <label className="block text-sm text-slate-300">Nombre del usuario</label>
              <input value={userName} onChange={e=>setUserName(e.target.value)} placeholder="Nombre completo"/>
            </div>
            <div>
              <label className="block text-sm text-slate-300">Examen</label>
              <select value={examId} onChange={e=>setExamId(e.target.value)}>
                <option value="">— Selecciona —</option>
                {exams.map(e => <option key={e.id} value={e.id}>{e.title} • {e.area}</option>)}
              </select>
            </div>
            <div className="flex flex-wrap gap-3 items-center">
              <button onClick={assign} className="px-5 py-2 rounded-2xl bg-linear-to-r from-teal-500 to-emerald-600 text-white font-bold shadow-[0_16px_40px_rgba(52,211,153,0.28)]">Asignar examen</button>
              {error && <span className="error">⚠ {error}</span>}
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-white">Asignaciones recientes</h3>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-slate-300">
                <tr><th className="text-left py-2">Usuario</th><th className="text-left py-2">ID</th><th className="text-left py-2">Examen</th><th className="text-left py-2">Fecha</th><th className="text-left py-2">Acciones</th></tr>
              </thead>
              <tbody className="text-slate-200">
                {rows.map(r => {
                  const exam = exams.find(e=>e.id===r.examId);
                  return (
                    <tr key={r.id} className="border-t border-slate-800">
                      <td className="py-2">{r.userName}</td>
                      <td className="py-2">{r.userId}</td>
                      <td className="py-2">{exam ? `${exam.title} • ${exam.area}` : '—'}</td>
                      <td className="py-2">{new Date(r.createdAt).toLocaleString()}</td>
                      <td className="py-2"><button onClick={()=>remove(r.id)} className="px-3 py-1 rounded-lg border border-rose-700 text-rose-300 hover:bg-rose-900/30">Eliminar</button></td>
                    </tr>
                  );
                })}
                {rows.length===0 && <tr><td className="py-3 text-slate-400" colSpan={5}>No hay asignaciones.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
