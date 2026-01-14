package org.example.englishspark.games.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class GameSessionDTO {
    private Long id;
    private Long userId;
    private String gameType;
    private int totalScore;
    private int totalGamesPlayed;
    private int totalGamesWon;
    private int totalTimePlayed;
    private double winRate;
    private int averageScore;
    private LocalDateTime sessionStart;
    private LocalDateTime sessionEnd;
}