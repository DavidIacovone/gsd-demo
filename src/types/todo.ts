export type Priority = 'high' | 'medium' | 'low'

export interface Todo {
  id: string
  title: string
  completed: boolean
  dueDate: string | null    // ISO date string "YYYY-MM-DD" or null
  priority: Priority
  createdAt: string          // ISO timestamp
}
