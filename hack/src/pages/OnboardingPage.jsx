import OnboardingStepper from '../components/OnboardingStepper.jsx';

export default function OnboardingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-slate-50 to-purple-50 px-6 py-16">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="rounded-[3rem] bg-white/80 p-10 shadow-soft ring-1 ring-slate-200">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.35em] text-indigo-600">Onboarding</p>
            <h1 className="mt-4 text-4xl font-semibold text-slate-900">Tell us about yourself and let AI build the best career path.</h1>
            <p className="mt-4 text-slate-600">Complete the quick form to receive tailored suggestions, skill gap analysis, and a custom learning roadmap.</p>
          </div>
        </div>
        <OnboardingStepper />
      </div>
    </div>
  );
}
