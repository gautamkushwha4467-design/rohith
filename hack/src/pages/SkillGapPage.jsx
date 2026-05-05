import { ArrowRight, ShieldCheck } from 'lucide-react';

export default function SkillGapPage() {
  const haveSkills = ['Communication', 'Problem Solving', 'Teamwork'];
  const needSkills = ['AI Fundamentals', 'Product Strategy', 'UX Research'];

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="rounded-[2.5rem] border border-slate-200 bg-white p-10 shadow-soft">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-indigo-600">Skill gap analysis</p>
              <h1 className="mt-4 text-4xl font-semibold text-slate-900">Skills you have vs skills you need</h1>
            </div>
            <ShieldCheck className="h-12 w-12 text-indigo-600" />
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[2rem] border border-slate-200 bg-indigo-50 p-8">
              <h2 className="text-xl font-semibold text-slate-900">Skills you have</h2>
              <div className="mt-6 space-y-3">
                {haveSkills.map((skill) => (
                  <div key={skill} className="rounded-3xl bg-white px-5 py-4 shadow-sm">
                    {skill}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[2rem] border border-slate-200 bg-white p-8">
              <h2 className="text-xl font-semibold text-slate-900">Skills you need</h2>
              <div className="mt-6 space-y-3">
                {needSkills.map((skill) => (
                  <div key={skill} className="rounded-3xl bg-slate-50 px-5 py-4 text-slate-700">
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <button className="mt-10 inline-flex items-center gap-2 rounded-3xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:scale-[1.01]">
            Start Learning <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
