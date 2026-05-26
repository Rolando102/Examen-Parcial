import { useRef, useState } from 'react';
import { loadExams, uid } from '../utils/localStorageHelpers';
import type { Exam } from '../types';
import CertificateCanvas from '../cert/CertificateCanvas';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

function getQuery(name: string){
  const url = new URL(window.location.href);
  return url.searchParams.get(name) || '';
}

export default function CertificatePage(){
  const [exams] = useState<Exam[]>(() => loadExams());
  const [examId, setExamId] = useState<string>(() => getQuery('exam'));
  const [studentName, setStudentName] = useState<string>(() => getQuery('name'));
  const [score, setScore] = useState<number>(() => {
    const raw = getQuery('score');
    return raw === '' ? 100 : Number(raw);
  });
  const [certId, setCertId] = useState<string>(() => getQuery('id') || uid());
  const ref = useRef<HTMLDivElement>(null);

  const exam = exams.find(e => e.id === examId);
  const minScore = exam?.minScore ?? 60;
  const dateStr = new Date().toLocaleDateString();

  const handleDownloadPDF = async () => {
    if (!ref.current) return;
    const canvas = await html2canvas(ref.current, { scale: 2, useCORS: true });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('l', 'pt', [canvas.width, canvas.height]);
    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
    pdf.save(`certificado-${studentName || 'alumno'}.pdf`);
  };

  const shareUrl = () => {
    const url = new URL(window.location.href);
    url.searchParams.set('exam', examId);
    url.searchParams.set('name', studentName);
    url.searchParams.set('score', String(score));
    url.searchParams.set('id', certId);
    return url.toString();
  };

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Generar certificados</p>
            <h2 className="title mt-2">Crea certificados profesionales con un preview visual</h2>
            <p className="helper max-w-2xl">Personaliza el nombre, el puntaje y el examen para exportar un certificado listo para entregar o compartir.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="badge">{exams.length} exámenes disponibles</span>
            <span className="badge">{score}% puntaje actual</span>
            <span className="badge">{exam ? 'Examen seleccionado' : 'Sin selección'}</span>
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl border border-cyan-400/20 bg-slate-950/70 p-4">
            <p className="text-sm text-slate-300">Examen</p>
            <p className="mt-2 text-lg font-bold text-white">{exam?.title || 'Sin selección'}</p>
          </div>
          <div className="rounded-2xl border border-cyan-400/20 bg-slate-950/70 p-4">
            <p className="text-sm text-slate-300">Puntaje</p>
            <p className="mt-2 text-2xl font-bold text-white">{score}%</p>
          </div>
          <div className="rounded-2xl border border-cyan-400/20 bg-slate-950/70 p-4">
            <p className="text-sm text-slate-300">Mínimo</p>
            <p className="mt-2 text-2xl font-bold text-white">{minScore}%</p>
          </div>
          <div className="rounded-2xl border border-cyan-400/20 bg-slate-950/70 p-4">
            <p className="text-sm text-slate-300">Fecha</p>
            <p className="mt-2 text-lg font-bold text-white">{dateStr}</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="card">
          <h3 className="text-lg font-semibold text-white">Datos del certificado</h3>
          <p className="helper mt-1">Configura el contenido del certificado y genera la versión final o su URL compartible.</p>
          <div className="mt-4 space-y-4">
            <div>
              <label className="block text-sm text-slate-300">Examen</label>
              <select value={examId} onChange={e=>setExamId(e.target.value)}><option value="">— Selecciona —</option>{exams.map(e => (<option key={e.id} value={e.id}>{e.title} • {e.area}</option>))}</select>
            </div>
            <div>
              <label className="block text-sm text-slate-300">Nombre</label>
              <input value={studentName} onChange={e=>setStudentName(e.target.value)} placeholder="Nombre del alumno"/>
            </div>
            <div>
              <label className="block text-sm text-slate-300">Puntaje (%)</label>
              <input type="number" min={0} max={100} value={score} onChange={e=>setScore(Number(e.target.value))}/>
            </div>
            <div>
              <label className="block text-sm text-slate-300">ID certificado</label>
              <input value={certId} onChange={e=>setCertId(e.target.value)} />
            </div>
            <div className="flex flex-wrap gap-2">
              <button disabled={!examId || !studentName} onClick={handleDownloadPDF} className={`${(!examId || !studentName) ? 'bg-slate-700 cursor-not-allowed' : 'bg-linear-to-r from-cyan-500 to-sky-600 text-slate-950'} px-4 py-2 rounded-xl font-bold`}>Descargar PDF</button>
              <a href={shareUrl()} className="px-4 py-2 rounded-xl border border-slate-600 text-slate-100 hover:bg-slate-800">Abrir URL pública</a>
            </div>
          </div>
        </div>

        <div className="card overflow-auto">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-white">Vista previa</h3>
              <p className="helper mt-1">La previsualización refleja el estado actual del certificado.</p>
            </div>
            <span className="badge">{studentName || 'Alumno sin nombre'}</span>
          </div>
          <div className="mt-4 flex justify-center">
            <CertificateCanvas ref={ref} studentName={studentName} examTitle={exam?.title || ''} score={score} minScore={minScore} certId={certId} dateStr={dateStr} />
          </div>
        </div>
      </div>
    </div>
  );
}
