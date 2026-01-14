package org.example.englishspark.games.service;

import lombok.RequiredArgsConstructor;
import org.example.englishspark.games.dto.GuessRequest;
import org.example.englishspark.games.dto.HangmanGameDTO;
import org.example.englishspark.games.dto.HangmanWordDTO;
import org.example.englishspark.games.model.HangmanGame;
import org.example.englishspark.games.model.HangmanWord;
import org.example.englishspark.games.repository.HangmanGameRepository;
import org.example.englishspark.games.repository.HangmanWordRepository;
import org.example.englishspark.user.model.english_spark_users;
import org.example.englishspark.user.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.*;

@Service
@RequiredArgsConstructor
public class HangmanService {

    private final HangmanGameRepository hangmanGameRepository;
    private final HangmanWordRepository hangmanWordRepository;
    private final UserRepository userRepository;
    private final GameSessionService gameSessionService;

    @Value("${game.hangman.max-wrong-guesses:5}")
    private int maxWrongGuesses;

    @Value("${game.hangman.initial-time-seconds:300}")
    private int initialTime;

    @Value("${game.hangman.base-score:50}")
    private int baseScore;

    @Value("${game.hangman.time-bonus-divisor:10}")
    private int timeBonusDivisor;

    @Value("${game.hangman.life-bonus-multiplier:5}")
    private int lifeBonusMultiplier;

    private List<HangmanWord> allWordsCache;


    private List<HangmanWord> getAllHangmanWords() {
        if (allWordsCache == null || allWordsCache.isEmpty()) {
            allWordsCache = hangmanWordRepository.findAll();
        }
        return allWordsCache;
    }

    @Transactional
    public HangmanGameDTO startNewGame(Long userId) {
        english_spark_users user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<HangmanWord> words = getAllHangmanWords();
        if (words.isEmpty()) {
            initializeDefaultWords();
            words = getAllHangmanWords();
        }

        HangmanGame game = new HangmanGame();
        game.setUser(user);
        game.setCurrentWord(words.get(0));

        // Ensure mutable list
        game.setGuessedLetters(new ArrayList<>());

        game.setWrongGuesses(0);
        game.setScore(0);
        game.setStartTime(LocalDateTime.now());
        game.setDuration(initialTime);
        game.setCurrentWordIndex(0);
        game.setGamesCompleted(0);
        game.setGameStatus(HangmanGame.GameStatus.PLAYING);

        game = hangmanGameRepository.save(game);

        // Start game session
        gameSessionService.startSession(userId, "HANGMAN");

        return convertToDTO(game);
    }

    @Transactional
    public HangmanGameDTO makeGuess(String gameId, Long userId, GuessRequest request) {
        english_spark_users user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        HangmanGame game = hangmanGameRepository.findByIdAndUser(gameId, user)
                .orElseThrow(() -> new RuntimeException("Game not found"));

        // Time validation
        long elapsed = Duration.between(game.getStartTime(), LocalDateTime.now()).getSeconds();
        if (elapsed >= game.getDuration()) {
            game.setGameStatus(HangmanGame.GameStatus.FINISHED);
            hangmanGameRepository.save(game);
            throw new IllegalStateException("Game time has expired");
        }

        if (game.getGameStatus() != HangmanGame.GameStatus.PLAYING) {
            throw new IllegalStateException("Game is not in playing state");
        }

        String letter = request.getLetter().toUpperCase();

        // Check if letter already guessed
        if (game.getGuessedLetters().contains(letter)) {
            throw new IllegalArgumentException("Letter already guessed");
        }

        // Get current guessed letters and create a new mutable list
        List<String> currentGuessedLetters = game.getGuessedLetters();
        List<String> newGuessedLetters = new ArrayList<>(currentGuessedLetters);
        newGuessedLetters.add(letter);

        // Set the new mutable list back
        game.setGuessedLetters(newGuessedLetters);

        // Check if wrong guess
        if (!game.getCurrentWord().getWord().contains(letter)) {
            game.setWrongGuesses(game.getWrongGuesses() + 1);
        }

        // Update game state
        updateGameState(game);

        // Save the game
        hangmanGameRepository.save(game);

        return convertToDTO(game);
    }

