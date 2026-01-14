import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Zap,
  Clock,
  Trophy,
  RefreshCw,
  ArrowLeft,
  Star,
  Check,
  X
} from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const words = [
  { word: "wordscramble_word_language", scrambled: "GANGLAEU", hint: "wordscramble_hint_language" },
  { word: "wordscramble_word_practice", scrambled: "CATPRECI", hint: "wordscramble_hint_practice" },
  { word: "wordscramble_word_speaking", scrambled: "GNIKAEPS", hint: "wordscramble_hint_speaking" },
  { word: "wordscramble_word_grammar", scrambled: "MARGRAM", hint: "wordscramble_hint_grammar" },
  { word: "wordscramble_word_writing", scrambled: "GNITIRW", hint: "wordscramble_hint_writing" },
  { word: "wordscramble_word_reading", scrambled: "GNIDAER", hint: "wordscramble_hint_reading" },
  { word: "wordscramble_word_student", scrambled: "TNEDUTS", hint: "wordscramble_hint_student" },
  { word: "wordscramble_word_teacher", scrambled: "REHCAET", hint: "wordscramble_hint_teacher" },
  { word: "wordscramble_word_english", scrambled: "HSILGNE", hint: "wordscramble_hint_english" },
  { word: "wordscramble_word_vocabulary", scrambled: "YRALUBACOV", hint: "wordscramble_hint_vocabulary" }
];

