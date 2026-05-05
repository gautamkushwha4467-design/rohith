import { ArrowRight, Cpu, Map, BarChart3, Users, Lightbulb } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { features } from '../data/mockData.js';

const iconMap = {
  Cpu,
  Map,
  BarChart3
};

export default function LandingPage() {
  return (
    <div>
      <Navbar />
      <main className="relative overflow-hidden bg-hero-gradient px-6 pt-8 pb-20 sm:px-12 lg:px-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-16 lg:flex-row lg:items-center lg:justify-between">
          <section className="max-w-2xl space-y-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
              <Lightbulb className="h-4 w-4" /> AI career planning built for you
            </span>
            <div className="space-y-5">
              <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">Find Your Perfect Career Path with AI</h1>
              <p className="max-w-xl text-lg leading-8 text-slate-600">Use intelligent recommendations, skill analysis, and guided roadmaps to discover roles that fit your strengths and future growth.</p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link to="/onboarding" className="inline-flex items-center justify-center rounded-3xl bg-indigo-600 px-6 py-3 text-white shadow-lg shadow-indigo-500/20 transition hover:scale-[1.01]">
                Get Started <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link to="/dashboard" className="inline-flex items-center justify-center rounded-3xl border border-slate-200 bg-white px-6 py-3 text-slate-900 transition hover:bg-slate-100">
                Explore Careers
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[2rem] border border-white/80 bg-white/90 p-6 shadow-soft">
                <p className="text-sm uppercase tracking-[0.3em] text-indigo-600">Matches</p>
                <h3 className="mt-3 text-3xl font-semibold text-slate-900">94%</h3>
                <p className="mt-2 text-sm text-slate-600">AI-powered fit for your profile.</p>
              </div>
              <div className="rounded-[2rem] border border-white/80 bg-white/90 p-6 shadow-soft">
                <p className="text-sm uppercase tracking-[0.3em] text-indigo-600">Roadmaps</p>
                <h3 className="mt-3 text-3xl font-semibold text-slate-900">12+ paths</h3>
                <p className="mt-2 text-sm text-slate-600">Skill-first learning journeys.</p>
              </div>
            </div>
          </section>

          <section className="relative flex w-full max-w-xl justify-center lg:max-w-2xl">
            <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-indigo-500/10 via-transparent to-purple-500/5 blur-3xl" />
            <div className="relative z-10 overflow-hidden rounded-[3rem] border border-white/70 bg-white/90 p-8 shadow-soft sm:p-10">
              <div className="flex items-center justify-between rounded-[2rem] bg-indigo-50 p-6">
                <div>
                  <p className="text-sm text-slate-600">Student + AI</p>
                  <p className="mt-2 text-xl font-semibold text-slate-900">Career guidance in one place</p>
                </div>
                <div className="grid gap-3">
                  <div className="h-14 w-14 rounded-3xl bg-indigo-600/10" />
                  <div className="h-10 w-10 rounded-3xl bg-purple-500/10" />
                </div>
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-50 p-5 text-center">
                  <Users className="mx-auto h-10 w-10 text-indigo-600" />
                  <p className="mt-4 font-semibold text-slate-900">Career matching</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5 text-center">
                  <Cpu className="mx-auto h-10 w-10 text-purple-600" />
                  <p className="mt-4 font-semibold text-slate-900">AI insights</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5 text-center">
                  <Map className="mx-auto h-10 w-10 text-indigo-600" />
                  <p className="mt-4 font-semibold text-slate-900">Roadmap planning</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5 text-center">
                  <Lightbulb className="mx-auto h-10 w-10 text-purple-600" />
                  <p className="mt-4 font-semibold text-slate-900">Skill growth</p>
                </div>
              </div>
            </div>
          </section>
        </div>

        <section id="features" className="mt-24 mx-auto max-w-7xl">
          <SectionHeader title="Core features" description="Designed to help you discover, prepare, and land your next career opportunity." />
          <div className="grid gap-6 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = iconMap[feature.icon];
              return (
                <article key={feature.title} className="rounded-[2rem] border border-white/80 bg-white/95 p-8 shadow-soft transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-indigo-50 text-indigo-600">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900">{feature.title}</h3>
                  <p className="mt-3 text-slate-600">{feature.description}</p>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
