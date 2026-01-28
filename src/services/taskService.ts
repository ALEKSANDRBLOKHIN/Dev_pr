import { Task } from '@/types/task';

const API_BASE_URL = '/api/tasks';

export const taskService = {
  // Get all tasks
  getTasks: async (): Promise<Task[]> => {
    const response = await fetch(API_BASE_URL);
    if (!response.ok) throw new Error('Failed to fetch tasks');
    return response.json();
  },

  // Add a new task
  addTask: async (title: string): Promise<Task> => {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    });
    if (!response.ok) throw new Error('Failed to add task');
    return response.json();
  },

  // Toggle task completion
  toggleTask: async (id: string): Promise<Task> => {
    const response = await fetch(`${API_BASE_URL}/${id}/toggle`, {
      method: 'PATCH',
    });
    if (!response.ok) throw new Error('Failed to toggle task');
    return response.json();
  },

  // Delete a task
  deleteTask: async (id: string): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete task');
  },

  // Clear completed tasks
  clearCompleted: async (): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/completed`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to clear completed tasks');
  },
};
