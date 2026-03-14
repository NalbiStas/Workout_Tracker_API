package se.lexicon.workout_tracker_api.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WorkoutExerciseDTO {
    private Long exerciseId;
    private int sets;
    private int reps;
    private double weightKg;
}