package se.lexicon.workout_tracker_api.controller;

import se.lexicon.workout_tracker_api.dto.WorkoutExerciseDTO;
import se.lexicon.workout_tracker_api.entity.WorkoutExercise;
import se.lexicon.workout_tracker_api.service.WorkoutExerciseService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sessions")
public class WorkoutExerciseController {

    @Autowired
    private WorkoutExerciseService workoutExerciseService;

    @PostMapping("/{sessionId}/exercises")
    public ResponseEntity<WorkoutExercise> addExercise(
            @PathVariable Long sessionId,
            @RequestBody WorkoutExerciseDTO dto) {
        return ResponseEntity.ok(workoutExerciseService.addExerciseToSession(sessionId, dto));
    }

    @GetMapping("/{sessionId}/exercises")
    public ResponseEntity<List<WorkoutExercise>> getExercisesBySession(@PathVariable Long sessionId) {
        return ResponseEntity.ok(workoutExerciseService.getExercisesBySession(sessionId));
    }

    @DeleteMapping("/exercises/{id}")
    public ResponseEntity<Void> deleteWorkoutExercise(@PathVariable Long id) {
        workoutExerciseService.deleteWorkoutExercise(id);
        return ResponseEntity.noContent().build();
    }
}