# Task Details Modal - Complete Documentation

## Overview
A comprehensive modal component that displays detailed task information including assignees, progress, activity timeline, and action buttons.

## Location
`src/components/dashboard/TaskDetailsModal.tsx`

## Features

### 1. **Task Information Display**
- Task title and description
- Status badge (active, pending, completed, paused)
- Priority level (low, medium, high, urgent)
- Project name
- Progress percentage with visual progress bar

### 2. **Date & Time Information**
- Due date
- Created date
- Visual icons for better UX

### 3. **Team Members**
- List of all assignees
- Member name and role
- Active/Away status indicator
- Avatar display

### 4. **Activity Timeline**
- Chronological list of all task activities
- Shows who performed each action
- Timestamp for each activity
- Activity descriptions
- Visual timeline with icons:
  - ✅ Task Created
  - ✏️ Status/Progress Updated
  - 💬 Comments Added
  - 📎 Files Attached

### 5. **Action Buttons**
- **Edit Task** - Opens task editor
- **Mark Complete** - Marks task as completed
- **Comment** - Opens comment section

## Usage

### Basic Implementation

```tsx
import React, { useState } from 'react';
import { TaskDetailsModal } from '../dashboard/TaskDetailsModal';

const MyComponent = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  const taskData = {
    id: '1',
    title: 'Implement User Authentication',
    description: 'Add JWT-based authentication system',
    status: 'active',
    progress: 65,
    project: 'Web Application',
    dueDate: 'April 20, 2026',
    createdDate: 'April 10, 2026',
    priority: 'high',
    assignees: [
      { name: 'John Doe', role: 'Developer', isActive: true },
      { name: 'Jane Smith', role: 'Designer', isActive: false }
    ]
  };

  return (
    <>
      <button onClick={() => {
        setSelectedTask(taskData);
        setIsOpen(true);
      }}>
        View Task Details
      </button>

      <TaskDetailsModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        task={selectedTask}
      />
    </>
  );
};
```

### Props Interface

```typescript
interface TaskDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  task: {
    id: string;
    title: string;
    description: string;
    status: 'active' | 'pending' | 'completed' | 'paused';
    progress: number;
    project: string;
    dueDate: string;
    createdDate: string;
    priority: 'low' | 'medium' | 'high' | 'urgent';
    assignees: Array<{
      name: string;
      role: string;
      isActive: boolean;
    }>;
  } | null;
}
```

## Activity Timeline Data Structure

The modal displays a mock activity timeline. In a real application, this would come from your API:

```typescript
interface TaskActivity {
  id: string;
  action: string;
  performedBy: {
    name: string;
    role: string;
  };
  timestamp: string;
  description: string;
}
```

### Example Activities:
1. **Task Created** - Initial task creation
2. **Status Updated** - Status changes (Pending → Active)
3. **Progress Updated** - Progress percentage changes
4. **Comment Added** - Team member comments
5. **File Attached** - Document uploads

## Styling & Design

### Color Schemes

**Priority Colors:**
- Low: Blue (`bg-blue-500/20 text-blue-400`)
- Medium: Yellow (`bg-yellow-500/20 text-yellow-400`)
- High: Orange (`bg-orange-500/20 text-orange-400`)
- Urgent: Red (`bg-red-500/20 text-red-400`)

**Status Colors:**
- Active: Blue
- Pending: Yellow
- Completed: Green
- Paused: Purple

### Layout Sections

1. **Header** - Title, description, status, priority
2. **Progress Section** - Visual progress bar with percentage
3. **Info Grid** - Due date, created date, assignees count
4. **Assignees List** - Full team member details
5. **Activity Timeline** - Scrollable activity history
6. **Action Footer** - Edit, Complete, Comment buttons

## Integration Examples

### 1. Recent Tasks Table

```tsx
import { TaskDetailsModal } from './TaskDetailsModal';

const handleRowClick = (task) => {
  const taskDetails = {
    id: task.id,
    title: task.title,
    description: task.description,
    status: task.status,
    progress: task.progress,
    project: task.project,
    dueDate: task.dueDate,
    createdDate: 'April 10, 2026',
    priority: task.priority || 'medium',
    assignees: task.assignees
  };
  
  setSelectedTask(taskDetails);
  setIsModalOpen(true);
};
```

### 2. Tasks Card

```tsx
const handleTaskClick = (task) => {
  setSelectedTask(task);
  setIsModalOpen(true);
};

<TaskDetailsModal 
  isOpen={isModalOpen} 
  onClose={() => setIsModalOpen(false)}
  task={selectedTask}
/>
```

### 3. Upcoming Card

```tsx
const handleTaskClick = (task) => {
  const taskDetails = {
    ...task,
    status: 'pending',
    progress: 0,
    createdDate: 'April 10, 2026'
  };
  
  setSelectedTask(taskDetails);
  setIsModalOpen(true);
};
```

## Action Handlers

### Edit Task
```typescript
const handleEditTask = () => {
  showInfoToast('Opening task editor...');
  onClose();
  // Navigate to edit page or open edit modal
};
```

### Mark Complete
```typescript
const handleMarkComplete = () => {
  showSuccessToast('Task marked as completed!');
  onClose();
  // Update task status in backend
};
```

### Add Comment
```typescript
const handleAddComment = () => {
  showInfoToast('Opening comment section...');
  // Open comment input or navigate to comments
};
```

## Responsive Design

- **Desktop**: Full width modal with 3-column grid
- **Tablet**: 2-column grid for info sections
- **Mobile**: Single column layout
- **Scrollable**: Activity timeline has max height with scroll

## Accessibility Features

- Click outside to close
- ESC key support (via Modal component)
- Keyboard navigation
- Screen reader friendly
- ARIA labels on interactive elements

## Dependencies

- `Modal` - Base reusable modal component
- `Avatar` - User avatar display
- `StatusBadge` - Status indicator
- `ProgressBar` - Visual progress display
- `GradientButton` - Action buttons
- `lucide-react` - Icons
- Toast notifications for user feedback

## Current Implementation

The modal is currently integrated in:
- ✅ **RecentTasksTable** - Click any row to view details
- ✅ **TasksCard** - Click any task card to view details
- ✅ **UpcomingCard** - Click any upcoming task to view details

## Future Enhancements

1. Real-time activity updates
2. Inline comment editing
3. File attachment preview
4. Task assignment modification
5. Due date editing
6. Priority change functionality
7. Subtask management
8. Time tracking integration
