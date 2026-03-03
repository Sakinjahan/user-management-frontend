import React from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle 
} from '../ui/dialog';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Todo } from '../../types';
import { formatDate } from '../../utils/dateUtils';
import { Priority, Category } from '../../types';

interface TodoDetailModalProps {
  todo: Todo | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit: (todo: Todo) => void;
}

const TodoDetailModal: React.FC<TodoDetailModalProps> = ({
  todo,
  isOpen,
  onClose,
  onEdit,
}) => {
  if (!todo) return null;

  const priorityColors = {
    [Priority.LOW]: 'bg-blue-100 text-blue-800',
    [Priority.MEDIUM]: 'bg-yellow-100 text-yellow-800',
    [Priority.HIGH]: 'bg-orange-100 text-orange-800',
    [Priority.URGENT]: 'bg-red-100 text-red-800',
  };

  const categoryColors = {
    [Category.WORK]: 'bg-purple-100 text-purple-800',
    [Category.PERSONAL]: 'bg-green-100 text-green-800',
    [Category.HEALTH]: 'bg-pink-100 text-pink-800',
    [Category.FINANCE]: 'bg-indigo-100 text-indigo-800',
    [Category.OTHER]: 'bg-gray-100 text-gray-800',
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{todo.title}</DialogTitle>
          <DialogDescription className="flex flex-wrap gap-2 pt-2">
            <Badge className={`${priorityColors[todo.priority]} capitalize`}>
              {todo.priority.toLowerCase()}
            </Badge>
            <Badge className={`${categoryColors[todo.category]} capitalize`}>
              {todo.category.toLowerCase()}
            </Badge>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${todo.completed ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
              {todo.completed ? 'Completed' : 'Pending'}
            </span>
          </DialogDescription>
        </DialogHeader>
        
        <div className="py-4 space-y-4">
          {todo.description && (
            <div>
              <h3 className="font-medium text-sm text-muted-foreground">Description</h3>
              <p className="pt-1">{todo.description}</p>
            </div>
          )}
          
          {todo.dueDate && (
            <div>
              <h3 className="font-medium text-sm text-muted-foreground">Due Date</h3>
              <p className="pt-1">{formatDate(todo.dueDate)}</p>
            </div>
          )}
          
          <div>
            <h3 className="font-medium text-sm text-muted-foreground">Created</h3>
            <p className="pt-1">{formatDate(todo.createdAt)}</p>
          </div>
          
          {todo.subTasks && todo.subTasks.length > 0 && (
            <div>
              <h3 className="font-medium text-sm text-muted-foreground">Subtasks</h3>
              <ul className="pt-2 space-y-2">
                {todo.subTasks.map((subTask, index) => (
                  <li key={index} className="flex items-center">
                    <span className={`mr-2 ${subTask.completed ? 'line-through text-muted-foreground' : ''}`}>
                      {subTask.title}
                    </span>
                    <Badge 
                      variant="secondary" 
                      className={`ml-auto ${subTask.completed ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}
                    >
                      {subTask.completed ? 'Done' : 'Pending'}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button onClick={() => onEdit(todo)}>
            Edit Task
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default TodoDetailModal;