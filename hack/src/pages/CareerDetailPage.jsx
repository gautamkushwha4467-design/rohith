import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, TrendingUp, MapPin } from 'lucide-react';
import TimelineItem from '../components/TimelineItem.jsx';
import { fetchJson } from '../lib/api.js';

const roadmap = [
  { title: 'Explore roles', description: 'Match your interests with top career paths.', completed: true },
  { title: 'Skill review', description: 'Assess strengths and plan improvement.', completed: true },
  { title: 'Build portfolio', description: 'Create real-world projects for interviews.', completed: false },
  { title: 'Interview prep', description: 'Practice with AI-backed mock questions.', completed: false }
];

export default function CareerDetailPage() {
  const { id } = useParams();
  const [career, setCareer] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCareer() {
      try {
        const response = await fetchJson(`/api/careers/${id}`);
        setCareer(response.career);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadCareer();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-10 lg:px-10">
        <div className="mx-auto max-w-6xl py-20 text-center text-slate-600">Loading career details...</div>
      </div>
    );
  }

  if (error || !career) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-10 lg:px-10">
        <div className="mx-auto max-w-6xl py-20 text-center text-rose-600">{error || 'Career not found.'}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <Link to="/dashboard" className="inline-flex items-center gap-2 text-indigo-600 transition hover:text-indigo-800">
          <ArrowLeft className="h-4 w-4" /> Back to dashboard
        </Link>
        <div className="rounded-[2.5rem] border border-slate-200 bg-white p-10 shadow-soft">
          <div className="grid gap-8 lg:grid-cols-[1.7fr_1fr]">
            <div>
              <div className="flex items-center gap-4">
                <span className="inline-flex rounded-3xl bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">Career match {career.match}%</span>
              </div>
              <h1 className="mt-6 text-4xl font-semibold text-slate-900">{career.title}</h1>
              <p className="mt-4 max-w-2xl text-slate-600">{career.description} Our AI analysis shows this role aligns strongly with your interests, personality, and growth goals.</p>
            </div>
            <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6">
              <div className="space-y-5">
                <div className="flex items-center justify-between text-slate-700">
                  <span>Salary range</span>
                  <strong>{career.salaryRange}</strong>
                </div>
                <div className="h-3 rounded-full bg-slate-200">
                  <div className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-purple-600" style={{ width: '72%' }} />
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <TrendingUp className="h-5 w-5 text-indigo-600" /> {career.demandLevel} demand
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <MapPin className="h-5 w-5 text-purple-600" /> Global remote opportunities
                </div>
              </div>
            </div>
          </div>

          <section className="mt-12 grid gap-8 lg:grid-cols-[1fr_0.8fr]">
            <div className="space-y-6 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft">
              <h2 className="text-2xl font-semibold text-slate-900">Overview</h2>
              <p className="text-slate-600">This career path blends strategy, user-centered planning, and leadership to bring products to life. You can expect strong demand across multiple industries.</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-indigo-50 p-5">
                  <p className="text-sm text-slate-600">Focus areas</p>
                  <p className="mt-2 font-semibold text-slate-900">{career.focusAreas}</p>
                </div>
                <div className="rounded-3xl bg-purple-50 p-5">
                  <p className="text-sm text-slate-600">Ideal for</p>
                  <p className="mt-2 font-semibold text-slate-900">{career.idealFor}</p>
                </div>
              </div>
            </div>
            <div className="space-y-6 rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-soft">
              <h2 className="text-2xl font-semibold text-slate-900">Roadmap</h2>
              <div className="space-y-6">
                {roadmap.map((item) => (
                  <TimelineItem key={item.title} title={item.title} description={item.description} completed={item.completed} />
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
