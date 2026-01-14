import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Target,
  Clock,
  Trophy,
  RefreshCw,
  ArrowLeft,
  Star,
  Heart,
  Loader2,
  User
} from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { gameService } from "@/services/gameService.js";

// Fallback words in case backend is not available
const fallbackWords = [
  { word: "hangman_word_education", hint: "hangman_hint_education", category: "hangman_category_learning" },
  { word: "hangman_word_knowledge", hint: "hangman_hint_knowledge", category: "hangman_category_learning" },
  { word: "hangman_word_communication", hint: "hangman_hint_communication", category: "hangman_category_language" },
  { word: "hangman_word_vocabulary", hint: "hangman_hint_vocabulary", category: "hangman_category_language" },
  { word: "hangman_word_pronunciation", hint: "hangman_hint_pronunciation", category: "hangman_category_speaking" },
  { word: "hangman_word_conversation", hint: "hangman_hint_conversation", category: "hangman_category_speaking" },
  { word: "hangman_word_comprehension", hint: "hangman_hint_comprehension", category: "hangman_category_reading" },
  { word: "hangman_word_fluency", hint: "hangman_hint_fluency", category: "hangman_category_speaking" },
  { word: "hangman_word_dictionary", hint: "hangman_hint_dictionary", category: "hangman_category_reference" },
  { word: "hangman_word_translation", hint: "hangman_hint_translation", category: "hangman_category_language" }
];

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const hangmanStages = [
  "😊", "😐", "😕", "😟", "😧", "💀"
];

type GameStatus = "PLAYING" | "WON" | "LOST" | "FINISHED";

interface HangmanWord {
  word: string;
  hint: string;
  category: string;
  difficulty: string;
  wordLength: number;
}

interface GameState {
  id: string;
  userId: number;
  userIdentifier?: string;
  currentWord: HangmanWord;
  guessedLetters: string[];
  wrongGuesses: number;
  score: number;
  timeLeft: number;
  currentWordIndex: number;
  gamesCompleted: number;
  gameStatus: GameStatus;
  maxWrongGuesses: number;
  lives: number;
  wordDisplay: string;
  wordComplete: boolean;
  progressPercentage: number;
}

const MOCK_USER_ID = 1;

