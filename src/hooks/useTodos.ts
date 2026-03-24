import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'
import type { Todo, Priority } from '../types/todo'

export function useTodos() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('fandom-todos', [])

  const addTodo = useCallback((title: string, priority: Priority = 'medium', dueDate: string | null = null) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title: title.trim(),
      completed: false,
      dueDate,
      priority,
      createdAt: new Date().toISOString(),
    }
    setTodos(prev => [newTodo, ...prev])
  }, [setTodos])

  const toggleTodo = useCallback((id: string) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }, [setTodos])

  const deleteTodo = useCallback((id: string) => {
    setTodos(prev => prev.filter(t => t.id !== id))
  }, [setTodos])

  const updateTodo = useCallback((id: string, updates: Partial<Pick<Todo, 'title' | 'dueDate' | 'priority'>>) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t))
  }, [setTodos])

  return { todos, addTodo, toggleTodo, deleteTodo, updateTodo }
}
