import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Sidebar() {
  const { user, logout } = useAuth()
  const links = [
    { label: 'Dashboard', path: user.role === 'faculty' ? '/faculty/dashboard' : '/student/dashboard' },
    { label: 'Assignments', path: '/assignments' },
    { label: 'Quizzes', path: '/quizzes' },
    { label: 'Materials', path: '/materials' },
    { label: 'AI Chat', path: '/ai-chat' },
    { label: 'Topic Graph', path: '/topic-graph' },
    { label: 'Notifications', path: '/notifications' },
    { label: 'Analytics', path: '/analytics' },
  ]

  return (
    <aside className="w-full md:w-72 p-5 bg-white rounded-3xl shadow-card">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold">University LMS</h2>
        <p className="text-sm text-slate-500">Role: {user.role}</p>
      </div>
      <nav className="space-y-2">
        {links.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `block rounded-2xl px-4 py-3 text-sm font-medium ${isActive ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      <button
        onClick={logout}
        className="mt-8 w-full rounded-2xl bg-slate-900 px-4 py-3 text-white hover:bg-slate-800"
      >
        Logout
      </button>
    </aside>
  )
}
