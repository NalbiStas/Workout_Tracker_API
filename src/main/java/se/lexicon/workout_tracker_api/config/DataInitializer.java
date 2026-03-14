package se.lexicon.workout_tracker_api.config;


import se.lexicon.workout_tracker_api.entity.Exercise;
import se.lexicon.workout_tracker_api.entity.User;
import se.lexicon.workout_tracker_api.repository.ExerciseRepository;
import se.lexicon.workout_tracker_api.repository.UserRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initData(UserRepository userRepository,
                               ExerciseRepository exerciseRepository) {
        return args -> {

            // Only seed if tables are empty
            if (userRepository.count() == 0) {
                userRepository.save(User.builder()
                        .name("John Doe")
                        .email("john@example.com")
                        .build());

                userRepository.save(User.builder()
                        .name("Jane Smith")
                        .email("jane@example.com")
                        .build());

                System.out.println("✅ Users seeded!");
            }

            if (exerciseRepository.count() == 0) {
                exerciseRepository.save(Exercise.builder()
                        .name("Bench Press")
                        .muscleGroup("Chest")
                        .description("Barbell bench press")
                        .build());

                exerciseRepository.save(Exercise.builder()
                        .name("Squat")
                        .muscleGroup("Legs")
                        .description("Barbell back squat")
                        .build());

                exerciseRepository.save(Exercise.builder()
                        .name("Pull Up")
                        .muscleGroup("Back")
                        .description("Bodyweight pull up")
                        .build());

                exerciseRepository.save(Exercise.builder()
                        .name("Overhead Press")
                        .muscleGroup("Shoulders")
                        .description("Barbell overhead press")
                        .build());

                System.out.println("✅ Exercises seeded!");
            }
        };
    }
}