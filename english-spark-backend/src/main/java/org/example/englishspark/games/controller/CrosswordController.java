package org.example.englishspark.games.controller;

import lombok.RequiredArgsConstructor;
import org.example.englishspark.games.model.CrosswordPuzzle;
import org.example.englishspark.games.service.CrosswordService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/games/crossword")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class CrosswordController {

 private final CrosswordService crosswordService;

 @GetMapping("/puzzle/{difficulty}")
 public ResponseEntity<?> getPuzzle(@PathVariable String difficulty) {
  try {
   CrosswordPuzzle.Difficulty diff = CrosswordPuzzle.Difficulty.valueOf(difficulty.toUpperCase());
   return ResponseEntity.ok(crosswordService.getRandomPuzzle(diff));
  } catch (IllegalArgumentException e) {
   return ResponseEntity.badRequest().body("Invalid difficulty level");
  } catch (Exception e) {
   e.printStackTrace();
   return ResponseEntity.internalServerError().body("Error: " + e.getMessage());
  }
 }
}