export default function WordScramble() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes
  const [gameStatus, setGameStatus] = useState<"playing" | "correct" | "wrong" | "finished">("playing");
  const [streak, setStreak] = useState(0);
  const [answeredCorrectly, setAnsweredCorrectly] = useState<boolean[]>([]);
  
  const currentWord = words[currentWordIndex];
  const progress = ((currentWordIndex + 1) / words.length) * 100;

  useEffect(() => {
    if (timeLeft > 0 && gameStatus === "playing") {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      setGameStatus("finished");
    }
  }, [timeLeft, gameStatus]);

  const handleSubmit = () => {
    if (userAnswer.toUpperCase() === t(currentWord.word).toUpperCase()) {
      setScore(score + 10 + streak * 2);
      setStreak(streak + 1);
      setGameStatus("correct");
      setAnsweredCorrectly([...answeredCorrectly, true]);
      
      setTimeout(() => {
        if (currentWordIndex < words.length - 1) {
          nextWord();
        } else {
          setGameStatus("finished");
        }
      }, 1500);
    } else {
      setStreak(0);
      setGameStatus("wrong");
      setAnsweredCorrectly([...answeredCorrectly, false]);
      
      setTimeout(() => {
        setGameStatus("playing");
      }, 1500);
    }
  };

  const nextWord = () => {
    setCurrentWordIndex(currentWordIndex + 1);
    setUserAnswer("");
    setGameStatus("playing");
  };

  const skipWord = () => {
    setStreak(0);
    setAnsweredCorrectly([...answeredCorrectly, false]);
    if (currentWordIndex < words.length - 1) {
      nextWord();
    } else {
      setGameStatus("finished");
    }
  };

  const restartGame = () => {
    setCurrentWordIndex(0);
    setUserAnswer("");
    setScore(0);
    setTimeLeft(120);
    setGameStatus("playing");
    setStreak(0);
    setAnsweredCorrectly([]);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (gameStatus === "finished") {
    const correctAnswers = answeredCorrectly.filter(Boolean).length;
    const accuracy = Math.round((correctAnswers / answeredCorrectly.length) * 100);

    return (
      <Layout>
        <div className="p-4 lg:p-8 pb-20 lg:pb-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-primary mb-6">
                <Trophy className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-3xl lg:text-4xl font-bold mb-4">{t("wordscramble_game_complete_title")}</h1>
              <p className="text-lg text-muted-foreground">{t("wordscramble_game_complete_description")}</p>
            </div>

            <Card className="mb-8">
              <CardContent className="p-8">
                <div className="grid grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="text-3xl font-bold text-primary">{score}</div>
                    <div className="text-sm text-muted-foreground">{t("wordscramble_final_score_label")}</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-learning-success">{correctAnswers}/{answeredCorrectly.length}</div>
                    <div className="text-sm text-muted-foreground">{t("wordscramble_correct_label")}</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-accent">{accuracy}%</div>
                    <div className="text-sm text-muted-foreground">{t("accuracy_label")}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={restartGame} className="px-8">
                <RefreshCw className="h-5 w-5 mr-2" />
                {t("wordscramble_play_again_button")}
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
                  <Zap className="h-6 w-6 text-primary" />
                  {t("games_word_scramble_title")}
                </h1>
                <p className="text-muted-foreground">{t("games_word_scramble_description")}</p>
              </div>
            </div>
            <Badge variant="outline" className="text-lg px-3 py-1">{t("difficulty_easy")}</Badge>
          </div>

          {/* Game Stats */}
          <div className="grid grid-cols-4 gap-4 mb-8">
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-primary">{score}</div>
                <div className="text-xs text-muted-foreground">{t("score_label")}</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-accent">{streak}</div>
                <div className="text-xs text-muted-foreground">{t("wordscramble_streak_label")}</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-learning-success">{currentWordIndex + 1}/{words.length}</div>
                <div className="text-xs text-muted-foreground">{t("words_label")}</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-4">
                <div className={`text-2xl font-bold ${timeLeft <= 30 ? 'text-destructive' : 'text-learning-warning'}`}>
                  {formatTime(timeLeft)}
                </div>
                <div className="text-xs text-muted-foreground">{t("time_label")}</div>
              </CardContent>
            </Card>
          </div>

          {/* Progress */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">{t("progress_label")}</span>
              <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Game Card */}
          <Card className={`mb-8 transition-all duration-300 ${
            gameStatus === "correct" ? 'border-learning-success shadow-learning' :
            gameStatus === "wrong" ? 'border-destructive' : ''
          }`}>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">
                {gameStatus === "correct" && (
                  <div className="flex items-center justify-center gap-2 text-learning-success">
                    <Check className="h-6 w-6" />
                    {t("correct_answer_feedback")}
                  </div>
                )}
                {gameStatus === "wrong" && (
                  <div className="flex items-center justify-center gap-2 text-destructive">
                    <X className="h-6 w-6" />
                    {t("wordscramble_try_again_feedback")}
                  </div>
                )}
                {gameStatus === "playing" && t("wordscramble_unscramble_word_label")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Scrambled Word */}
              <div className="text-center">
                <div className="text-4xl font-bold tracking-widest text-primary mb-4">
                  {t(currentWord.scrambled)}
                </div>
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <Star className="h-4 w-4" />
                  {t("hint_label")}: {t(currentWord.hint)}
                </div>
              </div>

              {/* Answer Input */}
              <div className="space-y-4">
                <input
                  type="text"
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value.toUpperCase())}
                  placeholder={t("wordscramble_answer_placeholder")}
                  className="w-full p-4 text-center text-2xl font-bold border-2 rounded-lg focus:outline-none focus:border-primary"
                  disabled={gameStatus !== "playing"}
                  onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                />
                
                {gameStatus === "playing" && (
                  <div className="flex gap-3">
                    <Button 
                      onClick={handleSubmit} 
                      disabled={!userAnswer.trim()}
                      className="flex-1"
                    >
                      {t("wordscramble_submit_answer_button")}
                    </Button>
                    <Button variant="outline" onClick={skipWord}>
                      {t("wordscramble_skip_button")}
                    </Button>
                  </div>
                )}

                {gameStatus === "wrong" && (
                  <div className="text-center">
                    <p className="text-destructive mb-2">{t("wordscramble_correct_answer_was_label")} <strong>{t(currentWord.word)}</strong></p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Word Progress Indicators */}
          <div className="flex justify-center gap-2">
            {words.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full ${
                  index < currentWordIndex ? 
                    (answeredCorrectly[index] ? 'bg-learning-success' : 'bg-destructive') :
                  index === currentWordIndex ? 'bg-primary' :
                  'bg-muted'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}