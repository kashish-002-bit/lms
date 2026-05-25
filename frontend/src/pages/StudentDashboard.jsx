import { useEffect, useState } from 'react'
import api from '../api/api'
import Sidebar from '../components/Sidebar'
import LoadingSpinner from '../components/LoadingSpinner'

export default function StudentDashboard() {
  const [state, setState] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get('/dashboard/student')
        setState(response.data)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) return <LoadingSpinner />

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 md:px-10">
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <main className="space-y-6">
          <div className="rounded-3xl bg-white p-8 shadow-card">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="text-3xl font-semibold">Student Dashboard</h1>
                <p className="text-slate-500 mt-1">Track assignments, quizzes, and performance.</p>
              </div>
              <div className="rounded-2xl bg-slate-100 px-4 py-3 text-sm text-slate-700">
                Upcoming quizzes: {state.quiz_count}
              </div>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-3xl bg-slate-50 p-6 shadow-card">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Pending</p>
                <p className="mt-4 text-3xl font-semibold">{state.pending_deadlines}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-6 shadow-card">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Notifications</p>
                <p className="mt-4 text-3xl font-semibold">{state.notifications.length}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-6 shadow-card">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Subjects</p>
                <p className="mt-4 text-3xl font-semibold">{Object.keys(state.performance.subject_wise).length}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-6 shadow-card">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Weak topics</p>
                <p className="mt-4 text-3xl font-semibold">{state.performance.weak_subjects.length}</p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
            <section className="rounded-3xl bg-white p-8 shadow-card">
              <h2 className="text-xl font-semibold">Upcoming Assignments</h2>
              <div className="mt-6 space-y-4">
                {state.upcoming_assignments.map((assignment) => (
                  <div key={assignment._id} className="rounded-3xl border border-slate-200 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h3 className="font-semibold">{assignment.title}</h3>
                        <p className="text-sm text-slate-500">{assignment.subject}</p>
                      </div>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-600">
                        {assignment.status}
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-slate-600">Deadline: {assignment.deadline}</p>
                  </div>
                ))}
              </div>
            </section>
            <section className="rounded-3xl bg-white p-8 shadow-card">
              <h2 className="text-xl font-semibold">Performance Summary</h2>
              <div className="mt-6 space-y-4">
                {Object.entries(state.performance.subject_wise).map(([subject, score]) => (
                  <div key={subject} className="rounded-3xl bg-slate-50 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-sm font-medium">{subject}</span>
                      <span className="text-lg font-semibold">{score}%</span>
                    </div>
                    <div className="mt-3 h-2 rounded-full bg-slate-200">
                      <div className="h-full rounded-full bg-slate-900" style={{ width: `${score}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}
