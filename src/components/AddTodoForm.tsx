import { useState } from 'react'
import type { Priority } from '../types/todo'

interface AddTodoFormProps {
  onAdd: (title: string, priority: Priority, dueDate: string | null) => void
}

const PRIORITY_CONFIG: { value: Priority; label: string; activeClasses: string }[] = [
  { value: 'high', label: 'High', activeClasses: 'bg-priority-high text-white' },
  { value: 'medium', label: 'Med', activeClasses: 'bg-priority-medium text-white' },
  { value: 'low', label: 'Low', activeClasses: 'bg-priority-low text-white' },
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
          className="flex-1 px-4 py-3 rounded-xl border border-white/10 bg-white/8 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-brand-purple focus:border-transparent text-base font-display"
        />
        <button
          type="submit"
          disabled={!title.trim()}
          className="px-6 py-3 bg-brand-purple hover:bg-brand-purple-light text-white font-semibold rounded-xl disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Add
        </button>
      </div>

      <div className="flex items-center gap-4 flex-wrap">
        {/* Priority selector */}
        <div className="flex items-center gap-1">
          <span className="text-sm text-white/40 mr-1">Priority:</span>
          {PRIORITY_CONFIG.map(p => (
            <button
              key={p.value}
              type="button"
              onClick={() => setPriority(p.value)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                priority === p.value
                  ? p.activeClasses
                  : 'bg-white/8 text-white/50 hover:bg-white/15'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Date picker */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-white/40">Due:</span>
          <input
            type="date"
            value={dueDate}
            onChange={e => setDueDate(e.target.value)}
            className="px-3 py-1 rounded-lg border border-white/10 bg-white/8 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-purple"
          />
          {dueDate && (
            <button
              type="button"
              onClick={() => setDueDate('')}
              className="text-white/30 hover:text-white/60 text-sm"
            >
              clear
            </button>
          )}
        </div>
      </div>
    </form>
  )
}
