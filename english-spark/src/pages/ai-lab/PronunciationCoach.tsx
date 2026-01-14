import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Mic, 
  MicOff, 
  Play, 
  Pause,
  RotateCcw,
  TrendingUp,
  Volume2,
  CheckCircle,
  AlertTriangle,
  Star
} from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

interface WordPractice {
  word: string;
  phonetic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  score?: number;
  attempts: number;
}

export default function PronunciationCoach() {
  const { t } = useTranslation();
  const [isRecording, setIsRecording] = useState(false);
  const [currentWord, setCurrentWord] = useState(0);
  const [practiceWords] = useState<WordPractice[]>([
    { word: t("pronunciation_word"), phonetic: "/prəˌnʌnsiˈeɪʃən/", difficulty: t("difficulty_hard") as 'Hard', score: 85, attempts: 3 },
    { word: t("necessary_word"), phonetic: "/ˈnesəseri/", difficulty: t("difficulty_medium") as 'Medium', score: 92, attempts: 2 },
    { word: t("beautiful_word"), phonetic: "/ˈbjutɪfəl/", difficulty: t("difficulty_medium") as 'Medium', attempts: 0 },
    { word: t("comfortable_word"), phonetic: "/ˈkʌmftəbəl/", difficulty: t("difficulty_hard") as 'Hard', attempts: 0 },
    { word: t("development_word"), phonetic: "/dɪˈveləpmənt/", difficulty: t("difficulty_hard") as 'Hard', attempts: 0 }
  ]);

  const currentWordData = practiceWords[currentWord];
  const overallScore = Math.round(practiceWords.filter(w => w.score).reduce((acc, w) => acc + (w.score || 0), 0) / practiceWords.filter(w => w.score).length) || 0;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case t('difficulty_easy'): return 'bg-learning-success';
      case t('difficulty_medium'): return 'bg-learning-warning';
      case t('difficulty_hard'): return 'bg-destructive';
      default: return 'bg-secondary';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-learning-success';
    if (score >= 75) return 'text-learning-warning';
    return 'text-destructive';
  };

  return (
    <Layout>
      <div className="p-4 lg:p-8 pb-20 lg:pb-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-gradient-primary">
                <Mic className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold">{t('pronunciation_coach_title')}</h1>
                <p className="text-muted-foreground">{t('pronunciation_coach_slogan')}</p>
              </div>
            </div>
            
            <div className="flex gap-2">
              <Badge variant="secondary" className="bg-learning-progress text-white">
                <Star className="h-3 w-3 mr-1" />
                {t('score_label')}: {overallScore}%
              </Badge>
              <Badge variant="secondary" className="bg-learning-success text-white">
                {t('words_practiced_label')}: {practiceWords.filter(w => w.score).length}/{practiceWords.length}
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Practice Area */}
            <div className="lg:col-span-2 space-y-6">
              {/* Current Word Practice */}
              <Card className="text-center">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{t('word_label')} {currentWord + 1} {t('of_label')} {practiceWords.length}</CardTitle>
                    <Badge className={`${getDifficultyColor(currentWordData.difficulty)} text-white`}>
                      {t(currentWordData.difficulty)}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h2 className="text-4xl lg:text-6xl font-bold mb-2">{t(currentWordData.word)}</h2>
                    <p className="text-xl text-muted-foreground">{currentWordData.phonetic}</p>
                  </div>

                  {/* Audio Controls */}
                  <div className="flex justify-center gap-4">
                    <Button variant="outline" size="lg">
                      <Volume2 className="h-5 w-5 mr-2" />
                      {t('listen_button')}
                    </Button>
                    <Button variant="outline" size="lg">
                      <Play className="h-5 w-5 mr-2" />
                      {t('slow_button')}
                    </Button>
                  </div>

                  {/* Recording Interface */}
                  <div className="space-y-4">
                    <Button 
                      onClick={() => setIsRecording(!isRecording)}
                      size="lg"
                      className={`w-32 h-32 rounded-full ${isRecording ? 'bg-destructive hover:bg-destructive/90' : 'bg-primary hover:bg-primary/90'}`}
                    >
                      {isRecording ? (
                        <>
                          <MicOff className="h-8 w-8 mb-2" />
                          <span className="text-sm">{t('stop_button')}</span>
                        </>
                      ) : (
                        <>
                          <Mic className="h-8 w-8 mb-2" />
                          <span className="text-sm">{t('record_button')}</span>
                        </>
                      )}
                    </Button>

                    {isRecording && (
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-2 h-2 bg-destructive rounded-full animate-pulse"></div>
                        <span className="text-sm text-muted-foreground">{t('recording_status')}</span>
                      </div>
                    )}
                  </div>

                  {/* Score Display */}
                  {currentWordData.score && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-center gap-2">
                        <span className="text-sm text-muted-foreground">{t('accuracy_score_label')}:</span>
                        <span className={`text-2xl font-bold ${getScoreColor(currentWordData.score)}`}>
                          {currentWordData.score}%
                        </span>
                      </div>
                      <Progress value={currentWordData.score} className="w-full" />
                    </div>
                  )}

                  {/* Navigation */}
                  <div className="flex justify-center gap-2">
                    <Button 
                      variant="outline" 
                      onClick={() => setCurrentWord(Math.max(0, currentWord - 1))}
                      disabled={currentWord === 0}
                    >
                      {t('previous_button')}
                    </Button>
                    <Button variant="outline">
                      <RotateCcw className="h-4 w-4 mr-2" />
                      {t('retry_button')}
                    </Button>
                    <Button 
                      onClick={() => setCurrentWord(Math.min(practiceWords.length - 1, currentWord + 1))}
                      disabled={currentWord === practiceWords.length - 1}
                    >
                      {t('next_button')}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Feedback Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    {t('detailed_feedback_title')}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {currentWordData.score ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="text-center p-3 bg-learning-success/10 rounded-lg">
                          <CheckCircle className="h-6 w-6 text-learning-success mx-auto mb-2" />
                          <div className="text-sm text-muted-foreground">{t('syllables_feedback')}</div>
                          <div className="font-semibold">{t('excellent_feedback')}</div>
                        </div>
                        <div className="text-center p-3 bg-learning-warning/10 rounded-lg">
                          <AlertTriangle className="h-6 w-6 text-learning-warning mx-auto mb-2" />
                          <div className="text-sm text-muted-foreground">{t('stress_feedback')}</div>
                          <div className="font-semibold">{t('good_feedback')}</div>
                        </div>
                        <div className="text-center p-3 bg-learning-success/10 rounded-lg">
                          <CheckCircle className="h-6 w-6 text-learning-success mx-auto mb-2" />
                          <div className="text-sm text-muted-foreground">{t('intonation_feedback')}</div>
                          <div className="font-semibold">{t('very_good_feedback')}</div>
                        </div>
                      </div>
                      <div className="p-3 bg-muted rounded-lg">
                        <h4 className="font-medium mb-2">{t('tips_for_improvement_title')}</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li>• {t('tip_syllable_stress')}</li>
                          <li>• {t('tip_tion_ending')}</li>
                          <li>• {t('tip_keep_practicing')}</li>
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center text-muted-foreground py-8">
                      {t('record_to_see_feedback')}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              {/* Progress Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">{t('session_progress_title')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-64">
                    <div className="space-y-3">
                      {practiceWords.map((word, index) => (
                        <div 
                          key={index}
                          className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                            index === currentWord ? 'bg-primary/10 border-primary' : 'hover:bg-muted'
                          }`}
                          onClick={() => setCurrentWord(index)}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium">{t(word.word)}</span>
                            {word.score && (
                              <span className={`text-sm font-medium ${getScoreColor(word.score)}`}>
                                {word.score}%
                              </span>
                            )}
                          </div>
                          <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <span>{t(word.difficulty)}</span>
                            <span>{word.attempts} {t('attempts_label')}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">{t('statistics_title')}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">{t('overall_score_label')}</span>
                    <span className="font-medium">{overallScore}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">{t('words_completed_label')}</span>
                    <span className="font-medium">{practiceWords.filter(w => w.score).length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">{t('total_attempts_label')}</span>
                    <span className="font-medium">{practiceWords.reduce((acc, w) => acc + w.attempts, 0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">{t('session_time_label')}</span>
                    <span className="font-medium">12 {t('minutes_unit')}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}