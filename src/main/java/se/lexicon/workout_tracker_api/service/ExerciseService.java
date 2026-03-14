package se.lexicon.workout_tracker_api.service;


import se.lexicon.workout_tracker_api.dto.ExerciseDTO;
import se.lexicon.workout_tracker_api.entity.Exercise;
import se.lexicon.workout_tracker_api.repository.ExerciseRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExerciseService {

    @Autowired
    private ExerciseRepository exerciseRepository;

    public Exercise createExercise(ExerciseDTO dto) {
        Exercise exercise = Exercise.builder()
                .name(dto.getName())
                .muscleGroup(dto.getMuscleGroup())
                .description(dto.getDescription())
                .build();
        return exerciseRepository.save(exercise);
    }

    public List<Exercise> getAllExercises() {
        return exerciseRepository.findAll();
    }

    public List<Exercise> getExercisesByMuscleGroup(String muscleGroup) {
        return exerciseRepository.findByMuscleGroup(muscleGroup);
    }

    public Exercise getExerciseById(Long id) {
        return exerciseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Exercise not found with id: " + id));
    }

    public void deleteExercise(Long id) {
        exerciseRepository.deleteById(id);
    }
}