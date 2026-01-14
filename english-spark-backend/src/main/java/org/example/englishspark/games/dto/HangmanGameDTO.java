package org.example.englishspark.games.dto;

import lombok.Data;
import java.util.List;

@Data
public class HangmanGameDTO {
    private String id;
    private Long userId;
    private String userName;
    private String userIdentifier; // Add this field
    private HangmanWordDTO currentWord;
    private List<String> guessedLetters;
    private int wrongGuesses;
    private int score;
    private int timeLeft;
    private int currentWordIndex;
    private int gamesCompleted;
    private String gameStatus;
    private int maxWrongGuesses = 5;
    private int lives;
    private String wordDisplay;
    private boolean wordComplete;
    private int progressPercentage;
}