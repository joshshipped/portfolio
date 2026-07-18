export interface Project {
  slug: string
  name: string
  description: string
  tags: string[]
  screenshot: string
  /** Optional link to a hosted demo — rendered only when present. */
  demoUrl?: string
  /** Optional link to the Instagram reel of the build — rendered only when present. */
  reelUrl?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    slug: 'budget-tracker',
    name: 'Budget Tracker',
    description:
      'A complete monthly budgeting app: income, one-off and recurring expenses, per-category limits and an income-vs-expenses chart across the year.',
    tags: ['React', 'TypeScript', 'Chart.js', 'Tailwind CSS', 'Framer Motion'],
    screenshot: '/screenshots/budget-tracker.png',
    reelUrl: 'https://www.instagram.com/reel/DZk5Q01uhBQ/',
    featured: true,
  },
  {
    slug: 'expense-dashboard',
    name: 'Expense Dashboard',
    description:
      'Spending at a glance: category donut, month-over-month comparison and budget progress.',
    tags: ['React', 'TypeScript', 'Chart.js', 'Tailwind CSS'],
    screenshot: '/screenshots/expense-dashboard.png',
    reelUrl: 'https://www.instagram.com/reel/DYKmexcibFJ/',
  },
  {
    slug: 'kanban-board',
    name: 'Kanban Board',
    description:
      'Drag-and-drop task board with priorities, due dates and overdue warnings.',
    tags: ['React', 'TypeScript', 'Framer Motion', 'Tailwind CSS'],
    screenshot: '/screenshots/kanban-board.png',
    reelUrl: 'https://www.instagram.com/reel/DVnkYn2DEGy/',
  },
  {
    slug: 'savings-goal',
    name: 'Savings Goals',
    description:
      'Savings goals with animated progress bars, milestone messages and confetti when you hit 100%.',
    tags: ['React', 'TypeScript', 'Framer Motion', 'canvas-confetti'],
    screenshot: '/screenshots/savings-goal.png',
    reelUrl: 'https://www.instagram.com/reel/DXB4Ubbjqzh/',
  },
  {
    slug: 'easter-egg-landing',
    name: 'Easter Egg Landing',
    description:
      'A one-screen landing page hiding an easter egg. You know what to do.',
    tags: ['React', 'TypeScript', 'Framer Motion', 'canvas-confetti'],
    screenshot: '/screenshots/easter-egg-landing.png',
    reelUrl: 'https://www.instagram.com/reel/DWvz9jfDuhS/',
  },
]
