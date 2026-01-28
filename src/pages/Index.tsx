import { useState, useEffect } from 'react';
import { Task, FilterType } from '@/types/task';
import { taskService } from '@/services/taskService';
import { AddTaskForm } from '@/components/AddTaskForm';
import { TaskItem } from '@/components/TaskItem';
import { TaskFilter } from '@/components/TaskFilter';
import { Button } from '@/components/ui/button';
import { CheckCircle2, ListTodo } from 'lucide-react';
import { toast } from 'sonner';

const Index = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');

  const fetchTasks = async () => {
    try {
      const data = await taskService.getTasks();
      setTasks(data);
    } catch (error) {
      toast.error('Failed to fetch tasks');
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (title: string) => {
    try {
      await taskService.addTask(title);
      await fetchTasks();
      toast.success('Task added successfully!');
    } catch (error) {
      toast.error('Failed to add task');
    }
  };

  const handleToggleTask = async (id: string) => {
    try {
      await taskService.toggleTask(id);
      await fetchTasks();
    } catch (error) {
      toast.error('Failed to toggle task');
    }
  };

  const handleDeleteTask = async (id: string) => {
    try {
      await taskService.deleteTask(id);
      await fetchTasks();
      toast.success('Task deleted');
    } catch (error) {
      toast.error('Failed to delete task');
    }
  };

  const handleClearCompleted = async () => {
    try {
      await taskService.clearCompleted();
      await fetchTasks();
      toast.success('Completed tasks cleared');
    } catch (error) {
      toast.error('Failed to clear completed tasks');
    }
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const counts = {
    all: tasks.length,
    active: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length,
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4">
            <ListTodo className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold mb-2 text-foreground">My Tasks for epita workflow todo app trying manual deployment</h1>
          <p className="text-muted-foreground">Organize your day, one task at a time</p>
        </div>

        {/* Add Task Form */}
        <div className="mb-8">
          <AddTaskForm onAdd={handleAddTask} />
        </div>

        {/* Stats & Filter */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <TaskFilter
            currentFilter={filter}
            onFilterChange={setFilter}
            counts={counts}
          />
          {counts.completed > 0 && (
            <Button
              variant="outline"
              onClick={handleClearCompleted}
              className="hover:bg-destructive/10 hover:text-destructive hover:border-destructive"
            >
              Clear Completed
            </Button>
          )}
        </div>

        {/* Task List */}
        <div className="space-y-2">
          {filteredTasks.length === 0 ? (
            <div className="text-center py-12">
              <CheckCircle2 className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground text-lg">
                {filter === 'completed'
                  ? 'No completed tasks yet'
                  : filter === 'active'
                  ? 'No active tasks. Great job!'
                  : 'No tasks yet. Add one to get started!'}
              </p>
            </div>
          ) : (
            filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={handleToggleTask}
                onDelete={handleDeleteTask}
              />
            ))
          )}
        </div>

        {/* Footer Info */}
        {tasks.length > 0 && (
          <div className="mt-8 text-center text-sm text-muted-foreground">
            {counts.active} {counts.active === 1 ? 'task' : 'tasks'} remaining
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
