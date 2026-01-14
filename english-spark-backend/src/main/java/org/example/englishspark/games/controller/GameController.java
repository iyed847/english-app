package org.example.englishspark.games.controller;

import lombok.RequiredArgsConstructor;
import org.example.englishspark.games.dto.GameSessionDTO;
import org.example.englishspark.games.service.GameSessionService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/games")
@RequiredArgsConstructor
public class GameController {

    private final GameSessionService gameSessionService;

    @GetMapping("/sessions/{userId}")
    public ResponseEntity<List<GameSessionDTO>> getUserSessions(@PathVariable Long userId) {
        List<GameSessionDTO> sessions = gameSessionService.getUserSessions(userId);
        return ResponseEntity.ok(sessions);
    }

    @GetMapping("/stats/{userId}")
    public ResponseEntity<Map<String, Object>> getUserStats(@PathVariable Long userId) {
        List<GameSessionDTO> sessions = gameSessionService.getUserSessions(userId);

        int totalScore = sessions.stream().mapToInt(GameSessionDTO::getTotalScore).sum();
        int totalGames = sessions.stream().mapToInt(GameSessionDTO::getTotalGamesPlayed).sum();
        int totalTime = sessions.stream().mapToInt(GameSessionDTO::getTotalTimePlayed).sum();

        Map<String, Object> stats = Map.of(
                "totalScore", totalScore,
                "totalGames", totalGames,
                "totalTime", totalTime,
                "averageScore", totalGames > 0 ? totalScore / totalGames : 0,
                "sessions", sessions
        );

        return ResponseEntity.ok(stats);
    }
}