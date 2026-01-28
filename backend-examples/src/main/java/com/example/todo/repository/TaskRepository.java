package com.example.todo.repository;

import com.example.todo.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TaskRepository extends JpaRepository<Task, String> {
    
    // Find all tasks ordered by creation date
    List<Task> findAllByOrderByCreatedAtDesc();
    
    // Find tasks by completion status
    List<Task> findByCompleted(Boolean completed);
    
    // Count completed tasks
    long countByCompleted(Boolean completed);
}
