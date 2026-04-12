# Reusable Modal Component

## Location
`src/components/common/Modal.tsx`

## Usage

### Basic Example

```tsx
import React, { useState } from 'react';
import { Modal } from '../common/Modal';

const MyComponent = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open Modal</button>
      
      <Modal 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)}
        title="My Modal Title"
      >
        <p>Your content goes here</p>
      </Modal>
    </>
  );
};
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isOpen` | `boolean` | required | Controls modal visibility |
| `onClose` | `() => void` | required | Function to close modal |
| `title` | `string` | optional | Modal header title |
| `children` | `ReactNode` | required | Modal content |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'` | `'md'` | Modal width |
| `showCloseButton` | `boolean` | `true` | Show/hide close button |
| `className` | `string` | optional | Additional CSS classes |

### Size Options

- `sm`: max-width: 28rem (448px)
- `md`: max-width: 32rem (512px)
- `lg`: max-width: 42rem (672px)
- `xl`: max-width: 56rem (896px)
- `full`: max-width: 80rem (1280px)

### Advanced Example with Custom Content

```tsx
import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { GradientButton } from '../dashboard/GradientButton';

const TaskDetailsModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>View Task</button>
      
      <Modal 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)}
        title="Task Details"
        size="lg"
      >
        <div className="space-y-4">
          <div>
            <h3 className="text-white font-semibold mb-2">Description</h3>
            <p className="text-gray-400">Task description goes here...</p>
          </div>
          
          <div className="flex gap-3 pt-4 border-t border-white/10">
            <GradientButton onClick={() => console.log('Edit')}>
              Edit Task
            </GradientButton>
            <GradientButton variant="secondary" onClick={() => setIsOpen(false)}>
              Close
            </GradientButton>
          </div>
        </div>
      </Modal>
    </>
  );
};
```

### Features

- ✅ Click outside to close (backdrop click)
- ✅ Smooth animations (fade-in, zoom-in)
- ✅ Responsive design
- ✅ Scrollable content area
- ✅ Dark theme compatible
- ✅ Customizable sizes
- ✅ Optional close button
- ✅ Glass morphism design

### Example: Team Meeting Modal

See `src/components/dashboard/TeamMeetingModal.tsx` for a complete implementation example.

```tsx
import { Modal } from '../common/Modal';
import { GradientButton } from './GradientButton';

export const TeamMeetingModal = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Meeting Details" size="lg">
      <div className="space-y-6">
        {/* Your content */}
        <div className="flex gap-3">
          <GradientButton onClick={handleAction}>
            Join Meeting
          </GradientButton>
        </div>
      </div>
    </Modal>
  );
};
```

## Styling

The modal uses Tailwind CSS classes and follows the app's design system:
- Background: `bg-gray-900` with glass effect
- Border: `border-white/10`
- Text: White for headings, gray-400 for secondary text
- Animations: Built-in fade and zoom effects
