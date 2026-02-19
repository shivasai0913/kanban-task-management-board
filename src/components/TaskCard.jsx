import React, { useState } from 'react'
import { PRIORITIES, LABELS } from '../data'

const AVATAR_COLORS = {
  AK: 'bg-accent-violet text-white',
  MR: 'bg-accent-coral text-white',
  JS: 'bg-accent-sky text-white',
}

function Avatar({ initials }) {
  const color = AVATAR_COLORS[initials] || 'bg-ink text-paper'
  return (
    <div
      className={`w-6 h-6 rounded-full ${color} flex items-center justify-center text-xs font-bold font-display border border-ink`}
    >
      {initials}
    </div>
  )
}

function PriorityBadge({ priority }) {
  const p = PRIORITIES[priority]
  if (!p) return null
  return (
    <span
      className={`inline-flex items-center gap-1 px-1.5 py-0.5 text-xs font-mono font-medium border ${p.color} ${p.bg} ${p.border} rounded`}
    >
      {priority === 'critical' ? '🔴' : priority === 'high' ? '🟠' : priority === 'medium' ? '🟡' : '🟢'}
      {p.label}
    </span>
  )
}

export default function TaskCard({ task, provided, snapshot, onClick }) {
  const completedItems = task.checklist.filter(i => i.done).length
  const totalItems = task.checklist.length

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !snapshot?.isDragging

  const formatDate = (dateStr) => {
    const d = new Date(dateStr)
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  return (
    <div
      ref={provided?.innerRef}
      {...(provided?.draggableProps || {})}
      {...(provided?.dragHandleProps || {})}
      onClick={onClick}
      className={`
        bg-paper-cool border-2 border-ink rounded-lg p-3 cursor-pointer select-none
        transition-all duration-150
        ${snapshot?.isDragging
          ? 'shadow-card-lg rotate-2 scale-105 opacity-95'
          : 'shadow-card hover:shadow-card-hover hover:-translate-x-px hover:-translate-y-px'
        }
        animate-slide-in
      `}
    >
      {/* Labels */}
      {task.labels.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {task.labels.map(labelId => {
            const label = LABELS.find(l => l.id === labelId)
            return label ? (
              <span
                key={labelId}
                className={`text-xs px-1.5 py-0.5 rounded font-mono font-medium ${label.color}`}
              >
                {label.name}
              </span>
            ) : null
          })}
        </div>
      )}

      {/* Title */}
      <p className="font-display font-semibold text-sm text-ink leading-snug mb-2">
        {task.title}
      </p>

      {/* Description preview */}
      {task.description && (
        <p className="text-xs text-ink/60 leading-relaxed mb-2 line-clamp-2">
          {task.description}
        </p>
      )}

      {/* Checklist progress */}
      {totalItems > 0 && (
        <div className="mb-2">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-mono text-ink/50">{completedItems}/{totalItems}</span>
          </div>
          <div className="h-1.5 bg-paper-warm border border-ink/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-ink rounded-full transition-all duration-300"
              style={{ width: `${totalItems > 0 ? (completedItems / totalItems) * 100 : 0}%` }}
            />
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-ink/10">
        <PriorityBadge priority={task.priority} />
        <div className="flex items-center gap-2">
          {task.dueDate && (
            <span className={`text-xs font-mono ${isOverdue ? 'text-red-600 font-bold' : 'text-ink/40'}`}>
              {isOverdue ? '⚠ ' : ''}{formatDate(task.dueDate)}
            </span>
          )}
          {task.assignee && <Avatar initials={task.assignee} />}
        </div>
      </div>
    </div>
  )
}
