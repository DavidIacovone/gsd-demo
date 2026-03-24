import { useState } from 'react'
import type { Priority } from '../types/todo'

interface AddTodoFormProps {
  onAdd: (title: string, priority: Priority, dueDate: string | null) => void
}

const PRIORITY_CONFIG: { value: Priority; label: string; activeClasses: string }[] = [
  { value: 'high', label: 'High', activeClasses: 'bg-red-500 text-white' },
  { value: 'medium', label: 'Med', activeClasses: 'bg-yellow-500 text-white' },
  { value: 'low', label: 'Low', activeClasses: 'bg-green-500 text-white' },
]

export function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [dueDate, setDueDate] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    onAdd(trimmed, priority, dueDate || null)
    setTitle('')
    setPriority('medium')
    setDueDate('')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="flex gap-2">
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          className="flex-1 px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-base"
        />
        <button
          type="submit"
          disabled={!title.trim()}
          className="px-6 py-3 bg-purple-600 text-white font-semibold rounded-xl hover:bg-purple-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Add
        </button>
      </div>

      <div className="flex items-center gap-4 flex-wrap">
        {/* Priority selector */}
        <div className="flex items-center gap-1">
          <span className="text-sm text-gray-500 mr-1">Priority:</span>
          {PRIORITY_CONFIG.map(p => (
            <button
              key={p.value}
              type="button"
              onClick={() => setPriority(p.value)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                priority === p.value
                  ? p.activeClasses
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Date picker */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Due:</span>
          <input
            type="date"
            value={dueDate}
            onChange={e => setDueDate(e.target.value)}
            className="px-3 py-1 rounded-lg border border-gray-200 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          {dueDate && (
            <button
              type="button"
              onClick={() => setDueDate('')}
              className="text-gray-400 hover:text-gray-600 text-sm"
            >
              clear
            </button>
          )}
        </div>
      </div>
    </form>
  )
}
