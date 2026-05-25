import Sidebar from '../components/Sidebar'

const sampleMetrics = [
  { title: 'Completion Rate', value: '82%', detail: 'Assignments finished on time' },
  { title: 'Average Score', value: '75%', detail: 'Quiz performance this month' },
  { title: 'Strong Subjects', value: 'DBMS, AI', detail: 'Highest average scores' },
  { title: 'Weak Subjects', value: 'OS, Theory', detail: 'Needs focus' },
]

export default function Analytics() {
  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 md:px-10">
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <main className="space-y-6">
          <div className="rounded-3xl bg-white p-8 shadow-card">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="text-3xl font-semibold">Analytics</h1>
                <p className="text-slate-500 mt-1">Visualize performance and weak-topic trends.</p>
              </div>
              <div className="rounded-2xl bg-slate-100 px-4 py-3 text-sm text-slate-700">
                Smart analytics powered by DAA principles
              </div>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {sampleMetrics.map((item) => (
                <div key={item.title} className="rounded-3xl bg-slate-50 p-6 shadow-card">
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{item.title}</p>
                  <p className="mt-4 text-4xl font-semibold">{item.value}</p>
                  <p className="mt-3 text-slate-600">{item.detail}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-3xl bg-slate-50 p-8 shadow-card">
              <h2 className="text-xl font-semibold">Weak vs Strong Subjects</h2>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="w-full rounded-3xl bg-white p-4 shadow-card">
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Strong Subjects</p>
                  <p className="mt-2 text-2xl font-semibold">DBMS, AI</p>
                </div>
                <div className="w-full rounded-3xl bg-white p-4 shadow-card">
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Weak Subjects</p>
                  <p className="mt-2 text-2xl font-semibold">OS, Theory</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
