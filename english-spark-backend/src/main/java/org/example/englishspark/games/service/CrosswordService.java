package org.example.englishspark.games.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import org.example.englishspark.games.model.CrosswordPuzzle;
import org.example.englishspark.games.model.HangmanWord;
import org.example.englishspark.games.repository.CrosswordPuzzleRepository;
import org.example.englishspark.games.repository.HangmanWordRepository;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CrosswordService {

  private final CrosswordPuzzleRepository crosswordPuzzleRepository;
  private final HangmanWordRepository hangmanWordRepository;
  private final ObjectMapper objectMapper = new ObjectMapper();
  private final Random random = new Random();

  public CrosswordPuzzle getRandomPuzzle(CrosswordPuzzle.Difficulty difficulty) {
    // Try to generate a fresh puzzle
    try {
      return generatePuzzle(difficulty);
    } catch (Exception e) {
      e.printStackTrace(); // Log error but fallback to DB
      List<CrosswordPuzzle> puzzles = crosswordPuzzleRepository.findByDifficulty(difficulty);
      if (!puzzles.isEmpty()) {
        return puzzles.get(random.nextInt(puzzles.size()));
      }
      throw new RuntimeException("No puzzles available");
    }
  }

  private CrosswordPuzzle generatePuzzle(CrosswordPuzzle.Difficulty difficulty) {
    // Map Crossword difficulty to Hangman difficulty if possible, or just fetch all
    List<HangmanWord> allWords = hangmanWordRepository.findAll();
    Collections.shuffle(allWords);

    // Select a subset of words (e.g., 6-10 words) - FILTER out words > 12 chars
    List<HangmanWord> selectedWords = allWords.stream()
        .filter(w -> w.getWord().length() <= 12)
        .limit(10)
        .collect(Collectors.toList());

    if (selectedWords.isEmpty()) {
      throw new RuntimeException("No suitable words in database");
    }

    // Generate Grid - 12x12
    CrosswordGrid grid = new CrosswordGrid(12, 12);
    List<PlacedWord> placedWords = grid.placeWords(selectedWords);

    if (placedWords.isEmpty()) {
      throw new RuntimeException("Failed to generate grid");
    }

    // Convert to JSON
    String json = convertToJson(grid, placedWords);

    CrosswordPuzzle puzzle = new CrosswordPuzzle();
    puzzle.setTitle("Daily Puzzle " + System.currentTimeMillis());
    puzzle.setDifficulty(difficulty);
    puzzle.setPuzzleData(json);

    return puzzle;
  }

  private String convertToJson(CrosswordGrid grid, List<PlacedWord> placedWords) {
    ObjectNode root = objectMapper.createObjectNode();
    root.put("width", grid.width);
    root.put("height", grid.height);

    ArrayNode cells = root.putArray("cells");
    ObjectNode clues = root.putObject("clues");
    ObjectNode acrossClues = clues.putObject("across");
    ObjectNode downClues = clues.putObject("down");

    // We need to number the words based on their starting position (reading order:
    // top-left to bottom-right)
    placedWords.sort(Comparator.comparingInt((PlacedWord w) -> w.row).thenComparingInt(w -> w.col));

    // Map position to clue number to handle shared start cells
    Map<String, Integer> posToNumber = new HashMap<>();
    int clueCounter = 1;

    for (PlacedWord pw : placedWords) {
      String key = pw.row + "," + pw.col;
      int number;
      if (posToNumber.containsKey(key)) {
        number = posToNumber.get(key);
      } else {
        number = clueCounter++;
        posToNumber.put(key, number);
      }

      // Add clue
      if (pw.isVertical) {
        downClues.put(String.valueOf(number), pw.hint);
      } else {
        acrossClues.put(String.valueOf(number), pw.hint);
      }
    }

    // Re-iterate grid to output cells exactly as frontend expects
    for (int r = 0; r < grid.height; r++) {
      for (int c = 0; c < grid.width; c++) {
        if (grid.cells[r][c] != '\0') {
          ObjectNode cell = cells.addObject();
          cell.put("row", r);
          cell.put("col", c);
          cell.put("char", String.valueOf(grid.cells[r][c]));

          String key = r + "," + c;
          if (posToNumber.containsKey(key)) {
            cell.put("clueNumber", posToNumber.get(key));
          }
        }
      }
    }

    return root.toString();
  }

  @PostConstruct
  public void init() {
    if (hangmanWordRepository.count() < 10) {
      addWord("PROGRAMMING", "Writing code", "TECH", HangmanWord.Difficulty.HARD);
      addWord("COMPUTER", "Electronic device", "TECH", HangmanWord.Difficulty.MEDIUM);
      addWord("JAVA", "A programming language like this backend", "TECH", HangmanWord.Difficulty.MEDIUM);
      addWord("REACT", "Frontend library", "TECH", HangmanWord.Difficulty.MEDIUM);
      addWord("SPRING", "Backend framework", "TECH", HangmanWord.Difficulty.HARD);
      addWord("ALGORITHM", "Step-by-step procedure", "TECH", HangmanWord.Difficulty.HARD);
      addWord("DATABASE", "Organized collection of data", "TECH", HangmanWord.Difficulty.MEDIUM);
      addWord("NETWORK", "Connected computers", "TECH", HangmanWord.Difficulty.MEDIUM);
      addWord("INTERNET", "Global network", "TECH", HangmanWord.Difficulty.EASY);
      addWord("BROWSER", "Tool to view websites", "TECH", HangmanWord.Difficulty.EASY);
      addWord("SERVER", "Computer that provides data", "TECH", HangmanWord.Difficulty.MEDIUM);
      addWord("CLIENT", "Computer that requests data", "TECH", HangmanWord.Difficulty.MEDIUM);
      addWord("DEBUG", "Fixing errors", "TECH", HangmanWord.Difficulty.MEDIUM);
      addWord("MEMORY", "Storage", "TECH", HangmanWord.Difficulty.EASY);
      addWord("CODE", "Instructions for computer", "TECH", HangmanWord.Difficulty.EASY);
      addWord("API", "Interface for software", "TECH", HangmanWord.Difficulty.MEDIUM);
      addWord("JSON", "Data format", "TECH", HangmanWord.Difficulty.MEDIUM);
      addWord("HTML", "Web structure", "TECH", HangmanWord.Difficulty.EASY);
      addWord("CSS", "Web styling", "TECH", HangmanWord.Difficulty.EASY);
      addWord("LOOP", "Repeating code block", "TECH", HangmanWord.Difficulty.EASY);
    }
  }

  private void addWord(String word, String hint, String category, HangmanWord.Difficulty difficulty) {
    if (!hangmanWordRepository.existsByWord(word)) {
      HangmanWord hw = new HangmanWord();
      hw.setWord(word);
      hw.setHint(hint);
      hw.setCategory(category);
      hw.setDifficulty(difficulty);
      hangmanWordRepository.save(hw);
    }
  }

  // --- Helper Classes ---

  private static class CrosswordGrid {
    int width, height;
    char[][] cells;

    CrosswordGrid(int width, int height) {
      this.width = width;
      this.height = height;
      this.cells = new char[height][width];
    }

    List<PlacedWord> placeWords(List<HangmanWord> words) {
      List<PlacedWord> placed = new ArrayList<>();
      // Place first word in center
      if (!words.isEmpty()) {
        HangmanWord first = words.get(0);
        int r = height / 2;
        int c = (width - first.getWord().length()) / 2;

        // IMPORTANT: Check bounds for first word too!
        if (canPlace(first.getWord(), r, c, false)) {
          place(first, r, c, false);
          placed.add(new PlacedWord(first, r, c, false));
        }
      }

      // Try to place others
      for (int i = 1; i < words.size(); i++) {
        HangmanWord word = words.get(i);
        boolean placedWord = false;

        int currentPlacedCount = placed.size();
        for (int j = 0; j < currentPlacedCount; j++) {
          if (placedWord)
            break;
          PlacedWord existing = placed.get(j);

          String w1 = existing.word;
          String w2 = word.getWord();

          for (int idx1 = 0; idx1 < w1.length(); idx1++) {
            for (int idx2 = 0; idx2 < w2.length(); idx2++) {
              if (w1.charAt(idx1) == w2.charAt(idx2)) {
                int intersectR = existing.row + (existing.isVertical ? idx1 : 0);
                int intersectC = existing.col + (existing.isVertical ? 0 : idx1);

                boolean newVertical = !existing.isVertical;
                int startR = intersectR - (newVertical ? idx2 : 0);
                int startC = intersectC - (newVertical ? 0 : idx2);

                if (canPlace(word.getWord(), startR, startC, newVertical)) {
                  place(word, startR, startC, newVertical);
                  placed.add(new PlacedWord(word, startR, startC, newVertical));
                  placedWord = true;
                  break;
                }
              }
            }
            if (placedWord)
              break;
          }
        }
      }
      return placed;
    }

    boolean canPlace(String word, int row, int col, boolean isVertical) {
      if (row < 0 || col < 0)
        return false;

      if (isVertical) {
        if (col >= width)
          return false;
        if (row + word.length() > height)
          return false;
      } else {
        if (row >= height)
          return false;
        if (col + word.length() > width)
          return false;
      }

      for (int i = 0; i < word.length(); i++) {
        int r = row + (isVertical ? i : 0);
        int c = col + (isVertical ? 0 : i);

        char existing = cells[r][c];
        if (existing != '\0' && existing != word.charAt(i))
          return false;
      }
      return true;
    }

    boolean place(HangmanWord hw, int row, int col, boolean isVertical) {
      String w = hw.getWord();
      for (int i = 0; i < w.length(); i++) {
        int r = row + (isVertical ? i : 0);
        int c = col + (isVertical ? 0 : i);
        cells[r][c] = w.charAt(i);
      }
      return true;
    }
  }

  private static class PlacedWord {
    String word;
    String hint;
    int row, col;
    boolean isVertical;

    PlacedWord(HangmanWord hw, int row, int col, boolean isVertical) {
      this.word = hw.getWord();
      this.hint = hw.getHint();
      this.row = row;
      this.col = col;
      this.isVertical = isVertical;
    }
  }
}
