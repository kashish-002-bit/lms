import { useEffect, useState } from 'react'
import api from '../api/api'
import Sidebar from '../components/Sidebar'
import LoadingSpinner from '../components/LoadingSpinner'

export default function FacultyDashboard() {
  const [state, setState] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get('/dashboard/faculty')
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
                <h1 className="text-3xl font-semibold">Faculty Dashboard</h1>
                <p className="text-slate-500 mt-1">Manage quizzes, assignments, and student analytics.</p>
              </div>
              <div className="rounded-2xl bg-slate-100 px-4 py-3 text-sm text-slate-700">
                Active assignments: {state.total_assignments}
              </div>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-3xl bg-slate-50 p-6 shadow-card">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Quizzes</p>
                <p className="mt-4 text-3xl font-semibold">{state.total_quizzes}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-6 shadow-card">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Ranked students</p>
                <p className="mt-4 text-3xl font-semibold">{state.ranked_students.length}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-6 shadow-card">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Urgent alerts</p>
                <p className="mt-4 text-3xl font-semibold">{state.recent_notifications.length}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-6 shadow-card">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Algorithm note</p>
                <p className="mt-4 text-base">Using sorting and priority queues for student ranking.</p>
              </div>
            </div>
          </div>
          <section className="rounded-3xl bg-white p-8 shadow-card">
            <h2 className="text-xl font-semibold">Top Scores</h2>
            <div className="mt-6 space-y-3">
              {state.ranked_students.map((item) => (
                <div key={item.student} className="flex items-center justify-between rounded-3xl border border-slate-200 px-4 py-3">
                  <span>{item.student}</span>
                  <span className="font-semibold">{item.score}%</span>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
