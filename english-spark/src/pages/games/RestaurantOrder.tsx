import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Play,
  Mic,
  MicOff,
  Volume2,
  Clock,
  Trophy,
  RefreshCw,
  ArrowLeft,
  Star,
  CheckCircle,
  MessageCircle
} from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const scenarios = [
  {
    id: 1,
    title: "restaurant_order_scenario1_title",
    waiterMessage: "restaurant_order_scenario1_waiter_message",
    expectedPhrases: ["restaurant_order_scenario1_expected_phrase1", "restaurant_order_scenario1_expected_phrase2", "restaurant_order_scenario1_expected_phrase3", "restaurant_order_scenario1_expected_phrase4"],
    userPrompt: "restaurant_order_scenario1_user_prompt",
    difficulty: "difficulty_easy"
  },
  {
    id: 2,
    title: "restaurant_order_scenario2_title",
    waiterMessage: "restaurant_order_scenario2_waiter_message",
    expectedPhrases: ["restaurant_order_scenario2_expected_phrase1", "restaurant_order_scenario2_expected_phrase2", "restaurant_order_scenario2_expected_phrase3", "restaurant_order_scenario2_expected_phrase4"],
    userPrompt: "restaurant_order_scenario2_user_prompt",
    difficulty: "difficulty_easy"
  },
  {
    id: 3,
    title: "restaurant_order_scenario3_title",
    waiterMessage: "restaurant_order_scenario3_waiter_message",
    expectedPhrases: ["restaurant_order_scenario3_expected_phrase1", "restaurant_order_scenario3_expected_phrase2", "restaurant_order_scenario3_expected_phrase3", "restaurant_order_scenario3_expected_phrase4"],
    userPrompt: "restaurant_order_scenario3_user_prompt",
    difficulty: "difficulty_medium"
  },
  {
    id: 4,
    title: "restaurant_order_scenario4_title",
    waiterMessage: "restaurant_order_scenario4_waiter_message",
    expectedPhrases: ["restaurant_order_scenario4_expected_phrase1", "restaurant_order_scenario4_expected_phrase2", "restaurant_order_scenario4_expected_phrase3", "restaurant_order_scenario4_expected_phrase4"],
    userPrompt: "restaurant_order_scenario4_user_prompt",
    difficulty: "difficulty_medium"
  },
  {
    id: 5,
    title: "restaurant_order_scenario5_title",
    waiterMessage: "restaurant_order_scenario5_waiter_message",
    expectedPhrases: ["restaurant_order_scenario5_expected_phrase1", "restaurant_order_scenario5_expected_phrase2", "restaurant_order_scenario5_expected_phrase3", "restaurant_order_scenario5_expected_phrase4"],
    userPrompt: "restaurant_order_scenario5_user_prompt",
    difficulty: "difficulty_hard"
  },
  {
    id: 6,
    title: "restaurant_order_scenario6_title",
    waiterMessage: "restaurant_order_scenario6_waiter_message",
    expectedPhrases: ["restaurant_order_scenario6_expected_phrase1", "restaurant_order_scenario6_expected_phrase2", "restaurant_order_scenario6_expected_phrase3", "restaurant_order_scenario6_expected_phrase4"],
    userPrompt: "restaurant_order_scenario6_user_prompt",
    difficulty: "difficulty_easy"
  }
];

