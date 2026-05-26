import { useMemo, useState } from 'react';
import type { Exam, ExamType, Question } from '../types';
import { loadExams, saveExams, uid } from '../utils/localStorageHelpers';
import QuestionForm from './QuestionForm';
import ExamList from './ExamList';


export default function ExamEditor() {
  const [exams, setExams] = useState<Exam[]>(() => loadExams());
  const [editingId, setEditingId] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [area, setArea] = useState('');
  const [type, setType] = useState<ExamType>('multiple');
  const [minScore, setMinScore] = useState<number>(60);
  const [questions, setQuestions] = useState<Question[]>([]);

  const isEditing = Boolean(editingId);

  const formError = useMemo(() => {
    if (!title.trim()) return 'Ingresa el título.';
    if (!area.trim()) return 'Ingresa el área temática.';
    if (!Number.isFinite(minScore) || minScore < 0 || minScore > 100) return 'El porcentaje mínimo debe estar entre 0 y 100.';
    if (questions.length < 2) return 'Un examen debe tener al menos 2 preguntas.';
    if (type === 'multiple') {
      for (const q of questions) {
        if (!q.choices || q.choices.length < 2 || !q.correctKey) return 'Cada pregunta de opción múltiple debe tener al menos 2 alternativas y una correcta.';
        if (!q.choices.find(c => c.key === q.correctKey)) return 'La alternativa correcta debe existir en la lista.';
      }
    }
    return null;
  }, [title, area, minScore, questions, type]);

  const resetForm = () => {
    setEditingId(null);
    setTitle(''); setArea(''); setType('multiple'); setMinScore(60); setQuestions([]);
  };

  const saveExam = () => {
    if (formError) { alert(formError); return; }
    if (isEditing) {
      const updated = exams.map(e => e.id === editingId ? ({
        ...e,
        title: title.trim(),
        area: area.trim(),
        type,
        minScore,
        questions,
        updatedAt: new Date().toISOString(),
      }) : e);
      setExams(updated); saveExams(updated);
      alert('Examen actualizado y guardado en LocalStorage.');
      resetForm();
    } else {
      const newExam: Exam = {
        id: uid(),
        title: title.trim(),
        area: area.trim(),
        type,
        minScore,
        questions,
        createdAt: new Date().toISOString(),
      };
      const updated = [newExam, ...exams];
      setExams(updated); saveExams(updated);
      alert('Examen creado y guardado en LocalStorage.');
      resetForm();
    }
  };

  const deleteExam = (id: string) => {
    const updated = exams.filter(e => e.id !== id);
    setExams(updated); saveExams(updated);
    if (editingId === id) resetForm();
  };

  const addQuestion = (q: Question) => setQuestions(prev => [q, ...prev]);
  const updateQuestion = (q: Question) => setQuestions(prev => prev.map(x => x.id === q.id ? q : x));
  const removeQuestion = (id: string) => setQuestions(prev => prev.filter(q => q.id !== id));

  const draftProgress = Math.min(100, Math.round((Number(Boolean(title.trim())) * 20) + (Number(Boolean(area.trim())) * 20) + (questions.length * 12) + (type === 'open' ? 8 : 10)));

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Editor de exámenes</p>
            <h2 className="title mt-2">Diseña exámenes con una experiencia más moderna</h2>
            <p className="helper max-w-2xl">Crea el examen, ajusta el mínimo de aprobación y organiza cada pregunta en una sola vista con feedback visual inmediato.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="badge">{exams.length} exámenes guardados</span>
            <span className="badge">{questions.length} preguntas en borrador</span>
            <span className="badge">{isEditing ? 'Modo edición' : 'Nuevo examen'}</span>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-cyan-400/20 bg-slate-950/70 p-4">
            <p className="text-sm text-slate-300">Progreso del borrador</p>
            <p className="mt-2 text-2xl font-bold text-white">{draftProgress}%</p>
          </div>
          <div className="rounded-2xl border border-cyan-400/20 bg-slate-950/70 p-4">
            <p className="text-sm text-slate-300">Tipo seleccionado</p>
            <p className="mt-2 text-lg font-bold text-white">{type === 'multiple' ? 'Opción múltiple' : 'Preguntas abiertas'}</p>
          </div>
          <div className="rounded-2xl border border-cyan-400/20 bg-slate-950/70 p-4">
            <p className="text-sm text-slate-300">Aprobación mínima</p>
            <p className="mt-2 text-2xl font-bold text-white">{minScore}%</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="card">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-white">Datos del examen</h3>
              <p className="helper mt-1">Completa los datos principales y añade preguntas para dejar el examen listo para usar.</p>
            </div>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="rounded-xl border border-slate-600 px-3 py-2 text-sm text-slate-100 hover:bg-slate-800"
            >
              Ir arriba
            </button>
          </div>

          <div className="mt-4 grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-slate-300">Título</label>
              <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Ej. Certificación Física"/>
            </div>
            <div>
              <label className="block text-sm text-slate-300">Área temática</label>
              <input value={area} onChange={e=>setArea(e.target.value)} placeholder="Ej. Mecánica"/>
            </div>
            <div>
              <label className="block text-sm text-slate-300">Tipo</label>
              <select value={type} onChange={e=>setType(e.target.value as ExamType)}>
                <option value="multiple">Opción múltiple</option>
                <option value="open">Preguntas abiertas</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-slate-300">% mínimo de aprobación</label>
              <input type="number" min={0} max={100} value={minScore} onChange={e=>setMinScore(Number(e.target.value))}/>
            </div>
          </div>

          <div className="mt-6">
            <QuestionForm examType={type} onSubmit={addQuestion} />
          </div>

          <div className="mt-4 flex flex-wrap gap-2 items-center">
            <button onClick={saveExam} className="px-5 py-2 rounded-2xl bg-linear-to-r from-cyan-500 to-sky-600 text-whitefont-bold shadow-[0_16px_40px_rgba(34,211,238,0.28)]">{isEditing ? 'Actualizar y guardar' : 'Guardar examen'}</button>
            <button onClick={resetForm} className="px-4 py-2 rounded-2xl border border-slate-600 text-slate-100 hover:bg-slate-800">Limpiar borrador</button>
            {formError && <span className="error">⚠ {formError}</span>}
          </div>
        </div>

        <div className="space-y-6">
          <div className="card">
            <h3 className="text-lg font-semibold text-white">Resumen del borrador</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-100">
              <div className="flex items-center justify-between rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2">
                <span>Título</span>
                <span className="font-semibold">{title.trim() || 'Sin definir'}</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2">
                <span>Área</span>
                <span className="font-semibold">{area.trim() || 'Sin definir'}</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2">
                <span>Preguntas agregadas</span>
                <span className="font-semibold">{questions.length}</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-2">
                <span>Tipo</span>
                <span className="font-semibold">{type === 'multiple' ? 'Múltiple' : 'Abierta'}</span>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold text-white">Preguntas del borrador</h3>
            <div className="mt-4 space-y-3">
              {questions.map((q, index) => (
                <div key={q.id} className="rounded-2xl border border-slate-700 bg-slate-950/65 p-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm text-cyan-300">Pregunta {index + 1}</p>
                    <button onClick={()=>removeQuestion(q.id)} className="text-xs text-rose-300">Eliminar</button>
                  </div>
                  <p className="mt-2 text-sm text-slate-100">{q.text}</p>
                  {type === 'multiple' && q.choices && (
                    <ul className="mt-2 text-sm text-slate-200">
                      {q.choices.map(ch => (
                        <li key={ch.key}>• {ch.key}. {ch.text}</li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-3">
                    <QuestionForm examType={type} initial={q} onSubmit={updateQuestion} onCancel={()=>{}} />
                  </div>
                </div>
              ))}
              {questions.length === 0 && (
                <div className="rounded-2xl border border-dashed border-slate-700 p-4 text-sm text-slate-300">
                  Aún no tienes preguntas en el borrador. Agrega la primera para empezar.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <ExamList exams={exams} onEdit={(id) => {
        const exam = exams.find(e => e.id === id);
        if (exam) {
          setEditingId(id);
          setTitle(exam.title); setArea(exam.area); setType(exam.type);
          setMinScore(exam.minScore); setQuestions(exam.questions);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }} onDelete={id => deleteExam(id)} />
    </div>
  );
}
