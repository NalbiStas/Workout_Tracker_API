package se.lexicon.workout_tracker_api.service;

import se.lexicon.workout_tracker_api.dto.WorkoutSessionDTO;
import se.lexicon.workout_tracker_api.entity.User;
import se.lexicon.workout_tracker_api.entity.WorkoutSession;
import se.lexicon.workout_tracker_api.repository.UserRepository;
import se.lexicon.workout_tracker_api.repository.WorkoutSessionRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
public class WorkoutSessionService {

    @Autowired
    private WorkoutSessionRepository sessionRepository;

    @Autowired
    private UserRepository userRepository;

    public WorkoutSession createSession(WorkoutSessionDTO dto) {
        User user = userRepository.findById(dto.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found with id: " + dto.getUserId()));

        WorkoutSession session = WorkoutSession.builder()
                .date(dto.getDate())
                .notes(dto.getNotes())
                .user(user)
                .build();
        return sessionRepository.save(session);
    }

    public List<WorkoutSession> getSessionsByUser(Long userId) {
        return sessionRepository.findByUserId(userId);
    }

    public WorkoutSession getSessionById(Long id) {
        return sessionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Session not found with id: " + id));
    }

    public void deleteSession(Long id) {
        sessionRepository.deleteById(id);
    }
}