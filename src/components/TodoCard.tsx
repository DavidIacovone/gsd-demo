import type { Todo } from '../types/todo'
import { isOverdue, formatDate } from '../utils/dates'

interface TodoCardProps {
  todo: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

const PRIORITY_COLORS: Record<string, string> = {
  high: 'bg-red-100 text-red-700',
  medium: 'bg-yellow-100 text-yellow-700',
  low: 'bg-green-100 text-green-700',
}

export function TodoCard({ todo, onToggle, onDelete }: TodoCardProps) {
  const overdue = todo.dueDate && !todo.completed && isOverdue(todo.dueDate)

  return (
    <div className={`rounded-xl p-4 shadow-md bg-white border ${overdue ? 'border-red-300' : 'border-gray-100'} flex items-start gap-3 transition-opacity ${todo.completed ? 'opacity-50' : ''}`}>
      {/* Checkbox */}
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="mt-1 h-5 w-5 rounded accent-purple-600 cursor-pointer flex-shrink-0"
      />

      {/* Content area */}
      <div className="flex-1 min-w-0">
        <p className={`text-base font-medium ${todo.completed ? 'line-through text-gray-400' : 'text-gray-900'}`}>
          {todo.title}
        </p>
        <div className="flex items-center gap-2 mt-1 text-sm">
          {/* Priority badge — color-coded per PRIO-02 */}
          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${PRIORITY_COLORS[todo.priority] || 'bg-gray-200 text-gray-600'}`}>
            {todo.priority}
          </span>
          {/* Due date — red if overdue per DATE-02, formatted for readability */}
          {todo.dueDate && (
            <span className={`${overdue ? 'text-red-600 font-semibold' : 'text-gray-500'}`}>
              {formatDate(todo.dueDate)}
            </span>
          )}
        </div>
      </div>

      {/* Delete button */}
      <button
        onClick={() => onDelete(todo.id)}
        className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0 p-1"
        aria-label="Delete todo"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
      </button>
    </div>
  )
}
