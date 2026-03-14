package se.lexicon.workout_tracker_api.repository;

import se.lexicon.workout_tracker_api.entity.WorkoutExercise;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface WorkoutExerciseRepository extends JpaRepository<WorkoutExercise, Long> {
    List<WorkoutExercise> findBySessionId(Long sessionId);
}