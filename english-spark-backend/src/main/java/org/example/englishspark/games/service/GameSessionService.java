package org.example.englishspark.games.service;

import lombok.RequiredArgsConstructor;
import org.example.englishspark.games.dto.GameSessionDTO;
import org.example.englishspark.games.model.GameSession;
import org.example.englishspark.games.repository.GameSessionRepository;
import org.example.englishspark.user.model.english_spark_users;
import org.example.englishspark.user.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class GameSessionService {

    private final GameSessionRepository gameSessionRepository;
    private final UserRepository userRepository;

    @Transactional
    public GameSession startSession(Long userId, String gameType) {
        english_spark_users user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // End any existing session for this game type
        gameSessionRepository.findByUserAndGameTypeAndSessionEndIsNull(user, gameType)
                .ifPresent(session -> {
                    session.setSessionEnd(LocalDateTime.now());
                    gameSessionRepository.save(session);
                });

        GameSession session = new GameSession();
        session.setUser(user);
        session.setGameType(gameType);
        session.setSessionStart(LocalDateTime.now());

        return gameSessionRepository.save(session);
    }

    @Transactional
    public void endSession(Long userId, String gameType, int score, int gamesPlayed, int timePlayed) {
        english_spark_users user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        GameSession session = gameSessionRepository
                .findByUserAndGameTypeAndSessionEndIsNull(user, gameType)
                .orElseGet(() -> {
                    GameSession newSession = new GameSession();
                    newSession.setUser(user);
                    newSession.setGameType(gameType);
                    newSession.setSessionStart(LocalDateTime.now().minusSeconds(timePlayed));
                    return newSession;
                });

        session.setTotalScore(session.getTotalScore() + score);
        session.setTotalGamesPlayed(session.getTotalGamesPlayed() + gamesPlayed);
        session.setTotalGamesWon(session.getTotalGamesWon() + gamesPlayed); // Assuming all completed are won
        session.setTotalTimePlayed(session.getTotalTimePlayed() + timePlayed);
        session.setSessionEnd(LocalDateTime.now());

        gameSessionRepository.save(session);
    }

    public List<GameSessionDTO> getUserSessions(Long userId) {
        english_spark_users user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return gameSessionRepository.findByUser(user).stream()
                .map(this::convertToDTO)
                .toList();
    }

    private GameSessionDTO convertToDTO(GameSession session) {
        GameSessionDTO dto = new GameSessionDTO();
        dto.setId(session.getId());
        dto.setUserId(session.getUser().getId());

        // Use numTel instead of username if you don't have username field
        // If you want to display user identifier, use numTel or create a username field
        dto.setGameType(session.getGameType());
        dto.setTotalScore(session.getTotalScore());
        dto.setTotalGamesPlayed(session.getTotalGamesPlayed());
        dto.setTotalGamesWon(session.getTotalGamesWon());
        dto.setTotalTimePlayed(session.getTotalTimePlayed());
        dto.setSessionStart(session.getSessionStart());
        dto.setSessionEnd(session.getSessionEnd());

        if (session.getTotalGamesPlayed() > 0) {
            dto.setWinRate((double) session.getTotalGamesWon() / session.getTotalGamesPlayed() * 100);
            dto.setAverageScore(session.getTotalScore() / session.getTotalGamesPlayed());
        }

        return dto;
    }
}