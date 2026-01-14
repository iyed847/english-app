package org.example.englishspark.games.dto;

import lombok.Data;

@Data
public class HangmanWordDTO {
    private Long id;
    private String word;
    private String hint;
    private String category;
    private String difficulty;
    private int wordLength;
}