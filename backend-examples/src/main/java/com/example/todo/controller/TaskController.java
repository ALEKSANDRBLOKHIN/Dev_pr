package com.example.todo.controller;

import com.example.todo.model.Task;
import com.example.todo.service.TaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "*") // Configure this properly for production
public class TaskController {
    
    @Autowired
    private TaskService taskService;
    
    // GET /api/tasks - Get all tasks
    @GetMapping
    public ResponseEntity<List<Task>> getAllTasks() {
        List<Task> tasks = taskService.getAllTasks();
        return ResponseEntity.ok(tasks);
    }
    
    // GET /api/tasks/{id} - Get task by ID
    @GetMapping("/{id}")
    public ResponseEntity<Task> getTaskById(@PathVariable String id) {
        return taskService.getTaskById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
    
    // POST /api/tasks - Create a new task
    @PostMapping
    public ResponseEntity<Task> createTask(@RequestBody Map<String, String> request) {
        String title = request.get("title");
        if (title == null || title.trim().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }
        Task task = taskService.createTask(title);
        return ResponseEntity.status(HttpStatus.CREATED).body(task);
    }
    
    // PATCH /api/tasks/{id}/toggle - Toggle task completion
    @PatchMapping("/{id}/toggle")
    public ResponseEntity<Task> toggleTask(@PathVariable String id) {
        try {
            Task task = taskService.toggleTask(id);
            return ResponseEntity.ok(task);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
    
    // DELETE /api/tasks/{id} - Delete a task
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable String id) {
        taskService.deleteTask(id);
        return ResponseEntity.noContent().build();
    }
    
    // DELETE /api/tasks/completed - Clear all completed tasks
    @DeleteMapping("/completed")
    public ResponseEntity<Void> clearCompleted() {
        taskService.clearCompleted();
        return ResponseEntity.noContent().build();
    }
    
    // GET /api/tasks/filter/{status} - Get tasks by status
    @GetMapping("/filter/{status}")
    public ResponseEntity<List<Task>> getTasksByStatus(@PathVariable String status) {
        if ("active".equals(status)) {
            return ResponseEntity.ok(taskService.getTasksByStatus(false));
        } else if ("completed".equals(status)) {
            return ResponseEntity.ok(taskService.getTasksByStatus(true));
        }
        return ResponseEntity.ok(taskService.getAllTasks());
    }
}
