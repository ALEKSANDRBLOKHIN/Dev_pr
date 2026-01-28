package com.example.todo.service;

import com.example.todo.model.Task;
import com.example.todo.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class TaskService {
    
    @Autowired
    private TaskRepository taskRepository;
    
    // Get all tasks
    public List<Task> getAllTasks() {
        return taskRepository.findAllByOrderByCreatedAtDesc();
    }
    
    // Get task by ID
    public Optional<Task> getTaskById(String id) {
        return taskRepository.findById(id);
    }
    
    // Create a new task
    public Task createTask(String title) {
        Task task = new Task(title);
        return taskRepository.save(task);
    }
    
    // Toggle task completion
    public Task toggleTask(String id) {
        Task task = taskRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Task not found with id: " + id));
        task.setCompleted(!task.getCompleted());
        return taskRepository.save(task);
    }
    
    // Delete a task
    public void deleteTask(String id) {
        taskRepository.deleteById(id);
    }
    
    // Clear completed tasks
    public void clearCompleted() {
        List<Task> completedTasks = taskRepository.findByCompleted(true);
        taskRepository.deleteAll(completedTasks);
    }
    
    // Get tasks by completion status
    public List<Task> getTasksByStatus(Boolean completed) {
        return taskRepository.findByCompleted(completed);
    }
}
