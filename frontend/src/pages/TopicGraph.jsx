import { useState } from 'react'
import api from '../api/api'
import Sidebar from '../components/Sidebar'
import LoadingSpinner from '../components/LoadingSpinner'

export default function TopicGraph() {
  const [topics, setTopics] = useState('Graphs,BFS,DFS,Greedy')
  const [dependencies, setDependencies] = useState('Graphs,BFS;BFS,DFS;Greedy,Graphs')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    setLoading(true)
    try {
      const topicList = topics.split(',').map((topic) => topic.trim()).filter(Boolean)
      const dependencyList = dependencies
        .split(';')
        .map((item) => item.split(',').map((token) => token.trim()))
        .filter((item) => item.length === 2)
      const response = await api.post('/ai/recommend', {
        topics: topicList,
        dependencies: dependencyList,
      })
      setResult(response.data)
    } catch (error) {
      setResult({ error: error.response?.data?.detail || 'Unable to get recommendations' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 md:px-10">
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <main className="space-y-6">
          <div className="rounded-3xl bg-white p-8 shadow-card">
            <h1 className="text-3xl font-semibold">Topic Graph</h1>
            <p className="text-slate-500 mt-1">Build subject dependency graphs for smart study recommendations.</p>
            <div className="mt-8 space-y-6">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Topics (comma-separated)</span>
                <input
                  value={topics}
                  onChange={(e) => setTopics(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-slate-900"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Dependencies (source,target ; semicolon-separated)</span>
                <input
                  value={dependencies}
                  onChange={(e) => setDependencies(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-slate-900"
                />
              </label>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="rounded-2xl bg-slate-900 px-5 py-3 text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? 'Generating...' : 'Generate Recommendation'}
              </button>
            </div>
          </div>
          {result && (
            <div className="rounded-3xl bg-white p-8 shadow-card">
              {result.error ? (
                <p className="text-red-600">{result.error}</p>
              ) : (
                <>
                  <h2 className="text-2xl font-semibold">Recommendations</h2>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-3xl bg-slate-50 p-6">
                      <p className="text-sm uppercase tracking-[0.2em] text-slate-500">BFS Order</p>
                      <p className="mt-4 text-xl font-semibold">{result.bfs_order.join(' → ')}</p>
                    </div>
                    <div className="rounded-3xl bg-slate-50 p-6">
                      <p className="text-sm uppercase tracking-[0.2em] text-slate-500">DFS Order</p>
                      <p className="mt-4 text-xl font-semibold">{result.dfs_order.join(' → ')}</p>
                    </div>
                  </div>
                  <div className="mt-6 rounded-3xl bg-slate-100 p-6">
                    <p className="text-sm text-slate-600">{result.description}</p>
                    <p className="mt-3 text-sm text-slate-500">Complexity: {result.complexity.time}, space {result.complexity.space}</p>
                  </div>
                </>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
