export const COLUMNS = {
  backlog: {
    id: 'backlog',
    title: 'Backlog',
    color: 'bg-ink text-paper',
    accent: '#0D0D0D',
    dot: 'bg-paper',
  },
  todo: {
    id: 'todo',
    title: 'To Do',
    color: 'bg-accent-sky text-white',
    accent: '#0EA5E9',
    dot: 'bg-white',
  },
  inProgress: {
    id: 'inProgress',
    title: 'In Progress',
    color: 'bg-accent-amber text-ink',
    accent: '#F59E0B',
    dot: 'bg-ink',
  },
  review: {
    id: 'review',
    title: 'Review',
    color: 'bg-accent-violet text-white',
    accent: '#8B5CF6',
    dot: 'bg-white',
  },
  done: {
    id: 'done',
    title: 'Done',
    color: 'bg-accent-jade text-white',
    accent: '#10B981',
    dot: 'bg-white',
  },
}

export const PRIORITIES = {
  low: { label: 'Low', color: 'text-accent-jade', bg: 'bg-green-100', border: 'border-accent-jade' },
  medium: { label: 'Medium', color: 'text-accent-amber', bg: 'bg-amber-100', border: 'border-accent-amber' },
  high: { label: 'High', color: 'text-accent-coral', bg: 'bg-orange-100', border: 'border-accent-coral' },
  critical: { label: 'Critical', color: 'text-red-600', bg: 'bg-red-100', border: 'border-red-500' },
}

export const LABELS = [
  { id: 'design', name: 'Design', color: 'bg-purple-200 text-purple-800' },
  { id: 'frontend', name: 'Frontend', color: 'bg-sky-200 text-sky-800' },
  { id: 'backend', name: 'Backend', color: 'bg-green-200 text-green-800' },
  { id: 'bug', name: 'Bug', color: 'bg-red-200 text-red-800' },
  { id: 'feature', name: 'Feature', color: 'bg-amber-200 text-amber-800' },
  { id: 'docs', name: 'Docs', color: 'bg-gray-200 text-gray-800' },
]

let taskIdCounter = 10

export const generateId = () => `task-${++taskIdCounter}-${Date.now()}`

export const INITIAL_DATA = {
  tasks: {
    'task-1': {
      id: 'task-1',
      title: 'Design system audit',
      description: 'Review all existing components and identify inconsistencies in the design language.',
      priority: 'high',
      labels: ['design', 'docs'],
      assignee: 'AK',
      dueDate: '2026-02-28',
      checklist: [
        { id: 'c1', text: 'Audit color usage', done: true },
        { id: 'c2', text: 'Audit typography', done: true },
        { id: 'c3', text: 'Document spacing tokens', done: false },
      ],
    },
    'task-2': {
      id: 'task-2',
      title: 'Set up CI/CD pipeline',
      description: 'Configure GitHub Actions for automated testing and deployment.',
      priority: 'critical',
      labels: ['backend'],
      assignee: 'MR',
      dueDate: '2026-02-20',
      checklist: [],
    },
    'task-3': {
      id: 'task-3',
      title: 'User authentication flow',
      description: 'Implement OAuth2 login with Google and GitHub providers.',
      priority: 'high',
      labels: ['frontend', 'backend'],
      assignee: 'JS',
      dueDate: '2026-03-05',
      checklist: [
        { id: 'c4', text: 'Google OAuth', done: true },
        { id: 'c5', text: 'GitHub OAuth', done: false },
        { id: 'c6', text: 'Session management', done: false },
      ],
    },
    'task-4': {
      id: 'task-4',
      title: 'Fix mobile nav collapse bug',
      description: 'Navigation menu does not close on route change on iOS Safari.',
      priority: 'medium',
      labels: ['bug', 'frontend'],
      assignee: 'AK',
      dueDate: '2026-02-22',
      checklist: [],
    },
    'task-5': {
      id: 'task-5',
      title: 'Dashboard analytics widgets',
      description: 'Build chart components for user activity, conversions, and revenue.',
      priority: 'medium',
      labels: ['frontend', 'feature'],
      assignee: 'MR',
      dueDate: '2026-03-10',
      checklist: [
        { id: 'c7', text: 'Line chart', done: false },
        { id: 'c8', text: 'Bar chart', done: false },
        { id: 'c9', text: 'Stat cards', done: true },
      ],
    },
    'task-6': {
      id: 'task-6',
      title: 'API rate limiting',
      description: 'Implement Redis-based rate limiting middleware.',
      priority: 'high',
      labels: ['backend'],
      assignee: 'JS',
      dueDate: '2026-02-25',
      checklist: [],
    },
    'task-7': {
      id: 'task-7',
      title: 'Write onboarding docs',
      description: 'Create getting started guide for new developers.',
      priority: 'low',
      labels: ['docs'],
      assignee: 'AK',
      dueDate: '2026-03-15',
      checklist: [],
    },
    'task-8': {
      id: 'task-8',
      title: 'Performance profiling',
      description: 'Profile React render performance and optimize slow components.',
      priority: 'medium',
      labels: ['frontend'],
      assignee: 'MR',
      dueDate: '2026-02-26',
      checklist: [
        { id: 'c10', text: 'Profile renders', done: true },
        { id: 'c11', text: 'Memo optimizations', done: true },
        { id: 'c12', text: 'Bundle analysis', done: true },
      ],
    },
    'task-9': {
      id: 'task-9',
      title: 'Responsive email templates',
      description: 'Design and code HTML email templates for notifications.',
      priority: 'low',
      labels: ['design', 'frontend'],
      assignee: 'JS',
      dueDate: '2026-03-20',
      checklist: [],
    },
  },
  columns: {
    backlog: { ...COLUMNS.backlog, taskIds: ['task-1', 'task-2'] },
    todo: { ...COLUMNS.todo, taskIds: ['task-3', 'task-4'] },
    inProgress: { ...COLUMNS.inProgress, taskIds: ['task-5', 'task-6'] },
    review: { ...COLUMNS.review, taskIds: ['task-7', 'task-8'] },
    done: { ...COLUMNS.done, taskIds: ['task-9'] },
  },
  columnOrder: ['backlog', 'todo', 'inProgress', 'review', 'done'],
}
