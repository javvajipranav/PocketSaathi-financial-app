import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, Download, Lock, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MODULES } from '../data/modules';
import { FEATURES } from '../data/features';
import { playSound } from '../utils/sound';

interface CertificateSpec {
  id: string;
  title: string;
  subtitle: string;
  unlocked: boolean;
  progressText: string;
  accent: string;
  verifyCode: string;
  ctaTo: string;
  ctaLabel: string;
}

function makeVerifyCode(seed: string, name: string): string {
  const clean = `${seed}-${name.toUpperCase().replace(/[^A-Z0-9]/g, '')}`;
  let hash = 5381;
  for (let i = 0; i < clean.length; i++) {
    hash = (hash * 33) ^ clean.charCodeAt(i);
  }
  const hex = (hash >>> 0).toString(16).toUpperCase().padStart(8, '0');
  return `PS-${seed.slice(0, 3).toUpperCase()}-${hex}`;
}

function downloadCertificatePng(spec: CertificateSpec, learnerName: string) {
  const canvas = document.createElement('canvas');
  canvas.width = 1600;
  canvas.height = 1100;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Warm parchment background
  const bg = ctx.createLinearGradient(0, 0, 1600, 1100);
  bg.addColorStop(0, '#f8fafc');
  bg.addColorStop(1, '#ecfdf5');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1600, 1100);

  // Outer decorative frame
  ctx.strokeStyle = spec.accent;
  ctx.lineWidth = 18;
  ctx.strokeRect(48, 48, 1504, 1004);

  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 3;
  ctx.strokeRect(82, 82, 1436, 936);

  // Corner ornaments
  const corners = [
    [82, 82],
    [1518, 82],
    [82, 1018],
    [1518, 1018],
  ];
  ctx.fillStyle = spec.accent;
  for (const [cx, cy] of corners) {
    ctx.beginPath();
    ctx.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx.fill();
  }

  // Brand heading
  ctx.textAlign = 'center';
  ctx.fillStyle = spec.accent;
  ctx.font = 'bold 34px system-ui, -apple-system, sans-serif';
  ctx.fillText('POCKETSAATHI 2.0', 800, 200);

  ctx.fillStyle = '#475569';
  ctx.font = '600 22px system-ui, -apple-system, sans-serif';
  ctx.fillText('INDIAN FINANCIAL LITERACY PLATFORM', 800, 240);

  // Divider line
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(520, 275);
  ctx.lineTo(1080, 275);
  ctx.stroke();

  // Main title
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 64px Georgia, serif';
  ctx.fillText('Certificate of Achievement', 800, 380);

  ctx.fillStyle = '#475569';
  ctx.font = '500 28px system-ui, -apple-system, sans-serif';
  ctx.fillText('This certifies that', 800, 455);

  // Learner Name
  ctx.fillStyle = '#064e3b';
  ctx.font = 'bold 74px Georgia, serif';
  ctx.fillText(learnerName.slice(0, 36), 800, 555);

  ctx.strokeStyle = spec.accent;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(420, 585);
  ctx.lineTo(1180, 585);
  ctx.stroke();

  // Achievement
  ctx.fillStyle = '#334155';
  ctx.font = '500 28px system-ui, -apple-system, sans-serif';
  ctx.fillText('has successfully completed', 800, 650);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 44px system-ui, -apple-system, sans-serif';
  ctx.fillText(spec.title, 800, 720);

  ctx.fillStyle = '#475569';
  ctx.font = '400 24px system-ui, -apple-system, sans-serif';
  ctx.fillText(spec.subtitle, 800, 768);

  // Official seal
  ctx.beginPath();
  ctx.arc(800, 880, 58, 0, Math.PI * 2);
  ctx.fillStyle = spec.accent;
  ctx.fill();
  ctx.strokeStyle = '#fef3c7';
  ctx.lineWidth = 5;
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px system-ui, -apple-system, sans-serif';
  ctx.fillText('VERIFIED', 800, 875);
  ctx.font = 'bold 16px system-ui, -apple-system, sans-serif';
  ctx.fillText('LEARNER', 800, 900);

  // Footer meta
  const dateStr = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  ctx.textAlign = 'left';
  ctx.fillStyle = '#334155';
  ctx.font = '600 20px system-ui, -apple-system, sans-serif';
  ctx.fillText(`Date: ${dateStr}`, 160, 930);
  ctx.fillText(`Verification ID: ${spec.verifyCode}`, 160, 962);

  ctx.textAlign = 'right';
  ctx.fillText('PocketSaathi Academy', 1440, 930);
  ctx.fillStyle = '#64748b';
  ctx.font = '400 18px system-ui, -apple-system, sans-serif';
  ctx.fillText('Self-paced Educational Credential', 1440, 962);

  const link = document.createElement('a');
  link.download = `PocketSaathi-${spec.id}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export function CertificatesPage() {
  const { state, displayName } = useApp();
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const certificates = useMemo<CertificateSpec[]>(() => {
    const completedSet = new Set(state.completedFeatures);

    const base: CertificateSpec[] = [
      {
        id: 'first-step',
        title: 'Financial Literacy Starter',
        subtitle: 'Completed your first practical PocketSaathi lesson',
        unlocked: state.completedFeatures.length >= 1,
        progressText: `${Math.min(1, state.completedFeatures.length)} / 1 lesson`,
        accent: '#059669',
        verifyCode: makeVerifyCode('STR', displayName),
        ctaTo: '/learn',
        ctaLabel: 'Start Lesson',
      },
      {
        id: 'pathfinder',
        title: 'Knowledge Pathfinder',
        subtitle: 'Completed a financial literacy assessment benchmark',
        unlocked: Boolean(state.assessmentResult || state.onboardingProfile?.completedAssessment),
        progressText: state.assessmentResult
          ? `Scored ${state.assessmentResult.overallScore}%`
          : 'Complete an assessment',
        accent: '#0284c7',
        verifyCode: makeVerifyCode('PTH', displayName),
        ctaTo: '/assessment',
        ctaLabel: 'Take Assessment',
      },
      {
        id: 'scam-defender',
        title: 'Scam Detective Mastery',
        subtitle: 'Solved all 6 digital fraud & UPI safety scenarios',
        unlocked: state.scamCompleted.length >= 6,
        progressText: `${state.scamCompleted.length} / 6 cases solved`,
        accent: '#d97706',
        verifyCode: makeVerifyCode('SCM', displayName),
        ctaTo: '/scam-detective',
        ctaLabel: 'Play Scam Detective',
      },
      {
        id: 'city-explorer',
        title: 'Financial City Explorer',
        subtitle: 'Visited and practiced in all 6 districts of Financial City',
        unlocked: state.cityVisited.length >= 6,
        progressText: `${state.cityVisited.length} / 6 districts visited`,
        accent: '#7c3aed',
        verifyCode: makeVerifyCode('CTY', displayName),
        ctaTo: '/city',
        ctaLabel: 'Visit Financial City',
      },
    ];

    const moduleCerts: CertificateSpec[] = MODULES.map((m) => {
      const modFeatures = FEATURES.filter((f) => f.moduleId === m.id);
      const done = modFeatures.filter((f) => completedSet.has(f.id)).length;
      const total = modFeatures.length;
      return {
        id: `mod-${m.id}`,
        title: `Module ${m.number}: ${m.shortTitle}`,
        subtitle: `Completed all ${total} lessons in ${m.title}`,
        unlocked: total > 0 && done >= total,
        progressText: `${done} / ${total} lessons`,
        accent: '#0f766e',
        verifyCode: makeVerifyCode(`M${m.number}`, displayName),
        ctaTo: `/modules/${m.id}`,
        ctaLabel: 'Open Module',
      };
    });

    return [...base, ...moduleCerts];
  }, [state, displayName]);

  const unlockedCount = certificates.filter((c) => c.unlocked).length;

  const handleDownload = (spec: CertificateSpec) => {
    playSound('success');
    downloadCertificatePng(spec, displayName);
    setDownloadedId(spec.id);
    setTimeout(() => setDownloadedId(null), 2500);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <section className="ps-hero-mesh text-white rounded-3xl p-6 sm:p-10 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-emerald-300 inline-flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5" />
            Certificate Generator · Crisp Downloadable PNG
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold">
            Your PocketSaathi Certificates
          </h1>
          <p className="text-sm text-slate-200 max-w-xl">
            Every certificate unlocks honestly once you complete its real milestone—ready to download as a high-resolution PNG with your name and verification ID.
          </p>
        </div>
        <div className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl px-5 py-4 text-center shrink-0">
          <p className="font-display text-3xl font-extrabold">{unlockedCount}</p>
          <p className="text-xs text-emerald-200">of {certificates.length} unlocked</p>
        </div>
      </section>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {certificates.map((cert) => (
          <article
            key={cert.id}
            className={`rounded-3xl border p-6 flex flex-col justify-between gap-5 transition-all ${
              cert.unlocked
                ? 'bg-white dark:bg-slate-900 border-emerald-300 dark:border-emerald-700 shadow-sm ps-card-lift'
                : 'bg-slate-50/80 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center ${
                    cert.unlocked
                      ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                  }`}
                >
                  {cert.unlocked ? <Award className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
                </div>
                <span
                  className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                    cert.unlocked
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                      : 'bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {cert.unlocked ? 'Unlocked' : 'Locked'}
                </span>
              </div>

              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  {cert.title}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                  {cert.subtitle}
                </p>
              </div>

              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                {cert.unlocked ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>ID: {cert.verifyCode}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>{cert.progressText}</span>
                  </>
                )}
              </div>
            </div>

            {cert.unlocked ? (
              <button
                type="button"
                onClick={() => handleDownload(cert)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                {downloadedId === cert.id ? 'Downloaded PNG!' : 'Download PNG'}
              </button>
            ) : (
              <Link
                to={cert.ctaTo}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-emerald-500 text-slate-700 dark:text-slate-200 text-sm font-semibold transition-colors"
              >
                {cert.ctaLabel} →
              </Link>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
