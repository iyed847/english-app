package org.example.englishspark.games.model;

import jakarta.persistence.*;
import lombok.Data;
import org.example.englishspark.user.model.english_spark_users;

import java.time.LocalDateTime;

@Entity
@Table(name = "game_sessions")
@Data
public class GameSession {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id", referencedColumnName = "id")
    private english_spark_users user;

    @Column(name = "game_type", nullable = false)
    private String gameType;

    @Column(name = "total_score")
    private int totalScore = 0;

    @Column(name = "total_games_played")
    private int totalGamesPlayed = 0;

    @Column(name = "total_games_won")
    private int totalGamesWon = 0;

    @Column(name = "total_time_played")
    private int totalTimePlayed = 0;

    @Column(name = "session_start")
    private LocalDateTime sessionStart = LocalDateTime.now();

    @Column(name = "session_end")
    private LocalDateTime sessionEnd;
}