export default function RestaurantOrder() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [currentScenario, setCurrentScenario] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [timeLeft, setTimeLeft] = useState(180); // 3 minutes
  const [score, setScore] = useState(0);
  const [completedScenarios, setCompletedScenarios] = useState<boolean[]>([]);
  const [gameStatus, setGameStatus] = useState<"playing" | "finished">("playing");
  const [currentResponse, setCurrentResponse] = useState("");
  const [feedback, setFeedback] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);

  const scenario = scenarios[currentScenario];

  useEffect(() => {
    if (timeLeft > 0 && gameStatus === "playing") {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      setGameStatus("finished");
    }
  }, [timeLeft, gameStatus]);

  const startRecording = () => {
    setIsRecording(true);
    // Simulate recording - in real app, would use Web Speech API
    setTimeout(() => {
      setIsRecording(false);
      // Simulate speech recognition result
      const responses = [
        t("restaurant_order_simulated_response1"),
        t("restaurant_order_simulated_response2"),
        t("restaurant_order_simulated_response3"),
        t("restaurant_order_simulated_response4"),
        t("restaurant_order_simulated_response5"),
        t("restaurant_order_simulated_response6")
      ];
      setCurrentResponse(responses[currentScenario] || t("restaurant_order_simulated_response_fallback"));
      evaluateResponse(responses[currentScenario] || "");
    }, 3000);
  };

  const evaluateResponse = (response: string) => {
    const phraseMatches = scenario.expectedPhrases.filter(phraseKey => 
      response.toLowerCase().includes(t(phraseKey).toLowerCase())
    ).length;
    
    const accuracy = (phraseMatches / scenario.expectedPhrases.length) * 100;
    const points = Math.round(accuracy * 2); // Max 200 points per scenario
    
    setScore(score + points);
    
    if (accuracy >= 70) {
      setFeedback(t("restaurant_order_feedback_excellent", { phraseMatches, totalPhrases: scenario.expectedPhrases.length }));
      setCompletedScenarios([...completedScenarios, true]);
    } else if (accuracy >= 40) {
      const missingPhrases = scenario.expectedPhrases.filter(phraseKey => 
        !response.toLowerCase().includes(t(phraseKey).toLowerCase())
      ).map(phraseKey => t(phraseKey)).join(", ");
      setFeedback(t("restaurant_order_feedback_good_effort", { missingPhrases }));
      setCompletedScenarios([...completedScenarios, true]);
    } else {
      const expectedPhrases = scenario.expectedPhrases.map(phraseKey => t(phraseKey)).join(", ");
      setFeedback(t("restaurant_order_feedback_try_again", { expectedPhrases }));
      setCompletedScenarios([...completedScenarios, false]);
    }
    
    setShowFeedback(true);
  };

  const nextScenario = () => {
    if (currentScenario < scenarios.length - 1) {
      setCurrentScenario(currentScenario + 1);
      setCurrentResponse("");
      setFeedback("");
      setShowFeedback(false);
    } else {
      setGameStatus("finished");
    }
  };

  const restartGame = () => {
    setCurrentScenario(0);
    setScore(0);
    setTimeLeft(180);
    setGameStatus("playing");
    setCompletedScenarios([]);
    setCurrentResponse("");
    setFeedback("");
    setShowFeedback(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const playWaiterAudio = () => {
    // In real app, would play actual audio
    const utterance = new SpeechSynthesisUtterance(t(scenario.waiterMessage));
    utterance.rate = 0.8;
    speechSynthesis.speak(utterance);
  };

  if (gameStatus === "finished") {
    const successfulScenarios = completedScenarios.filter(Boolean).length;
    const successRate = Math.round((successfulScenarios / scenarios.length) * 100);

    return (
      <Layout>
        <div className="p-4 lg:p-8 pb-20 lg:pb-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-primary mb-6">
                <Trophy className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-3xl lg:text-4xl font-bold mb-4">{t("restaurant_order_mission_complete_title")}</h1>
              <p className="text-lg text-muted-foreground">{t("restaurant_order_mission_complete_description")}</p>
            </div>

            <Card className="mb-8">
              <CardContent className="p-8">
                <div className="grid grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="text-3xl font-bold text-primary">{score}</div>
                    <div className="text-sm text-muted-foreground">{t("restaurant_order_total_score_label")}</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-learning-success">{successfulScenarios}/{scenarios.length}</div>
                    <div className="text-sm text-muted-foreground">{t("restaurant_order_scenarios_label")}</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-accent">{successRate}%</div>
                    <div className="text-sm text-muted-foreground">{t("restaurant_order_success_rate_label")}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={restartGame} className="px-8">
                <RefreshCw className="h-5 w-5 mr-2" />
                {t("restaurant_order_practice_again_button")}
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
                  <Play className="h-6 w-6 text-primary" />
                  {t("games_restaurant_order_title")}
                </h1>
                <p className="text-muted-foreground">{t("games_restaurant_order_description")}</p>
              </div>
            </div>
            <Badge variant="outline" className="text-lg px-3 py-1">{t(scenario.difficulty)}</Badge>
          </div>

          {/* Game Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-primary">{score}</div>
                <div className="text-xs text-muted-foreground">{t("score_label")}</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-learning-success">{currentScenario + 1}/{scenarios.length}</div>
                <div className="text-xs text-muted-foreground">{t("restaurant_order_scenario_label")}</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-4">
                <div className={`text-2xl font-bold ${timeLeft <= 60 ? 'text-destructive' : 'text-learning-warning'}`}>
                  {formatTime(timeLeft)}
                </div>
                <div className="text-xs text-muted-foreground">{t("time_label")}</div>
              </CardContent>
            </Card>
          </div>

          {/* Scenario Card */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5 text-accent" />
                  {t(scenario.title)}
                </CardTitle>
                <Badge variant="outline">{t(scenario.difficulty)}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Situation */}
              <div className="p-4 bg-muted rounded-lg">
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <Star className="h-4 w-4 text-accent" />
                  {t("restaurant_order_your_task_label")}
                </h3>
                <p className="text-muted-foreground">{t(scenario.userPrompt)}</p>
              </div>

              {/* Waiter Message */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                    👨‍🍳
                  </div>
                  <span className="font-medium">{t("restaurant_order_waiter_label")}</span>
                </div>
                <div className="bg-accent/5 border-l-4 border-accent p-4 rounded-r-lg">
                  <p className="text-accent-foreground">{t(scenario.waiterMessage)}</p>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={playWaiterAudio}
                    className="mt-2 h-8"
                  >
                    <Volume2 className="h-4 w-4 mr-2" />
                    {t("restaurant_order_play_audio_button")}
                  </Button>
                </div>
              </div>

              {/* Recording Section */}
              <div className="text-center space-y-4">
                <div className="flex items-center gap-2 justify-center">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    🗣️
                  </div>
                  <span className="font-medium">{t("restaurant_order_your_response_label")}</span>
                </div>
                
                {!currentResponse ? (
                  <Button 
                    onClick={startRecording}
                    disabled={isRecording}
                    className={`w-32 h-32 rounded-full ${isRecording ? 'bg-destructive hover:bg-destructive' : ''}`}
                  >
                    {isRecording ? (
                      <div className="flex flex-col items-center gap-2">
                        <MicOff className="h-8 w-8 text-white animate-pulse" />
                        <span className="text-sm">{t("recording_status")}</span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-2">
                        <Mic className="h-8 w-8" />
                        <span className="text-sm">{t("restaurant_order_tap_to_speak_button")}</span>
                      </div>
                    )}
                  </Button>
                ) : (
                  <div className="space-y-4">
                    <div className="bg-primary/5 border-l-4 border-primary p-4 rounded-r-lg">
                      <p className="text-primary-foreground">{currentResponse}</p>
                    </div>
                    
                    {showFeedback && (
                      <div className={`p-4 rounded-lg ${
                        feedback.startsWith(t('restaurant_order_feedback_excellent_start')) ? 'bg-learning-success/10 border border-learning-success' :
                        feedback.startsWith(t('restaurant_order_feedback_good_effort_start')) ? 'bg-learning-warning/10 border border-learning-warning' :
                        'bg-destructive/10 border border-destructive'
                      }`}>
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle className="h-4 w-4 text-learning-success" />
                          <span className="font-medium">{t("feedback_label")}</span>
                        </div>
                        <p className="text-sm">{feedback}</p>
                        
                        <Button 
                          onClick={nextScenario}
                          className="mt-4 w-full"
                        >
                          {currentScenario < scenarios.length - 1 ? t("restaurant_order_next_scenario_button") : t("finish_button")}
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Key Phrases Hint */}
              <div className="p-3 bg-muted/50 rounded-lg">
                <h4 className="text-sm font-medium mb-2">{t("restaurant_order_helpful_phrases_label")}</h4>
                <div className="flex flex-wrap gap-2">
                  {scenario.expectedPhrases.map((phraseKey, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {t(phraseKey)}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Progress Indicators */}
          <div className="flex justify-center gap-2">
            {scenarios.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full ${
                  index < currentScenario ? 
                    (completedScenarios[index] ? 'bg-learning-success' : 'bg-destructive') :
                  index === currentScenario ? 'bg-primary' :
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