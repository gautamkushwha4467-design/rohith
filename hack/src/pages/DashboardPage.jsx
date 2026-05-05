import { useContext, useEffect, useState } from 'react';
import { ArrowRight, TrendingUp, CloudLightning, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import { skillAnalysis, trendingCareers } from '../data/mockData.js';
import { AuthContext } from '../context/AuthContext.jsx';
import { fetchJson } from '../lib/api.js';

export default function DashboardPage() {
  const { user } = useContext(AuthContext);
  const [careerSuggestions, setCareerSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadCareers() {
      try {
        const response = await fetchJson('/api/careers');
        setCareerSuggestions(response.careers);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadCareers();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-8 xl:grid-cols-[280px_1fr]">
        <Sidebar />
        <div className="space-y-8">
          <div className="rounded-[2.5rem] bg-gradient-to-r from-indigo-600 to-purple-600 p-10 text-white shadow-soft">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-indigo-200">Welcome back</p>
                <h1 className="mt-4 text-4xl font-semibold">Hi {user?.name || 'Rohith'} 👋</h1>
                <p className="mt-3 max-w-2xl text-slate-100/90">Here are your top career matches, current skills snapshot, and curated roadmap recommendations.</p>
              </div>
              <div className="rounded-3xl bg-white/10 px-5 py-4 ring-1 ring-white/20">
                <p className="text-sm text-slate-200">Overall fit</p>
                <p className="mt-2 text-3xl font-semibold">92%</p>
              </div>
            </div>
          </div>

          <section className="grid gap-8 xl:grid-cols-[1.5fr_1fr]">
            <div className="space-y-6">
              <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
                <div className="mb-6 flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-slate-900">Career Suggestions</h2>
                  <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm text-indigo-700">AI powered</span>
                </div>
                {loading ? (
                  <p className="text-slate-600">Loading career matches...</p>
                ) : error ? (
                  <p className="text-rose-600">{error}</p>
                ) : (
                  <div className="space-y-4">
                    {careerSuggestions.map((career) => (
                      <div key={career.id} className="rounded-3xl border border-slate-200 p-5 transition hover:border-indigo-300">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <h3 className="text-xl font-semibold text-slate-900">{career.title}</h3>
                            <p className="mt-2 text-sm text-slate-600">{career.description}</p>
                          </div>
                          <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-indigo-700">
                            {career.match}% match
                          </div>
                        </div>
                        <Link to={`/career/${career.id}`} className="mt-5 inline-flex items-center gap-2 text-indigo-600 transition hover:text-indigo-800">
                          View Roadmap <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
                <h2 className="text-xl font-semibold text-slate-900">Trending Careers</h2>
                <div className="mt-5 flex space-x-4 overflow-x-auto pb-4">
                  {trendingCareers.map((item) => (
                    <div key={item.title} className="min-w-[210px] rounded-3xl bg-indigo-50 p-5 text-slate-900 shadow-sm">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="text-lg font-semibold">{item.title}</span>
                        <TrendingUp className="h-5 w-5 text-indigo-600" />
                      </div>
                      <p className="text-sm text-slate-600">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-slate-900">Skill Analysis</h2>
                  <CloudLightning className="h-6 w-6 text-indigo-600" />
                </div>
                <div className="mt-6 space-y-5">
                  {skillAnalysis.map((skill) => (
                    <ProgressBar key={skill.name} label={skill.name} value={skill.value} />
                  ))}
                </div>
              </div>
              <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-slate-900">Quick actions</h2>
                    <p className="text-sm text-slate-500">Jump to your learning roadmap or chatbot.</p>
                  </div>
                  <Sparkles className="h-6 w-6 text-purple-600" />
                </div>
                <div className="mt-6 grid gap-3">
                  <Link to="/roadmap" className="rounded-2xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white text-center transition hover:bg-indigo-700">Open Roadmap</Link>
                  <Link to="/chatbot" className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 text-center transition hover:bg-slate-100">Ask AI for advice</Link>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
