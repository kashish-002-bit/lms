import { useEffect, useState } from 'react'
import api from '../api/api'
import Sidebar from '../components/Sidebar'
import LoadingSpinner from '../components/LoadingSpinner'

export default function Materials() {
  const [materials, setMaterials] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchMaterials = async () => {
      try {
        const response = await api.get('/materials/list')
        setMaterials(response.data.materials)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }
    fetchMaterials()
  }, [])

  const handleSearch = async () => {
    setLoading(true)
    try {
      const response = await api.get('/materials/search', { params: { query: search } })
      setMaterials(response.data.materials)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <LoadingSpinner />

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 md:px-10">
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <main className="space-y-6">
          <div className="rounded-3xl bg-white p-8 shadow-card">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-3xl font-semibold">Study Materials</h1>
                <p className="text-slate-500 mt-1">Search notes, download resources, and explore subjects.</p>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search materials"
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-slate-900"
                />
                <button onClick={handleSearch} className="rounded-2xl bg-slate-900 px-4 py-3 text-white hover:bg-slate-800">
                  Search
                </button>
              </div>
            </div>
            <div className="mt-6 grid gap-4">
              {materials.map((material) => (
                <div key={material._id} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h2 className="text-xl font-semibold">{material.title}</h2>
                      <p className="text-sm text-slate-600">{material.subject}</p>
                    </div>
                    <a
                      href={material.url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-2xl bg-slate-900 px-4 py-3 text-white hover:bg-slate-800"
                    >
                      Download
                    </a>
                  </div>
                  <p className="mt-4 text-slate-700">{material.description || 'No description available.'}</p>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