    private void updateGameState(HangmanGame game) {
        String currentWord = game.getCurrentWord().getWord();
        List<String> guessedLetters = game.getGuessedLetters();

        // Check if word is complete
        boolean isWordComplete = currentWord.chars()
                .mapToObj(c -> String.valueOf((char) c))
                .allMatch(guessedLetters::contains);

        if (isWordComplete) {
            calculateScore(game, true);
            game.setGameStatus(HangmanGame.GameStatus.WON);
            handleWordCompletion(game);
        } else if (game.getWrongGuesses() >= maxWrongGuesses) {
            game.setGameStatus(HangmanGame.GameStatus.LOST);
            handleWordCompletion(game);
        }
    }

    private void handleWordCompletion(HangmanGame game) {
        game.setGamesCompleted(game.getGamesCompleted() + 1);

        List<HangmanWord> allWords = getAllHangmanWords();
        int nextIndex = game.getCurrentWordIndex() + 1;

        if (nextIndex < allWords.size()) {
            game.setCurrentWordIndex(nextIndex);
            game.setCurrentWord(allWords.get(nextIndex));

            // Reset with mutable empty list
            game.setGuessedLetters(new ArrayList<>());
            game.setWrongGuesses(0);
            game.setGameStatus(HangmanGame.GameStatus.PLAYING);
        } else {
            game.setGameStatus(HangmanGame.GameStatus.FINISHED);

            long timePlayed = Duration.between(game.getStartTime(), LocalDateTime.now()).getSeconds();

            // Update game session stats
            gameSessionService.endSession(
                    game.getUser().getId(),
                    "HANGMAN",
                    game.getScore(),
                    game.getGamesCompleted(),
                    (int) Math.min(timePlayed, game.getDuration())
            );
        }
    }

    private void calculateScore(HangmanGame game, boolean won) {
        if (!won) return;

        long elapsed = Duration.between(game.getStartTime(), LocalDateTime.now()).getSeconds();
        int timeLeft = (int) (game.getDuration() - elapsed);

        int timeBonus = Math.max(0, timeLeft) / timeBonusDivisor;
        int livesBonus = (maxWrongGuesses - game.getWrongGuesses()) * lifeBonusMultiplier;
        int wordScore = baseScore + timeBonus + livesBonus;

        game.setScore(game.getScore() + wordScore);
    }

    public HangmanGameDTO getCurrentGame(Long userId) {
        english_spark_users user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Optional<HangmanGame> activeGameOpt = hangmanGameRepository
                .findFirstByUserAndGameStatusNotOrderByCreatedAtDesc(user, HangmanGame.GameStatus.FINISHED);

        if (activeGameOpt.isPresent()) {
            HangmanGame game = activeGameOpt.get();

            // Check if startTime is null
            if (game.getStartTime() == null) {
                // If startTime is null, set it to now and save
                game.setStartTime(LocalDateTime.now());
                game.setDuration(initialTime); // Set default duration
                hangmanGameRepository.save(game);
            } else {
                // Only check elapsed time if startTime is not null
                long elapsed = Duration.between(game.getStartTime(), LocalDateTime.now()).getSeconds();

                if (elapsed >= game.getDuration() && game.getGameStatus() == HangmanGame.GameStatus.PLAYING) {
                    game.setGameStatus(HangmanGame.GameStatus.FINISHED);
                    hangmanGameRepository.save(game);
                    // The game just expired, so start a new one for the user
                    return startNewGame(userId);
                }
            }
            return convertToDTO(game);
        }

        return startNewGame(userId);
    }

    public List<HangmanGameDTO> getUserGames(Long userId) {
        english_spark_users user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return hangmanGameRepository.findByUserWithDetails(user).stream()
                .map(this::convertToDTO)
                .toList();
    }

