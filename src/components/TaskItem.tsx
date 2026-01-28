import { Task } from '@/types/task';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TaskItem = ({ task, onToggle, onDelete }: TaskItemProps) => {
  return (
    <div 
      className={cn(
        "group flex items-center gap-3 p-4 rounded-lg bg-card border transition-all",
        "hover:shadow-md hover:border-primary/20",
        task.completed && "opacity-60"
      )}
      style={{ transition: 'var(--transition-smooth)' }}
    >
      <Checkbox
        checked={task.completed}
        onCheckedChange={() => onToggle(task.id)}
        className="h-5 w-5 transition-all"
      />
      <span
        className={cn(
          "flex-1 text-base transition-all",
          task.completed && "line-through text-muted-foreground"
        )}
      >
        {task.title}
      </span>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onDelete(task.id)}
        className="opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive/10 hover:text-destructive"
      >
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  );
};
