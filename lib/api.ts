import { Task } from "@/types/task"

const BASE_URL = "http://backend:8000"


export async function getTasks(): Promise<Task[]> {
  const res = await fetch(`${BASE_URL}/tasks`)
  return res.json()
}

export async function createTask(task: {
  title: string
  description?: string
}) {
  const res = await fetch(`${BASE_URL}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  })
  return res.json()
}

export async function deleteTask(id: number) {
  await fetch(`${BASE_URL}/tasks/${id}`, { method: "DELETE" })
}

export async function chatWithAI(message: string) {
  const res = await fetch(`${BASE_URL}/ai/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  })

  if (!res.ok) {
    throw new Error("AI request failed")
  }

  return res.json()
}

