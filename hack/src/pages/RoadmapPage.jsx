import { ArrowRight, CheckCircle2, BookOpen } from 'lucide-react';
import { roadmapModules } from '../data/mockData.js';

export default function RoadmapPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="rounded-[2.5rem] border border-slate-200 bg-white p-10 shadow-soft">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-indigo-600">Learning Roadmap</p>
              <h1 className="mt-4 text-4xl font-semibold text-slate-900">Progress through guided modules with confidence.</h1>
            </div>
            <BookOpen className="h-12 w-12 text-purple-600" />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {roadmapModules.map((module) => (
              <div key={module.title} className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-slate-900">{module.title}</h2>
                    <p className="text-sm text-slate-600">{module.checklist.length} tasks</p>
                  </div>
                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-semibold text-indigo-700">{module.progress}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                  <div className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-purple-600" style={{ width: `${module.progress}%` }} />
                </div>
                <div className="mt-5 space-y-3">
                  {module.checklist.map((item) => (
                    <div key={item} className="flex items-center gap-3 text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-indigo-600" /> {item}
                    </div>
                  ))}
                </div>
                <button className="mt-6 inline-flex items-center gap-2 rounded-3xl bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-100">
                  Start Course <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
