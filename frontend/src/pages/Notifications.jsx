import { useEffect, useState } from 'react'
import api from '../api/api'
import Sidebar from '../components/Sidebar'
import LoadingSpinner from '../components/LoadingSpinner'

export default function Notifications() {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const response = await api.get('/notifications/list')
        setNotifications(response.data.notifications)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }
    fetchNotifications()
  }, [])

  if (loading) return <LoadingSpinner />

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 md:px-10">
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <main className="space-y-6">
          <div className="rounded-3xl bg-white p-8 shadow-card">
            <h1 className="text-3xl font-semibold">Notifications</h1>
            <p className="text-slate-500 mt-1">Urgent alerts, deadline reminders, and priority updates.</p>
            <div className="mt-6 space-y-4">
              {notifications.map((notification) => (
                <div key={notification._id} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold">{notification.title}</p>
                      <p className="text-xs text-slate-500">{notification.category}</p>
                    </div>
                    <span className="text-sm font-semibold text-slate-700">Priority {notification.priority}</span>
                  </div>
                  <p className="mt-4 text-slate-700">{notification.message}</p>
                  <p className="mt-3 text-xs uppercase text-slate-500">{new Date(notification.timestamp).toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
