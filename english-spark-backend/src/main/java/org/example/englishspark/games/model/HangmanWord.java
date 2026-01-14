package org.example.englishspark.games.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "hangman_words")
@Data
public class HangmanWord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String word;

    @Column(nullable = false)
    private String hint;

    @Column(nullable = false)
    private String category;

    @Enumerated(EnumType.STRING)
    private Difficulty difficulty = Difficulty.MEDIUM;

    @Column(name = "word_length")
    private int wordLength;

    @PrePersist
    @PreUpdate
    protected void calculateWordLength() {
        if (word != null) {
            this.wordLength = word.length();
        }
    }

    public enum Difficulty {
        EASY, MEDIUM, HARD
    }
}