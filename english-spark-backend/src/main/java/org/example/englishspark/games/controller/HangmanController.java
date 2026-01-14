    package org.example.englishspark.games.controller;

    import lombok.RequiredArgsConstructor;
    import org.example.englishspark.games.dto.HangmanGameDTO;
    import org.example.englishspark.games.dto.GuessRequest;
    import org.example.englishspark.games.service.HangmanService;
    import org.springframework.http.ResponseEntity;
    import org.springframework.web.bind.annotation.*;

    import java.util.Map;

    @RestController
    @RequestMapping("/api/games/hangman")
    @RequiredArgsConstructor
    // REMOVE THIS LINE - It conflicts with global CORS config
    // @CrossOrigin(origins = "*")
    public class HangmanController {

        private final HangmanService hangmanService;

        @PostMapping("/start/{userId}")
        public ResponseEntity<HangmanGameDTO> startNewGame(@PathVariable Long userId) {
            HangmanGameDTO game = hangmanService.startNewGame(userId);
            return ResponseEntity.ok(game);
        }

        @GetMapping("/current/{userId}")
        public ResponseEntity<HangmanGameDTO> getCurrentGame(@PathVariable Long userId) {
            HangmanGameDTO game = hangmanService.getCurrentGame(userId);
            return ResponseEntity.ok(game);
        }

        @PostMapping("/guess/{gameId}/{userId}")
        public ResponseEntity<HangmanGameDTO> makeGuess(
                @PathVariable String gameId,
                @PathVariable Long userId,
                @RequestBody GuessRequest request) {
            HangmanGameDTO game = hangmanService.makeGuess(gameId, userId, request);
            return ResponseEntity.ok(game);
        }


        @GetMapping("/user/{userId}")
        public ResponseEntity<?> getUserGames(@PathVariable Long userId) {
            try {
                return ResponseEntity.ok(hangmanService.getUserGames(userId));
            } catch (RuntimeException e) {
                return ResponseEntity.badRequest().body(e.getMessage());
            }
        }
    }