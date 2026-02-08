"use client"

import { useState } from "react"
import { motion } from "framer-motion"

export default function TaskForm({
  onAdd,
}: {
  onAdd: (title: string, desc: string) => void
}) {
  const [title, setTitle] = useState("")
  const [desc, setDesc] = useState("")

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-3"
    >
      <input
        className="w-full rounded-lg bg-black/30 
                   border border-white/20 
                   px-4 py-2 outline-none 
                   focus:border-cyan-400"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        className="w-full rounded-lg bg-black/30 
                   border border-white/20 
                   px-4 py-2 outline-none 
                   focus:border-cyan-400"
        placeholder="Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />

      <button
        onClick={() => {
          if (!title) return
          onAdd(title, desc)
          setTitle("")
          setDesc("")
        }}
        className="w-full rounded-lg py-2 
                   bg-cyan-500 hover:bg-cyan-400 
                   text-black font-semibold transition"
      >
        Add Task
      </button>
    </motion.div>
  )
}