    private HangmanGameDTO convertToDTO(HangmanGame game) {
        HangmanGameDTO dto = new HangmanGameDTO();
        dto.setId(game.getId());
        dto.setUserId(game.getUser().getId());
        dto.setUserIdentifier(game.getUser().getNumTel());

        if (game.getCurrentWord() != null) {
            HangmanWordDTO wordDTO = new HangmanWordDTO();
            wordDTO.setId(game.getCurrentWord().getId());
            wordDTO.setWord(game.getCurrentWord().getWord());
            wordDTO.setHint(game.getCurrentWord().getHint());
            wordDTO.setCategory(game.getCurrentWord().getCategory());
            wordDTO.setDifficulty(game.getCurrentWord().getDifficulty().name());
            wordDTO.setWordLength(game.getCurrentWord().getWordLength());
            dto.setCurrentWord(wordDTO);
        }

        dto.setGuessedLetters(new ArrayList<>(game.getGuessedLetters()));
        dto.setWrongGuesses(game.getWrongGuesses());
        dto.setScore(game.getScore());

        long elapsed = Duration.between(game.getStartTime(), LocalDateTime.now()).getSeconds();
        int timeLeft = (int) (game.getDuration() - elapsed);
        dto.setTimeLeft(Math.max(0, timeLeft));

        dto.setCurrentWordIndex(game.getCurrentWordIndex());
        dto.setGamesCompleted(game.getGamesCompleted());
        dto.setGameStatus(game.getGameStatus().name());
        dto.setLives(maxWrongGuesses - game.getWrongGuesses());

        // Calculate word display
        if (game.getCurrentWord() != null) {
            String wordDisplay = game.getCurrentWord().getWord().chars()
                    .mapToObj(c -> String.valueOf((char) c))
                    .map(letter -> game.getGuessedLetters().contains(letter) ? letter : "_")
                    .reduce((a, b) -> a + " " + b)
                    .orElse("");
            dto.setWordDisplay(wordDisplay);

            // Calculate progress percentage
            long guessedLettersInWord = game.getCurrentWord().getWord().chars()
                    .mapToObj(c -> String.valueOf((char) c))
                    .filter(game.getGuessedLetters()::contains)
                    .distinct()
                    .count();

            long totalUniqueLetters = game.getCurrentWord().getWord().chars()
                    .mapToObj(c -> String.valueOf((char) c))
                    .distinct()
                    .count();

            int progress = totalUniqueLetters > 0 ?
                    (int) ((guessedLettersInWord * 100) / totalUniqueLetters) : 0;
            dto.setProgressPercentage(progress);

            dto.setWordComplete(game.getCurrentWord().getWord().chars()
                    .mapToObj(c -> String.valueOf((char) c))
                    .allMatch(game.getGuessedLetters()::contains));
        }

        return dto;
    }

    private void initializeDefaultWords() {
        List<HangmanWord> defaultWords = List.of(
                createWord("EDUCATION", "Process of learning and teaching", "Learning", HangmanWord.Difficulty.MEDIUM),
                createWord("KNOWLEDGE", "Information and understanding", "Learning", HangmanWord.Difficulty.MEDIUM),
                createWord("COMMUNICATION", "Exchange of information", "Language", HangmanWord.Difficulty.HARD),
                createWord("VOCABULARY", "Collection of words", "Language", HangmanWord.Difficulty.MEDIUM),
                createWord("PRONUNCIATION", "How words are spoken", "Speaking", HangmanWord.Difficulty.HARD),
                createWord("CONVERSATION", "Dialogue between people", "Speaking", HangmanWord.Difficulty.MEDIUM),
                createWord("COMPREHENSION", "Understanding meaning", "Reading", HangmanWord.Difficulty.MEDIUM),
                createWord("FLUENCY", "Smooth and effortless speech", "Speaking", HangmanWord.Difficulty.MEDIUM),
                createWord("DICTIONARY", "Book of word definitions", "Reference", HangmanWord.Difficulty.EASY),
                createWord("TRANSLATION", "Converting to another language", "Language", HangmanWord.Difficulty.MEDIUM)
        );

        hangmanWordRepository.saveAll(defaultWords);
        allWordsCache = null;
    }

    private HangmanWord createWord(String word, String hint, String category, HangmanWord.Difficulty difficulty) {
        HangmanWord hangmanWord = new HangmanWord();
        hangmanWord.setWord(word);
        hangmanWord.setHint(hint);
        hangmanWord.setCategory(category);
        hangmanWord.setDifficulty(difficulty);
        return hangmanWord;
    }

    // Method to get all hangman words (for admin purposes)
    public List<HangmanWord> getAllWords() {
        return getAllHangmanWords();
    }

    // Method to add a new word (for admin purposes)
    public HangmanWord addWord(HangmanWord word) {
        allWordsCache = null;
        return hangmanWordRepository.save(word);
    }
}