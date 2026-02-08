"use client"

import { useTheme } from "next-themes"
import { motion } from "framer-motion"

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="px-4 py-2 rounded-lg bg-black text-white dark:bg-white dark:text-black shadow"
    >
      {theme === "dark" ? "☀ Light" : "🌙 Dark"}
    </motion.button>
  )
}
