package se.lexicon.workout_tracker_api.service;

import se.lexicon.workout_tracker_api.dto.WorkoutExerciseDTO;
import se.lexicon.workout_tracker_api.entity.Exercise;
import se.lexicon.workout_tracker_api.entity.WorkoutExercise;
import se.lexicon.workout_tracker_api.entity.WorkoutSession;
import se.lexicon.workout_tracker_api.repository.ExerciseRepository;
import se.lexicon.workout_tracker_api.repository.WorkoutExerciseRepository;
import se.lexicon.workout_tracker_api.repository.WorkoutSessionRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WorkoutExerciseService {

    @Autowired
    private WorkoutExerciseRepository workoutExerciseRepository;

    @Autowired
    private WorkoutSessionRepository sessionRepository;

    @Autowired
    private ExerciseRepository exerciseRepository;

    public WorkoutExercise addExerciseToSession(Long sessionId, WorkoutExerciseDTO dto) {
        WorkoutSession session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new RuntimeException("Session not found with id: " + sessionId));

        Exercise exercise = exerciseRepository.findById(dto.getExerciseId())
                .orElseThrow(() -> new RuntimeException("Exercise not found with id: " + dto.getExerciseId()));

        WorkoutExercise workoutExercise = WorkoutExercise.builder()
                .session(session)
                .exercise(exercise)
                .sets(dto.getSets())
                .reps(dto.getReps())
                .weightKg(dto.getWeightKg())
                .build();
        return workoutExerciseRepository.save(workoutExercise);
    }

    public List<WorkoutExercise> getExercisesBySession(Long sessionId) {
        return workoutExerciseRepository.findBySessionId(sessionId);
    }

    public void deleteWorkoutExercise(Long id) {
        workoutExerciseRepository.deleteById(id);
    }
}