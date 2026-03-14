package se.lexicon.workout_tracker_api.dto;


import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ExerciseDTO {
    private String name;
    private String muscleGroup;
    private String description;
}