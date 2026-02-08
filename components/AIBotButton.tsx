"use client"

import { useState } from "react"
import { chatWithAI } from "@/lib/api"

export default function AIBotButton({ onCreated }: { onCreated: () => void }) {
  const [open, setOpen] = useState(false)
  const [prompt, setPrompt] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleCreate() {
    if (!prompt.trim()) return

    setLoading(true)
    try {
      await chatWithAI(prompt)
      setPrompt("")
      setOpen(false)
      onCreated()
    } catch (e) {
      alert("AI failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 rounded-full bg-purple-600 px-5 py-3 text-white shadow-lg hover:bg-purple-700"
      >
        🤖 AI Task
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-slate-900 p-6 rounded-xl w-96 space-y-4">
            <h2 className="text-xl font-semibold">Ask AI</h2>

            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full rounded bg-slate-800 p-2 text-white"
              rows={4}
              placeholder="Describe your task..."
            />

            <div className="flex justify-end gap-2">
              <button onClick={() => setOpen(false)}>Cancel</button>
              <button
                onClick={handleCreate}
                disabled={loading}
                className="bg-purple-600 px-4 py-2 rounded"
              >
                {loading ? "Thinking..." : "Create"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