export default function Hangman() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [game, setGame] = useState<GameState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [offlineMode, setOfflineMode] = useState(false);
  const [userId, setUserId] = useState<number | null>(MOCK_USER_ID);

  // Fallback state for offline mode
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);
  const [wrongGuesses, setWrongGuesses] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(300);
  const [gameStatus, setGameStatus] = useState<GameStatus>("PLAYING");
  const [gamesCompleted, setGamesCompleted] = useState(0);

  const currentWord = fallbackWords[currentWordIndex];
  const maxWrongGuesses = 5;
  const lives = maxWrongGuesses - wrongGuesses;

  const wordDisplay = t(currentWord.word, { lng: 'en' })
    .split("")
    .map(letter => guessedLetters.includes(letter) ? letter : "_")
    .join(" ");

  const isWordComplete = t(currentWord.word, { lng: 'en' }).split("").every(letter => guessedLetters.includes(letter));

  // Load game from backend
  useEffect(() => {
    if (!userId) {
      setOfflineMode(true);
      setLoading(false);
      setError(t("hangman_login_to_save_progress"));
      return;
    }

    const loadGame = async () => {
      try {
        setLoading(true);
        setError(null);
        const gameData = await gameService.getCurrentHangmanGame(userId);
        setGame(gameData);
        setOfflineMode(false);
      } catch (err) {
        console.error("Failed to load game from backend, falling back to offline mode:", err);
        setOfflineMode(true);
        setError(t("hangman_offline_mode_message"));
      } finally {
        setLoading(false);
      }
    };

    loadGame();
  }, [userId]);

  // Handle local UI timer
  useEffect(() => {
    let timer: NodeJS.Timeout;

    // This timer is now for UI display purposes only.
    // The backend is the source of truth for whether time is up.
    if (offlineMode) {
      // Offline timer logic
      if (timeLeft > 0 && gameStatus === "PLAYING") {
        timer = setTimeout(() => setTimeLeft(t => t - 1), 1000);
      } else if (timeLeft <= 0 && gameStatus === "PLAYING") {
        setGameStatus("FINISHED");
      }
    } else if (game) {
      // Online timer logic (UI only)
      if (game.timeLeft > 0 && game.gameStatus === "PLAYING") {
        timer = setTimeout(() => {
          setGame({ ...game, timeLeft: game.timeLeft - 1 });
        }, 1000);
      } else if (game.timeLeft <= 0 && game.gameStatus === "PLAYING") {
        // If UI timer runs out, update the status locally.
        // The final authoritative status will come from the backend on the next action.
        setGame({ ...game, gameStatus: "FINISHED" });
      }
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [offlineMode, game, userId, timeLeft, gameStatus]);

  // Handle offline game logic
  useEffect(() => {
    if (!offlineMode) return;

    if (isWordComplete && gameStatus === "PLAYING") {
      const timeBonus = Math.floor(timeLeft / 10);
      const livesBonus = lives * 5;
      setScore(score + 50 + timeBonus + livesBonus);
      setGameStatus("WON");

      setTimeout(() => {
        if (currentWordIndex < fallbackWords.length - 1) {
          nextWord();
        } else {
          setGameStatus("FINISHED");
        }
      }, 2000);
    } else if (wrongGuesses >= maxWrongGuesses && gameStatus === "PLAYING") {
      setGameStatus("LOST");

      setTimeout(() => {
        if (currentWordIndex < fallbackWords.length - 1) {
          nextWord();
        } else {
          setGameStatus("FINISHED");
        }
      }, 2000);
    }
  }, [offlineMode, isWordComplete, wrongGuesses, gameStatus]);

  const guessLetter = async (letter: string) => {
    if (isProcessing) return;

    if (offlineMode) {
      if (guessedLetters.includes(letter) || gameStatus !== "PLAYING") return;

      const newGuessedLetters = [...guessedLetters, letter];
      setGuessedLetters(newGuessedLetters);

      if (!t(currentWord.word, { lng: 'en' }).includes(letter)) {
        setWrongGuesses(wrongGuesses + 1);
      }
    } else if (game && userId) {
      if (game.guessedLetters.includes(letter) || game.gameStatus !== "PLAYING") return;

      try {
        setIsProcessing(true);
        const updatedGame = await gameService.makeHangmanGuess(game.id, userId, letter);
        setGame(updatedGame);
      } catch (err) {
        console.error("Failed to make guess:", err);
        setError(t("hangman_failed_to_guess_message"));
      } finally {
        setIsProcessing(false);
      }
    }
  };

  const nextWord = () => {
    setGamesCompleted(gamesCompleted + 1);
    setCurrentWordIndex(currentWordIndex + 1);
    setGuessedLetters([]);
    setWrongGuesses(0);
    setGameStatus("PLAYING");
  };

  const restartGame = async () => {
    if (offlineMode) {
      setCurrentWordIndex(0);
      setGuessedLetters([]);
      setWrongGuesses(0);
      setScore(0);
      setTimeLeft(300);
      setGameStatus("PLAYING");
      setGamesCompleted(0);
      setError(null);
    } else if (userId) {
      try {
        setLoading(true);
        const newGame = await gameService.startHangman(userId);
        setGame(newGame);
        setOfflineMode(false);
        setError(null);
      } catch (err) {
        console.error("Failed to restart game:", err);
        setOfflineMode(true);
        setError(t("hangman_offline_mode_message"));
        // Restart offline mode
        setCurrentWordIndex(0);
        setGuessedLetters([]);
        setWrongGuesses(0);
        setScore(0);
        setTimeLeft(300);
        setGameStatus("PLAYING");
        setGamesCompleted(0);
      } finally {
        setLoading(false);
      }
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Handle user login (mock function)
  const handleUserLogin = (id: number) => {
    setUserId(id);
    setOfflineMode(false);
    setError(null);
  };

  // Calculate progress
  const calculateProgress = () => {
    if (offlineMode) {
      const guessedLettersInWord = t(currentWord.word, { lng: 'en' }).split('')
        .filter((letter, index, arr) => arr.indexOf(letter) === index)
        .filter(letter => guessedLetters.includes(letter)).length;

      const totalUniqueLetters = [...new Set(t(currentWord.word, { lng: 'en' }).split(''))].length;

      return totalUniqueLetters > 0 ? Math.round((guessedLettersInWord / totalUniqueLetters) * 100) : 0;
    } else if (game) {
      return game.progressPercentage;
    }
    return 0;
  };

  if (loading) {
    return (
      <Layout>
        <div className="p-4 lg:p-8 pb-20 lg:pb-8">
          <div className="max-w-2xl mx-auto flex flex-col items-center justify-center h-96">
            <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
            <p className="text-muted-foreground">{t("hangman_loading_game")}</p>
          </div>
        </div>
      </Layout>
    );
  }

  // User not logged in and trying to play online
  if (!userId && !offlineMode) {
    return (
      <Layout>
        <div className="p-4 lg:p-8 pb-20 lg:pb-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-100 mb-6">
                <User className="h-10 w-10 text-blue-600" />
              </div>
              <h1 className="text-3xl lg:text-4xl font-bold mb-4">{t("hangman_login_required_title")}</h1>
              <p className="text-lg text-muted-foreground">{t("hangman_login_required_description")}</p>
            </div>

            <div className="flex flex-col gap-4 max-w-sm mx-auto">
              <Button onClick={() => handleUserLogin(1)} className="w-full">
                <User className="h-5 w-5 mr-2" />
                {t("hangman_login_as_demo_user_button")}
              </Button>
              <Button
                onClick={() => {
                  setOfflineMode(true);
                  setError(t("hangman_offline_progress_not_saved"));
                }}
                variant="outline"
                className="w-full"
              >
                {t("hangman_play_offline_button")}
              </Button>
              <Button variant="outline" onClick={() => navigate('/games')} className="w-full">
                <ArrowLeft className="h-5 w-5 mr-2" />
                {t("back_to_games_button")}
              </Button>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  const displayGame = offlineMode ? {
    gameStatus,
    score,
    gamesCompleted,
    timeLeft,
    currentWordIndex,
    lives,
    wordDisplay,
    currentWord: {
      word: t(currentWord.word, { lng: 'en' }),
      hint: t(currentWord.hint),
      category: t(currentWord.category),
      difficulty: "MEDIUM"
    },
    wrongGuesses,
    guessedLetters
  } : game;

  if (!displayGame) {
    return (
      <Layout>
        <div className="p-4 lg:p-8 pb-20 lg:pb-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <h1 className="text-3xl lg:text-4xl font-bold mb-4">{t("hangman_error_loading_game_title")}</h1>
              <p className="text-lg text-muted-foreground">{t("hangman_error_loading_game_description")}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={restartGame} className="px-8">
                <RefreshCw className="h-5 w-5 mr-2" />
                {t("hangman_try_again_button")}
              </Button>
              <Button variant="outline" onClick={() => navigate('/games')} className="px-8">
                <ArrowLeft className="h-5 w-5 mr-2" />
                {t("back_to_games_button")}
              </Button>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (displayGame.gameStatus === "FINISHED") {
    const successRate = Math.round((displayGame.gamesCompleted / fallbackWords.length) * 100);

    return (
      <Layout>
        <div className="p-4 lg:p-8 pb-20 lg:pb-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-primary mb-6">
                <Trophy className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-3xl lg:text-4xl font-bold mb-4">{t("hangman_game_complete_title")}</h1>
              <p className="text-lg text-muted-foreground">{t("hangman_game_complete_description")}</p>
              {offlineMode && (
                <Badge variant="outline" className="mt-2">
                  {t("hangman_offline_mode_badge")}
                </Badge>
              )}
              {userId && (
                <div className="mt-2 flex items-center justify-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{t("user_id_label")}: {userId}</span>
                </div>
              )}
            </div>

            {error && (
              <div className="mb-4 p-3 bg-yellow-100 border border-yellow-300 rounded-md">
                <p className="text-yellow-800">{error}</p>
              </div>
            )}

            <Card className="mb-8">
              <CardContent className="p-8">
                <div className="grid grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="text-3xl font-bold text-primary">{displayGame.score}</div>
                    <div className="text-sm text-muted-foreground">{t("hangman_final_score_label")}</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-learning-success">{displayGame.gamesCompleted}</div>
                    <div className="text-sm text-muted-foreground">{t("hangman_words_solved_label")}</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-accent">{successRate}%</div>
                    <div className="text-sm text-muted-foreground">{t("hangman_success_rate_label")}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={restartGame} className="px-8" disabled={isProcessing}>
                {isProcessing ? (
                  <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                ) : (
                  <RefreshCw className="h-5 w-5 mr-2" />
                )}
                {t("hangman_play_again_button")}
              </Button>
              <Button variant="outline" onClick={() => navigate('/games')} className="px-8">
                <ArrowLeft className="h-5 w-5 mr-2" />
                {t("back_to_games_button")}
              </Button>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="p-4 lg:p-8 pb-20 lg:pb-8">
        <div className="max-w-2xl mx-auto">

          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" onClick={() => navigate('/games')}>
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold flex items-center gap-2">
                  <Target className="h-6 w-6 text-primary" />
                  {t("games_hangman_title")}
                  {offlineMode && (
                    <Badge variant="outline" className="text-xs">
                      {t("hangman_offline_badge")}
                    </Badge>
                  )}
                </h1>
                <p className="text-muted-foreground">{t("games_hangman_description")}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {userId && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  <User className="h-3 w-3" />
                  {t("user_id_label")}: {userId}
                </Badge>
              )}
              <Badge variant="outline" className="text-lg px-3 py-1">
                {displayGame.currentWord?.difficulty || t("difficulty_medium")}
              </Badge>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-yellow-100 border border-yellow-300 rounded-md">
              <p className="text-yellow-800">{error}</p>
            </div>
          )}

          {/* Game Stats */}
          <div className="grid grid-cols-4 gap-4 mb-8">
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-primary">{displayGame.score}</div>
                <div className="text-xs text-muted-foreground">{t("score_label")}</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-learning-success">
                  {offlineMode ? `${displayGame.currentWordIndex + 1}/${fallbackWords.length}` : t("word_label")}
                </div>
                <div className="text-xs text-muted-foreground">{t("progress_label")}</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl">
                  {hangmanStages[Math.min(displayGame.wrongGuesses, hangmanStages.length - 1)]}
                </div>
                <div className="text-xs text-muted-foreground">{t("status_label")}</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-4">
                <div className={`text-2xl font-bold ${displayGame.timeLeft <= 60 ? 'text-destructive' : 'text-learning-warning'}`}>
                  {formatTime(displayGame.timeLeft)}
                </div>
                <div className="text-xs text-muted-foreground">{t("time_label")}</div>
              </CardContent>
            </Card>
          </div>

          {/* Lives */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="text-sm font-medium">{t("lives_label")}:</span>
            {Array.from({ length: maxWrongGuesses }).map((_, index) => (
              <Heart
                key={index}
                className={`h-5 w-5 ${index < displayGame.lives ? 'text-red-500 fill-red-500' : 'text-muted'
                  }`}
              />
            ))}
          </div>

          {/* Game Card */}
          <Card className={`mb-8 transition-all duration-300 ${displayGame.gameStatus === "WON" ? 'border-learning-success shadow-learning' :
            displayGame.gameStatus === "LOST" ? 'border-destructive' : ''
            }`}>
            <CardHeader className="text-center">
              <div className="space-y-2">
                <Badge variant="outline">{t(displayGame.currentWord?.category || "hangman_category_general")}</Badge>
                <CardTitle className="text-xl">
                  {displayGame.gameStatus === "WON" && t("hangman_congratulations_message")}
                  {displayGame.gameStatus === "LOST" && t("hangman_game_over_message")}
                  {displayGame.gameStatus === "PLAYING" && t("hangman_guess_the_word_label")}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Word Display */}
              <div className="text-center">
                <div className="text-4xl font-bold tracking-widest text-primary mb-4 font-mono">
                  {displayGame.wordDisplay}
                </div>
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <Star className="h-4 w-4" />
                  {t("hint_label")}: {offlineMode ? t(displayGame.currentWord?.hint || "no_hint_available") : t(displayGame.currentWord?.hint)}
                </div>
              </div>

              {displayGame.gameStatus === "LOST" && displayGame.currentWord && (
                <div className="text-center text-destructive">
                  <p className="mb-2">{t("hangman_the_word_was_label")}: <strong>{t(displayGame.currentWord.word)}</strong></p>
                </div>
              )}

              {/* Progress */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>{t("hangman_word_progress_label")}</span>
                  <span>{calculateProgress()}%</span>
                </div>
                <Progress
                  value={calculateProgress()}
                  className="h-2"
                />
              </div>
            </CardContent>
          </Card>

          {/* Alphabet */}
          {displayGame.gameStatus === "PLAYING" && (
            <Card>
              <CardHeader>
                <CardTitle className="text-center">{t("hangman_choose_letter_label")}:</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-6 sm:grid-cols-9 gap-2">
                  {alphabet.map((letter) => {
                    const isGuessed = offlineMode
                      ? guessedLetters.includes(letter)
                      : displayGame.guessedLetters?.includes(letter);

                    const isCorrect = offlineMode
                      ? t(currentWord.word, { lng: 'en' }).includes(letter)
                      : t(displayGame.currentWord?.word).includes(letter);

                    return (
                      <Button
                        key={letter}
                        variant={
                          isGuessed
                            ? isCorrect
                              ? "default"
                              : "destructive"
                            : "outline"
                        }
                        disabled={isGuessed || isProcessing || displayGame.gameStatus !== "PLAYING"}
                        onClick={() => guessLetter(letter)}
                        className="aspect-square"
                      >
                        {isProcessing && isGuessed ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          letter
                        )}
                      </Button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Word Progress Indicators */}
          {offlineMode && (
            <div className="flex justify-center gap-2 mt-6">
              {fallbackWords.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full ${index < displayGame.currentWordIndex ? 'bg-learning-success' :
                    index === displayGame.currentWordIndex ? 'bg-primary' :
                      'bg-muted'
                    }`}
                />
              ))}
            </div>
          )}

          {/* User and Restart Section */}
          <div className="flex flex-col sm:flex-row justify-between items-center mt-6 gap-4">
            <div className="flex items-center gap-2">
              {userId ? (
                <Badge variant="secondary" className="flex items-center gap-1">
                  <User className="h-3 w-3" />
                  {t("user_id_label")}: {userId}
                </Badge>
              ) : (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleUserLogin(1)}
                  className="flex items-center gap-1"
                >
                  <User className="h-3 w-3" />
                  {t("hangman_login_to_save_button")}
                </Button>
              )}
              {offlineMode && (
                <Badge variant="outline" className="text-xs">
                  {t("hangman_offline_badge")}
                </Badge>
              )}
            </div>

            <Button
              onClick={restartGame}
              variant="outline"
              disabled={isProcessing}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  {t("processing_button_label")}
                </>
              ) : (
                <>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  {t("hangman_restart_game_button")}
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}