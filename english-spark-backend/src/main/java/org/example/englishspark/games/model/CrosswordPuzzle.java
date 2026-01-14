package org.example.englishspark.games.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "crossword_puzzles")
@Data
public class CrosswordPuzzle {

 @Id
 @GeneratedValue(strategy = GenerationType.IDENTITY)
 private Long id;

 @Column(nullable = false)
 private String title;

 @Enumerated(EnumType.STRING)
 private Difficulty difficulty;

 @Column(columnDefinition = "TEXT", nullable = false)
 private String puzzleData; // JSON string containing grid, clues, and answers

 public enum Difficulty {
  EASY, MEDIUM, HARD
 }
}
