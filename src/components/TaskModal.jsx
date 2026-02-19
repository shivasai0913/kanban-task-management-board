import React, { useState, useEffect } from 'react'
import { PRIORITIES, LABELS, COLUMNS } from '../data'

const ASSIGNEES = ['AK', 'MR', 'JS', 'TN', 'PL']
const AVATAR_COLORS = {
  AK: 'bg-accent-violet text-white',
  MR: 'bg-accent-coral text-white',
  JS: 'bg-accent-sky text-white',
  TN: 'bg-accent-jade text-white',
  PL: 'bg-accent-amber text-ink',
}

export default function TaskModal({ task, columnId, onClose, onSave, onDelete, onMove }) {
  const [form, setForm] = useState({ ...task })
  const [newCheckItem, setNewCheckItem] = useState('')

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  const set = (field, value) => setForm(f => ({ ...f, [field]: value }))

  const toggleLabel = (labelId) => {
    const has = form.labels.includes(labelId)
    set('labels', has ? form.labels.filter(l => l !== labelId) : [...form.labels, labelId])
  }

  const addCheckItem = () => {
    if (!newCheckItem.trim()) return
    set('checklist', [...form.checklist, { id: `c-${Date.now()}`, text: newCheckItem.trim(), done: false }])
    setNewCheckItem('')
  }

  const toggleCheck = (id) => {
    set('checklist', form.checklist.map(c => c.id === id ? { ...c, done: !c.done } : c))
  }

  const removeCheck = (id) => {
    set('checklist', form.checklist.filter(c => c.id !== id))
  }

  const handleSave = () => {
    if (form.title.trim()) {
      onSave(form)
      onClose()
    }
  }

  const completedItems = form.checklist.filter(i => i.done).length

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40 backdrop-blur-sm"
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-paper border-2 border-ink rounded-2xl shadow-card-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-slide-in">
        {/* Header */}
        <div className="flex items-start justify-between p-6 pb-4 border-b-2 border-ink/10">
          <div className="flex-1 mr-4">
            <textarea
              value={form.title}
              onChange={e => set('title', e.target.value)}
              className="w-full font-display font-bold text-xl text-ink bg-transparent resize-none outline-none border-b-2 border-transparent focus:border-ink/30 pb-1 transition-colors"
              rows={2}
            />
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 border-2 border-ink rounded-lg flex items-center justify-center hover:bg-ink hover:text-paper transition-colors font-bold text-sm flex-shrink-0"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Description */}
          <div>
            <label className="block text-xs font-mono font-bold text-ink/50 uppercase tracking-wider mb-1.5">Description</label>
            <textarea
              value={form.description}
              onChange={e => set('description', e.target.value)}
              placeholder="Add a description..."
              rows={3}
              className="w-full bg-paper-warm border-2 border-ink/20 rounded-lg px-3 py-2 text-sm text-ink placeholder-ink/30 outline-none focus:border-ink/60 transition-colors resize-none font-body"
            />
          </div>

          {/* Row: Priority + Assignee + Due Date */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-mono font-bold text-ink/50 uppercase tracking-wider mb-1.5">Priority</label>
              <select
                value={form.priority}
                onChange={e => set('priority', e.target.value)}
                className="w-full bg-paper-warm border-2 border-ink/20 rounded-lg px-3 py-2 text-sm font-mono outline-none focus:border-ink/60 transition-colors cursor-pointer"
              >
                {Object.entries(PRIORITIES).map(([key, p]) => (
                  <option key={key} value={key}>{p.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-mono font-bold text-ink/50 uppercase tracking-wider mb-1.5">Assignee</label>
              <select
                value={form.assignee}
                onChange={e => set('assignee', e.target.value)}
                className="w-full bg-paper-warm border-2 border-ink/20 rounded-lg px-3 py-2 text-sm font-mono outline-none focus:border-ink/60 transition-colors cursor-pointer"
              >
                <option value="">None</option>
                {ASSIGNEES.map(a => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-mono font-bold text-ink/50 uppercase tracking-wider mb-1.5">Due Date</label>
              <input
                type="date"
                value={form.dueDate}
                onChange={e => set('dueDate', e.target.value)}
                className="w-full bg-paper-warm border-2 border-ink/20 rounded-lg px-3 py-2 text-sm font-mono outline-none focus:border-ink/60 transition-colors cursor-pointer"
              />
            </div>
          </div>

          {/* Move to column */}
          <div>
            <label className="block text-xs font-mono font-bold text-ink/50 uppercase tracking-wider mb-1.5">Column</label>
            <div className="flex flex-wrap gap-2">
              {Object.values(COLUMNS).map(col => (
                <button
                  key={col.id}
                  onClick={() => onMove(col.id)}
                  className={`
                    px-3 py-1.5 rounded-lg border-2 border-ink text-xs font-display font-bold uppercase tracking-wider transition-all
                    ${columnId === col.id ? col.color + ' shadow-card-hover' : 'bg-paper-warm text-ink hover:bg-ink/5'}
                  `}
                >
                  {col.title}
                </button>
              ))}
            </div>
          </div>

          {/* Labels */}
          <div>
            <label className="block text-xs font-mono font-bold text-ink/50 uppercase tracking-wider mb-1.5">Labels</label>
            <div className="flex flex-wrap gap-2">
              {LABELS.map(label => (
                <button
                  key={label.id}
                  onClick={() => toggleLabel(label.id)}
                  className={`
                    px-3 py-1 rounded text-xs font-mono font-medium border-2 transition-all
                    ${form.labels.includes(label.id)
                      ? label.color + ' border-ink'
                      : 'bg-transparent border-ink/20 text-ink/50 hover:border-ink/40'
                    }
                  `}
                >
                  {label.name}
                </button>
              ))}
            </div>
          </div>

          {/* Checklist */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-mono font-bold text-ink/50 uppercase tracking-wider">
                Checklist {form.checklist.length > 0 && `(${completedItems}/${form.checklist.length})`}
              </label>
            </div>
            {form.checklist.length > 0 && (
              <div className="mb-2">
                <div className="h-1.5 bg-paper-warm border border-ink/20 rounded-full overflow-hidden mb-2">
                  <div
                    className="h-full bg-ink rounded-full transition-all duration-300"
                    style={{ width: `${(completedItems / form.checklist.length) * 100}%` }}
                  />
                </div>
                <div className="space-y-1">
                  {form.checklist.map(item => (
                    <div key={item.id} className="flex items-center gap-2 group">
                      <button
                        onClick={() => toggleCheck(item.id)}
                        className={`w-4 h-4 rounded border-2 border-ink flex items-center justify-center flex-shrink-0 transition-colors ${item.done ? 'bg-ink' : 'bg-transparent hover:bg-ink/10'}`}
                      >
                        {item.done && <span className="text-paper text-xs leading-none">✓</span>}
                      </button>
                      <span className={`flex-1 text-sm ${item.done ? 'line-through text-ink/30' : 'text-ink'}`}>
                        {item.text}
                      </span>
                      <button
                        onClick={() => removeCheck(item.id)}
                        className="opacity-0 group-hover:opacity-100 text-ink/30 hover:text-red-500 text-xs transition-all"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="flex gap-2">
              <input
                value={newCheckItem}
                onChange={e => setNewCheckItem(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') addCheckItem() }}
                placeholder="Add checklist item..."
                className="flex-1 bg-paper-warm border-2 border-ink/20 rounded-lg px-3 py-1.5 text-sm outline-none focus:border-ink/60 transition-colors placeholder-ink/30 font-body"
              />
              <button
                onClick={addCheckItem}
                className="px-3 py-1.5 bg-ink text-paper border-2 border-ink rounded-lg text-sm font-bold hover:bg-ink/80 transition-colors"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 pt-4 border-t-2 border-ink/10">
          <button
            onClick={() => { onDelete(task.id); onClose() }}
            className="px-4 py-2 border-2 border-red-400 text-red-500 rounded-lg text-sm font-mono font-bold hover:bg-red-50 transition-colors"
          >
            Delete
          </button>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 border-2 border-ink/30 text-ink/50 rounded-lg text-sm font-mono hover:border-ink/60 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-6 py-2 bg-ink text-paper border-2 border-ink rounded-lg text-sm font-display font-bold hover:bg-ink/80 transition-colors shadow-card-hover"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
