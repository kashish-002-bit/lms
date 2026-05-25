import { useState } from 'react'
import api from '../api/api'
import Sidebar from '../components/Sidebar'

export default function AIChat() {
  const [prompt, setPrompt] = useState('')
  const [conversation, setConversation] = useState([])
  const [loading, setLoading] = useState(false)

  const handleSend = async () => {
    if (!prompt.trim()) return
    const newMessage = { role: 'user', text: prompt }
    setConversation((prev) => [...prev, newMessage])
    setPrompt('')
    setLoading(true)
    try {
      const response = await api.post('/ai/chat', { prompt })
      setConversation((prev) => [...prev, { role: 'assistant', text: response.data.response }])
    } catch (error) {
      setConversation((prev) => [...prev, { role: 'assistant', text: 'Unable to reach AI service.' }])
      console.error(error)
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
            <h1 className="text-3xl font-semibold">AI Assistant</h1>
            <p className="text-slate-500 mt-1">Ask about deadlines, weak topics, or study recommendations.</p>
            <div className="mt-6 space-y-4">
              {conversation.map((message, index) => (
                <div key={index} className={`rounded-3xl p-4 ${message.role === 'assistant' ? 'bg-slate-50' : 'bg-slate-900 text-white'}`}>
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{message.role}</p>
                  <p className="mt-2">{message.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ask the AI assistant..."
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-slate-900"
              />
              <button onClick={handleSend} disabled={loading} className="rounded-2xl bg-slate-900 px-5 py-3 text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70">
                {loading ? 'Thinking...' : 'Send'}
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
