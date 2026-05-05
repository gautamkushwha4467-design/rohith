import { useContext } from 'react';
import { Edit3, Users } from 'lucide-react';
import { AuthContext } from '../context/AuthContext.jsx';

export default function ProfilePage() {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10 lg:px-10">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-[3rem] border border-slate-200 bg-white p-10 shadow-soft">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-5">
              <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-indigo-100 text-indigo-700">{user?.name?.charAt(0) || 'R'}</div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-indigo-600">Your profile</p>
                <h1 className="mt-3 text-4xl font-semibold text-slate-900">{user?.name || 'Rohith Sharma'}</h1>
                <p className="text-sm text-slate-500">{user?.email || 'hello@careerai.com'}</p>
              </div>
            </div>
            <button className="inline-flex items-center gap-3 rounded-3xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700">
              <Edit3 className="h-4 w-4" /> Edit Profile
            </button>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
            <div className="rounded-[2rem] border border-slate-200 bg-indigo-50 p-8">
              <p className="text-sm text-slate-600">About me</p>
              <p className="mt-4 text-slate-900">Aspiring product leader with a passion for AI, user experience, and data-driven decision making. Eager to build meaningful solutions that empower teams.</p>
            </div>
            <div className="rounded-[2rem] border border-slate-200 bg-white p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-indigo-600">Top skills</p>
                  <h2 className="mt-3 text-2xl font-semibold text-slate-900">Skill profile</h2>
                </div>
                <Users className="h-7 w-7 text-purple-600" />
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {(user?.skills?.length ? user.skills : ['Python', 'Communication', 'Problem Solving']).map((skill) => (
                  <div key={skill} className="rounded-3xl bg-slate-50 px-4 py-4 text-center text-sm font-semibold text-slate-900 shadow-sm">
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
