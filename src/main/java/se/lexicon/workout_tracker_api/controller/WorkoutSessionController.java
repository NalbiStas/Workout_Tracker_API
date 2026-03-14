package se.lexicon.workout_tracker_api.controller;

import se.lexicon.workout_tracker_api.dto.WorkoutSessionDTO;
import se.lexicon.workout_tracker_api.entity.WorkoutSession;
import se.lexicon.workout_tracker_api.service.WorkoutSessionService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@RestController
@RequestMapping("/api")
public class WorkoutSessionController {

    @Autowired
    private WorkoutSessionService sessionService;

    @PostMapping("/users/{userId}/sessions")
    public ResponseEntity<WorkoutSession> createSession(
            @PathVariable Long userId,
            @RequestBody WorkoutSessionDTO dto) {
        dto.setUserId(userId);
        return ResponseEntity.ok(sessionService.createSession(dto));
    }

    @GetMapping("/users/{userId}/sessions")
    public ResponseEntity<List<WorkoutSession>> getUserSessions(@PathVariable Long userId) {
        return ResponseEntity.ok(sessionService.getSessionsByUser(userId));
    }

    @GetMapping("/sessions/{id}")
    public ResponseEntity<WorkoutSession> getSessionById(@PathVariable Long id) {
        return ResponseEntity.ok(sessionService.getSessionById(id));
    }

    @DeleteMapping("/sessions/{id}")
    public ResponseEntity<Void> deleteSession(@PathVariable Long id) {
        sessionService.deleteSession(id);
        return ResponseEntity.noContent().build();
    }
}