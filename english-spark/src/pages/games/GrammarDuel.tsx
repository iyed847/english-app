import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Users,
  Clock,
  Trophy,
  RefreshCw,
  ArrowLeft,
  Zap,
  Crown,
  Target
} from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const questions = [
  {
    question: "grammar_duel_q1_question",
    options: ["grammar_duel_q1_option1", "grammar_duel_q1_option2", "grammar_duel_q1_option3", "grammar_duel_q1_option4"],
    correct: 2,
    explanation: "grammar_duel_q1_explanation"
  },
  {
    question: "grammar_duel_q2_question",
    options: ["grammar_duel_q2_option1", "grammar_duel_q2_option2", "grammar_duel_q2_option3", "grammar_duel_q2_option4"],
    correct: 2,
    explanation: "grammar_duel_q2_explanation"
  },
  {
    question: "grammar_duel_q3_question",
    options: ["grammar_duel_q3_option1", "grammar_duel_q3_option2", "grammar_duel_q3_option3", "grammar_duel_q3_option4"],
    correct: 3,
    explanation: "grammar_duel_q3_explanation"
  },
  {
    question: "grammar_duel_q4_question",
    options: ["grammar_duel_q4_option1", "grammar_duel_q4_option2", "grammar_duel_q4_option3", "grammar_duel_q4_option4"],
    correct: 1,
    explanation: "grammar_duel_q4_explanation"
  },
  {
    question: "grammar_duel_q5_question",
    options: ["grammar_duel_q5_option1", "grammar_duel_q5_option2", "grammar_duel_q5_option3", "grammar_duel_q5_option4"],
    correct: 1,
    explanation: "grammar_duel_q5_explanation"
  },
  {
    question: "grammar_duel_q6_question",
    options: ["grammar_duel_q6_option1", "grammar_duel_q6_option2", "grammar_duel_q6_option3", "grammar_duel_q6_option4"],
    correct: 1,
    explanation: "grammar_duel_q6_explanation"
  },
  {
    question: "grammar_duel_q7_question",
    options: ["grammar_duel_q7_option1", "grammar_duel_q7_option2", "grammar_duel_q7_option3", "grammar_duel_q7_option4"],
    correct: 0,
    explanation: "grammar_duel_q7_explanation"
  },
  {
    question: "grammar_duel_q8_question",
    options: ["grammar_duel_q8_option1", "grammar_duel_q8_option2", "grammar_duel_q8_option3", "grammar_duel_q8_option4"],
    correct: 1,
    explanation: "grammar_duel_q8_explanation"
  }
];

interface Player {
  name: string;
  score: number;
  avatar: string;
  isUser: boolean;
}

