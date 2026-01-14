package org.example.englishspark.games.model;

import jakarta.persistence.*;
import lombok.Data;
import org.example.englishspark.user.model.english_spark_users; // Correct import
import java.time.LocalDateTime;

@Entity
@Table(name = "player_stats")
@Data
public class PlayerStats {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "user_id", referencedColumnName = "id")
    private english_spark_users user;

    @Column(name = "total_games_played")
    private int totalGamesPlayed = 0;

    @Column(name = "total_score")
    private int totalScore = 0;

    @Column(name = "hangman_wins")
    private int hangmanWins = 0;

    @Column(name = "total_play_time")
    private int totalPlayTime = 0;

    @Column(name = "highest_score")
    private int highestScore = 0;

    @Column(name = "last_played")
    private LocalDateTime lastPlayed;
}