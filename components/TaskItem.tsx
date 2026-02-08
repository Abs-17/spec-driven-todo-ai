"use client"

import { motion } from "framer-motion"
import { Trash2 } from "lucide-react"
import { Task } from "@/types/task"

export default function TaskItem({
  task,
  onDelete,
}: {
  task: Task
  onDelete: (id: number) => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className="flex items-center justify-between 
                 bg-white/10 backdrop-blur 
                 border border-white/20 
                 rounded-xl px-4 py-3"
    >
      <div>
        <p className="font-medium">{task.title}</p>
        <p className="text-sm text-white/60">{task.description}</p>
      </div>

      <button
        onClick={() => onDelete(task.id)}
        className="text-red-400 hover:text-red-500 transition"
      >
        <Trash2 size={18} />
      </button>
    </motion.div>
  )
}
