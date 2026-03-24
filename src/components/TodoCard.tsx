import { useState, useEffect } from 'react'
import type { Todo } from '../types/todo'
import { isOverdue, formatDate } from '../utils/dates'

interface TodoCardProps {
  todo: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

const PRIORITY_COLORS: Record<string, string> = {
  high: 'bg-priority-high/20 text-priority-high',
  medium: 'bg-priority-medium/20 text-priority-medium',
  low: 'bg-priority-low/20 text-priority-low',
}

export function TodoCard({ todo, onToggle, onDelete }: TodoCardProps) {
  const overdue = todo.dueDate && !todo.completed && isOverdue(todo.dueDate)
  const [justCompleted, setJustCompleted] = useState(false)

  useEffect(() => {
    if (todo.completed) {
      setJustCompleted(true)
      const timer = setTimeout(() => setJustCompleted(false), 350)
      return () => clearTimeout(timer)
    }
  }, [todo.completed])

  return (
    <div className={`rounded-2xl p-4 bg-white/8 border border-white/10 flex items-start gap-3 transition-all duration-300 hover:bg-white/12 hover:border-white/20 motion-reduce:animate-none ${overdue ? 'border-priority-high/50' : ''} ${todo.completed ? 'opacity-50' : ''} ${justCompleted ? 'animate-complete' : ''}`}>
      {/* Checkbox */}
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="mt-1 h-5 w-5 rounded accent-brand-purple cursor-pointer flex-shrink-0"
      />

      {/* Content area */}
      <div className="flex-1 min-w-0">
        <p className={`text-base font-display font-semibold ${todo.completed ? 'line-through text-white/30' : 'text-white'}`}>
          {todo.title}
        </p>
        <div className="flex items-center gap-2 mt-1 text-sm">
          {/* Priority badge — color-coded per PRIO-02 */}
          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${PRIORITY_COLORS[todo.priority] || 'bg-white/10 text-white/50'}`}>
            {todo.priority}
          </span>
          {/* Due date — red if overdue per DATE-02, formatted for readability */}
          {todo.dueDate && (
            <span className={`${overdue ? 'text-priority-high font-semibold' : 'text-white/40'}`}>
              {formatDate(todo.dueDate)}
            </span>
          )}
        </div>
      </div>

      {/* Delete button */}
      <button
        onClick={() => onDelete(todo.id)}
        className="text-white/20 hover:text-priority-high transition-colors flex-shrink-0 min-w-[44px] min-h-[44px] flex items-center justify-center"
        aria-label="Delete todo"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
      </button>
    </div>
  )
}
