import { useEffect, useState } from 'react'
import api from '../api/api'
import Sidebar from '../components/Sidebar'
import LoadingSpinner from '../components/LoadingSpinner'

export default function Assignments() {
  const [assignments, setAssignments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        const response = await api.get('/assignments/list')
        setAssignments(response.data.assignments)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }
    fetchAssignments()
  }, [])

  if (loading) return <LoadingSpinner />

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 md:px-10">
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <main className="space-y-6">
          <div className="rounded-3xl bg-white p-8 shadow-card">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-semibold">Assignments</h1>
                <p className="text-slate-500 mt-1">Review all open, submitted, and overdue tasks.</p>
              </div>
            </div>
            <div className="mt-6 grid gap-4">
              {assignments.map((assignment) => (
                <div key={assignment._id} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h2 className="text-xl font-semibold">{assignment.title}</h2>
                      <p className="text-sm text-slate-600">{assignment.subject}</p>
                    </div>
                    <span className="rounded-full bg-slate-900 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white">
                      {assignment.status}
                    </span>
                  </div>
                  <p className="mt-4 text-slate-700">{assignment.description}</p>
                  <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-600">
                    <span>Deadline: {assignment.deadline}</span>
                    <span>Total Marks: {assignment.total_marks}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
