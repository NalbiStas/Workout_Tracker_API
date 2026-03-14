package se.lexicon.workout_tracker_api.dto;


import lombok.*;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WorkoutSessionDTO {
    private LocalDate date;
    private String notes;
    private Long userId;
}