package org.example.englishspark.games.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.example.englishspark.user.model.english_spark_users;
import org.hibernate.query.internal.SimpleQueryOptions;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;


@Entity
@Table(name = "hangman_games")
@Data
@NoArgsConstructor
public class HangmanGame {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @ManyToOne
    @JoinColumn(name = "user_id", referencedColumnName = "id")
    private english_spark_users user;

    @ManyToOne
    @JoinColumn(name = "word_id")
    private HangmanWord currentWord;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(
            name = "hangman_guessed_letters",
            joinColumns = @JoinColumn(name = "game_id")
    )
    @Column(name = "letter")
    private List<String> guessedLetters = new ArrayList<>();

    @Column(name = "wrong_guesses")
    private Integer wrongGuesses = 0;

    private Integer score = 0;

    @Column(name = "start_time")
    private LocalDateTime startTime;

    @Column(name = "duration")
    private Integer duration;

    @Column(name = "current_word_index")
    private Integer currentWordIndex = 0;

    @Column(name = "games_completed")
    private Integer gamesCompleted = 0;

    @Enumerated(EnumType.STRING)
    @Column(name = "game_status")
    private GameStatus gameStatus = GameStatus.PLAYING;

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "updated_at")
    private LocalDateTime updatedAt = LocalDateTime.now();

    public enum GameStatus {
        PLAYING, WON, LOST, FINISHED
    }

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (guessedLetters == null) {
            guessedLetters = new ArrayList<>();
        }
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
        if (guessedLetters == null) {
            guessedLetters = new ArrayList<>();
        }
    }

    // Ensure list is always mutable
    public List<String> getGuessedLetters() {
        if (guessedLetters == null) {
            guessedLetters = new ArrayList<>();
        }
        return guessedLetters;
    }

    public void setGuessedLetters(List<String> guessedLetters) {
        if (guessedLetters == null) {
            this.guessedLetters = new ArrayList<>();
        } else {
            // Create a new mutable ArrayList from the provided list
            this.guessedLetters = new ArrayList<>(guessedLetters);
        }
    }
}