export default function GrammarDuel() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(15);
  const [gameStatus, setGameStatus] = useState<"waiting" | "playing" | "answered" | "finished">("waiting");
  const [showExplanation, setShowExplanation] = useState(false);
  const [players, setPlayers] = useState<Player[]>([
    { name: t("games_player_you"), score: 0, avatar: "🧑", isUser: true },
    { name: t("games_player_alex"), score: 0, avatar: "👨", isUser: false },
    { name: t("games_player_sarah"), score: 0, avatar: "👩", isUser: false },
    { name: t("games_player_mike"), score: 0, avatar: "🧑‍💼", isUser: false }
  ]);

  const currentQ = questions[currentQuestion];

  useEffect(() => {
    if (gameStatus === "playing" && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && gameStatus === "playing") {
      // Time's up - auto submit
      handleAnswer(null);
    }
  }, [timeLeft, gameStatus]);

  useEffect(() => {
    if (gameStatus === "waiting") {
      // Simulate waiting for other players
      const timer = setTimeout(() => {
        setGameStatus("playing");
        setTimeLeft(15);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [gameStatus]);

  const handleAnswer = (answerIndex: number | null) => {
    setSelectedAnswer(answerIndex);
    setGameStatus("answered");
    setShowExplanation(true);

    // Update scores
    const newPlayers = [...players];
    
    // User score
    if (answerIndex === currentQ.correct) {
      const timeBonus = Math.max(0, timeLeft);
      newPlayers[0].score += 100 + timeBonus * 5;
    }

    // Simulate other players' answers
    newPlayers.slice(1).forEach((player, index) => {
      const isCorrect = Math.random() > 0.3; // 70% chance of correct answer
      if (isCorrect) {
        const simulatedTime = Math.floor(Math.random() * 10) + 3; // 3-13 seconds
        newPlayers[index + 1].score += 100 + simulatedTime * 5;
      }
    });

    setPlayers(newPlayers);

    // Auto advance after showing explanation
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        nextQuestion();
      } else {
        setGameStatus("finished");
      }
    }, 4000);
  };

  const nextQuestion = () => {
    setCurrentQuestion(currentQuestion + 1);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setGameStatus("waiting");
  };

  const restartGame = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setTimeLeft(15);
    setGameStatus("waiting");
    setShowExplanation(false);
    setPlayers(players.map(player => ({ ...player, score: 0 })));
  };

  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);
  const userRank = sortedPlayers.findIndex(p => p.isUser) + 1;

  if (gameStatus === "finished") {
    const winner = sortedPlayers[0];
    const userPlayer = players.find(p => p.isUser)!;

    return (
      <Layout>
        <div className="p-4 lg:p-8 pb-20 lg:pb-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-primary mb-6">
                <Trophy className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-3xl lg:text-4xl font-bold mb-4">
                {winner.isUser ? t("grammar_duel_victory_message") : t("grammar_duel_complete_message")}
              </h1>
              <p className="text-lg text-muted-foreground">
                {winner.isUser ? t("grammar_duel_user_win_message") : t("grammar_duel_opponent_win_message", { name: winner.name })}
              </p>
            </div>

            {/* Final Leaderboard */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center justify-center gap-2">
                  <Crown className="h-5 w-5 text-accent" />
                  {t("grammar_duel_final_rankings_title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {sortedPlayers.map((player, index) => (
                    <div 
                      key={player.name}
                      className={`flex items-center justify-between p-3 rounded-lg ${
                        player.isUser ? 'bg-primary/10 border border-primary' : 
                        index === 0 ? 'bg-accent/10 border border-accent' : 'bg-muted/30'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                          index === 0 ? 'bg-accent text-white' :
                          index === 1 ? 'bg-muted-foreground text-white' :
                          index === 2 ? 'bg-learning-warning text-white' :
                          'bg-muted text-muted-foreground'
                        }`}>
                          {index + 1}
                        </div>
                        <span className="text-lg">{player.avatar}</span>
                        <div>
                          <div className={`font-medium ${player.isUser ? 'text-primary' : ''}`}>
                            {player.name}
                          </div>
                          {index === 0 && <div className="text-xs text-accent">{t("grammar_duel_winner_label")}</div>}
                        </div>
                      </div>
                      <div className={`font-bold ${player.isUser ? 'text-primary' : ''}`}>
                        {player.score.toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={restartGame} className="px-8">
                <RefreshCw className="h-5 w-5 mr-2" />
                {t("grammar_duel_play_again_button")}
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
                  <Users className="h-6 w-6 text-primary" />
                  {t("games_grammar_duel_title")}
                </h1>
                <p className="text-muted-foreground">{t("games_grammar_duel_description")}</p>
              </div>
            </div>
            <Badge variant="outline" className="text-lg px-3 py-1">{t("games_time_limit_live")}</Badge>
          </div>

          {/* Current Rankings */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Trophy className="h-5 w-5 text-accent" />
                {t("grammar_duel_live_rankings_title")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {sortedPlayers.map((player, index) => (
                  <div 
                    key={player.name}
                    className={`text-center p-3 rounded-lg ${
                      player.isUser ? 'bg-primary/10 border border-primary' : 'bg-muted/30'
                    }`}
                  >
                    <div className="text-2xl mb-1">{player.avatar}</div>
                    <div className={`font-medium text-sm ${player.isUser ? 'text-primary' : ''}`}>
                      {player.name}
                    </div>
                    <div className="text-xs text-muted-foreground">#{index + 1}</div>
                    <div className={`font-bold ${player.isUser ? 'text-primary' : ''}`}>
                      {player.score}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Question Progress */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">
                {t("question_label")} {currentQuestion + 1} {t("of_label")} {questions.length}
              </span>
              <span className="text-sm text-muted-foreground">{t("grammar_duel_round_progress_label")}</span>
            </div>
            <Progress value={((currentQuestion + 1) / questions.length) * 100} className="h-2" />
          </div>

          {/* Game Status */}
          {gameStatus === "waiting" && (
            <Card className="mb-8 text-center">
              <CardContent className="p-8">
                <div className="animate-pulse">
                  <Zap className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">{t("grammar_duel_get_ready_title")}</h3>
                  <p className="text-muted-foreground">{t("grammar_duel_next_question_loading")}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Question Card */}
          {gameStatus !== "waiting" && (
            <Card className={`mb-8 transition-all duration-300 ${
              showExplanation ? 
                (selectedAnswer === currentQ.correct ? 'border-learning-success' : 'border-destructive') : 
                ''
            }`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">
                    {t("question_label")} {currentQuestion + 1}
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span className={`font-bold ${timeLeft <= 5 ? 'text-destructive' : 'text-learning-warning'}`}>
                      {timeLeft}{t("seconds_unit")}
                    </span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <h2 className="text-lg font-medium">
                  {t(currentQ.question)}
                </h2>
                
                <div className="space-y-3">
                  {currentQ.options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => gameStatus === "playing" && handleAnswer(index)}
                      disabled={gameStatus !== "playing"}
                      className={`w-full p-4 rounded-lg border-2 text-left transition-all duration-200 ${
                        showExplanation
                          ? index === currentQ.correct
                            ? 'border-learning-success bg-learning-success/10'
                            : selectedAnswer === index
                            ? 'border-destructive bg-destructive/10'
                            : 'border-muted bg-muted/20'
                          : selectedAnswer === index
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50 hover:bg-muted/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div 
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-sm font-bold ${
                            showExplanation
                              ? index === currentQ.correct
                                ? 'border-learning-success bg-learning-success text-white'
                                : selectedAnswer === index
                                ? 'border-destructive bg-destructive text-white'
                                : 'border-muted-foreground bg-muted'
                              : selectedAnswer === index
                              ? 'border-primary bg-primary text-white'
                              : 'border-muted-foreground'
                          }`}
                        >
                          {String.fromCharCode(65 + index)}
                        </div>
                        <span>{t(option)}</span>
                      </div>
                    </button>
                  ))}
                </div>

                {showExplanation && (
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <h4 className="font-medium mb-2">{t("explanation_label")}:</h4>
                    <p className="text-sm text-muted-foreground">{t(currentQ.explanation)}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Time Progress */}
          {gameStatus === "playing" && (
            <div className="mb-4">
              <Progress 
                value={(timeLeft / 15) * 100} 
                className={`h-3 ${timeLeft <= 5 ? 'progress-destructive' : 'progress-warning'}`} 
              />
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}