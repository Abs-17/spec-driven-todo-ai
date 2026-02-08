"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { getTasks, createTask, deleteTask } from "@/lib/api"
import { Task } from "@/types/task"
import TaskItem from "@/components/TaskItem"
import TaskForm from "@/components/TaskForm"
import AIBotButton from "@/components/AIBotButton"


export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([])

  async function load() {
    setTasks(await getTasks())
  }

  useEffect(() => {
    load()
  }, [])

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-2xl rounded-2xl 
                   bg-white/10 backdrop-blur-xl 
                   border border-white/20 
                   shadow-2xl p-8 space-y-6"
      >
        <h1 className="text-4xl font-bold text-center tracking-tight">
          🧠 <span className="text-cyan-400">Spec-Driven</span> Todo AI
        </h1>

        <TaskForm
          onAdd={async (title, desc) => {
            await createTask({ title, description: desc })
            load()
          }}
        />

        <div className="space-y-3">
          {tasks.map((t) => (
            <TaskItem
              key={t.id}
              task={t}
              onDelete={async (id) => {
                await deleteTask(id)
                load()
              }}
            />
          ))}
        </div>
      </motion.div>
      <AIBotButton onCreated={load} />

    </main>
  )
}
