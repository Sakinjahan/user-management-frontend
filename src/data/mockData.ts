export interface Task {
  id: string;
  title: string;
  description: string;
  progress: number;
  status: 'completed' | 'pending' | 'paused' | 'active';
  assignees: Array<{ name: string; src?: string; isActive?: boolean }>;
  dueDate: string;
  tags: string[];
  project: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  isActive: boolean;
  tasksCompleted: number;
}

export interface PerformanceData {
  name: string;
  completed: number;
  pending: number;
  efficiency: number;
}

export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Design System Updates',
    description: 'Update component library with new design tokens',
    progress: 75,
    status: 'active',
    assignees: [
      { name: 'Sarah Chen', isActive: true },
      { name: 'Mike Johnson', isActive: false },
      { name: 'Lisa Park', isActive: true }
    ],
    dueDate: '2026-04-15',
    tags: ['Design', 'UI/UX'],
    project: 'Platform'
  },
  {
    id: '2',
    title: 'API Integration',
    description: 'Connect frontend with new REST endpoints',
    progress: 45,
    status: 'pending',
    assignees: [
      { name: 'Alex Rivera', isActive: true },
      { name: 'Tom Wilson', isActive: true }
    ],
    dueDate: '2026-04-18',
    tags: ['Backend', 'API'],
    project: 'Infrastructure'
  },
  {
    id: '3',
    title: 'User Testing',
    description: 'Conduct usability testing with 10 participants',
    progress: 100,
    status: 'completed',
    assignees: [
      { name: 'Emma Davis', isActive: false },
      { name: 'John Smith', isActive: true }
    ],
    dueDate: '2026-04-10',
    tags: ['Research', 'Testing'],
    project: 'Product'
  },
  {
    id: '4',
    title: 'Performance Optimization',
    description: 'Improve load times and reduce bundle size',
    progress: 30,
    status: 'paused',
    assignees: [
      { name: 'David Kim', isActive: true }
    ],
    dueDate: '2026-04-22',
    tags: ['Performance', 'Optimization'],
    project: 'Engineering'
  },
  {
    id: '5',
    title: 'Documentation Update',
    description: 'Update API docs and user guides',
    progress: 60,
    status: 'active',
    assignees: [
      { name: 'Rachel Green', isActive: true },
      { name: 'Mark Lee', isActive: false }
    ],
    dueDate: '2026-04-20',
    tags: ['Docs', 'Content'],
    project: 'Platform'
  }
];

export const mockTeamMembers: TeamMember[] = [
  { id: '1', name: 'Sarah Chen', role: 'Lead Designer', isActive: true, tasksCompleted: 24 },
  { id: '2', name: 'Mike Johnson', role: 'Frontend Dev', isActive: true, tasksCompleted: 18 },
  { id: '3', name: 'Alex Rivera', role: 'Backend Dev', isActive: false, tasksCompleted: 21 },
  { id: '4', name: 'Emma Davis', role: 'Product Manager', isActive: true, tasksCompleted: 15 },
  { id: '5', name: 'John Smith', role: 'QA Engineer', isActive: true, tasksCompleted: 19 }
];

export const mockPerformanceData: PerformanceData[] = [
  { name: 'Mon', completed: 12, pending: 5, efficiency: 78 },
  { name: 'Tue', completed: 18, pending: 3, efficiency: 85 },
  { name: 'Wed', completed: 15, pending: 7, efficiency: 72 },
  { name: 'Thu', completed: 22, pending: 2, efficiency: 92 },
  { name: 'Fri', completed: 20, pending: 4, efficiency: 88 },
  { name: 'Sat', completed: 8, pending: 1, efficiency: 65 },
  { name: 'Sun', completed: 5, pending: 2, efficiency: 58 }
];

export const mockUpcomingTasks = [
  {
    id: '1',
    title: 'Sprint Planning',
    tags: ['Meeting', 'Planning'],
    assignees: [
      { name: 'Sarah Chen', isActive: true },
      { name: 'Mike Johnson', isActive: true },
      { name: 'Alex Rivera', isActive: false }
    ],
    date: '2026-04-14',
    time: '10:00 AM'
  },
  {
    id: '2',
    title: 'Design Review',
    tags: ['Design', 'Review'],
    assignees: [
      { name: 'Emma Davis', isActive: true },
      { name: 'Lisa Park', isActive: true }
    ],
    date: '2026-04-15',
    time: '2:00 PM'
  },
  {
    id: '3',
    title: 'Client Presentation',
    tags: ['Client', 'Presentation'],
    assignees: [
      { name: 'John Smith', isActive: true },
      { name: 'Rachel Green', isActive: true },
      { name: 'Mark Lee', isActive: false },
      { name: 'David Kim', isActive: true }
    ],
    date: '2026-04-16',
    time: '3:30 PM'
  }
];
