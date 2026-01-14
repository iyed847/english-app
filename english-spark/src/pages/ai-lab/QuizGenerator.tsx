import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Brain, 
  Clock,
  CheckCircle,
  X,
  RotateCcw,
  Settings,
  Play,
  Trophy,
  Target
} from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  type: 'multiple-choice' | 'fill-blank' | 'true-false';
  userAnswer?: number;
}

export default function QuizGenerator() {
  const { t } = useTranslation();
  const [isQuizStarted, setIsQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [quizConfig, setQuizConfig] = useState({
    topic: 'grammar',
    level: 'intermediate',
    questionCount: '10',
    timeLimit: '30'
  });

  const [questions] = useState<Question[]>([
    {
      id: 1,
      question: t("quiz_q1_question"),
      options: [
        t("quiz_q1_option1"),
        t("quiz_q1_option2"),
        t("quiz_q1_option3"),
        t("quiz_q1_option4")
      ],
      correct: 1,
      explanation: t("quiz_q1_explanation"),
      type: 'multiple-choice'
    },
    {
      id: 2,
      question: t("quiz_q2_question"),
      options: [
        t("quiz_q2_option1"),
        t("quiz_q2_option2"),
        t("quiz_q2_option3"),
        t("quiz_q2_option4")
      ],
      correct: 2,
      explanation: t("quiz_q2_explanation"),
      type: 'multiple-choice'
    },
    {
      id: 3,
      question: t("quiz_q3_question"),
      options: [
        t("quiz_q3_option1"),
        t("quiz_q3_option2"),
        t("quiz_q3_option3"),
        t("quiz_q3_option4")
      ],
      correct: 1,
      explanation: t("quiz_q3_explanation"),
      type: 'multiple-choice'
    }
  ]);

  const [timeRemaining, setTimeRemaining] = useState(1800); // 30 minutes in seconds

  const handleStartQuiz = () => {
    setIsQuizStarted(true);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer !== null) {
      const updatedQuestions = [...questions];
      updatedQuestions[currentQuestion].userAnswer = selectedAnswer;
      
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(prev => prev + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        // Quiz finished
        setShowResult(true);
      }
    }
  };

  const handleShowResult = () => {
    setShowResult(true);
  };

  const calculateScore = () => {
    const correctAnswers = questions.filter((q, index) => 
      q.userAnswer === q.correct
    ).length;
    return Math.round((correctAnswers / questions.length) * 100);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isQuizStarted) {
    return (
      <Layout>
        <div className="p-4 lg:p-8 pb-20 lg:pb-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-gradient-primary">
                  <Brain className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl lg:text-3xl font-bold">{t('ai_quiz_generator_title')}</h1>
                  <p className="text-muted-foreground">{t('quiz_generator_slogan')}</p>
                </div>
              </div>
            </div>

            {/* Quiz Configuration */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  {t('quiz_configuration_title')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="topic">{t('topic_label')}</Label>
                    <Select value={quizConfig.topic} onValueChange={(value) => setQuizConfig({...quizConfig, topic: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder={t('select_topic_placeholder')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="grammar">{t('topic_grammar')}</SelectItem>
                        <SelectItem value="vocabulary">{t('topic_vocabulary')}</SelectItem>
                        <SelectItem value="reading">{t('topic_reading_comprehension')}</SelectItem>
                        <SelectItem value="listening">{t('topic_listening')}</SelectItem>
                        <SelectItem value="writing">{t('topic_writing')}</SelectItem>
                        <SelectItem value="business">{t('topic_business_english')}</SelectItem>
                        <SelectItem value="travel">{t('topic_travel_english')}</SelectItem>
                        <SelectItem value="academic">{t('topic_academic_english')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="level">{t('difficulty_level_label')}</Label>
                    <Select value={quizConfig.level} onValueChange={(value) => setQuizConfig({...quizConfig, level: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder={t('select_level_placeholder')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">{t('level_a1_beginner')}</SelectItem>
                        <SelectItem value="elementary">{t('level_a2_elementary')}</SelectItem>
                        <SelectItem value="intermediate">{t('level_b1_intermediate')}</SelectItem>
                        <SelectItem value="upperintermediate">{t('level_b2_upper_intermediate')}</SelectItem>
                        <SelectItem value="advanced">{t('level_c1_advanced')}</SelectItem>
                        <SelectItem value="proficient">{t('level_c2_proficient')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="questions">{t('number_of_questions_label')}</Label>
                    <Select value={quizConfig.questionCount} onValueChange={(value) => setQuizConfig({...quizConfig, questionCount: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder={t('select_number_placeholder')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="5">{t('questions_count_5')}</SelectItem>
                        <SelectItem value="10">{t('questions_count_10')}</SelectItem>
                        <SelectItem value="15">{t('questions_count_15')}</SelectItem>
                        <SelectItem value="20">{t('questions_count_20')}</SelectItem>
                        <SelectItem value="25">{t('questions_count_25')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="time">{t('time_limit_label')}</Label>
                    <Select value={quizConfig.timeLimit} onValueChange={(value) => setQuizConfig({...quizConfig, timeLimit: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder={t('select_time_placeholder')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="10">{t('time_minutes_10')}</SelectItem>
                        <SelectItem value="15">{t('time_minutes_15')}</SelectItem>
                        <SelectItem value="20">{t('time_minutes_20')}</SelectItem>
                        <SelectItem value="30">{t('time_minutes_30')}</SelectItem>
                        <SelectItem value="45">{t('time_minutes_45')}</SelectItem>
                        <SelectItem value="60">{t('time_minutes_60')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="custom-topic">{t('custom_topic_label')}</Label>
                    <Input 
                      id="custom-topic" 
                      placeholder={t('custom_topic_placeholder')}
                      className="mt-2"
                    />
                  </div>
                </div>

                <div className="flex justify-center">
                  <Button size="lg" onClick={handleStartQuiz} className="px-8">
                    <Play className="h-5 w-5 mr-2" />
                    {t('generate_start_quiz_button')}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Preview */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>{t('quiz_preview_title')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <Target className="h-8 w-8 mx-auto mb-2 text-primary" />
                    <div className="font-medium">{t('topic_preview_label')}</div>
                    <div className="text-sm text-muted-foreground capitalize">{quizConfig.topic}</div>
                  </div>
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <Brain className="h-8 w-8 mx-auto mb-2 text-primary" />
                    <div className="font-medium">{t('level_preview_label')}</div>
                    <div className="text-sm text-muted-foreground capitalize">{quizConfig.level}</div>
                  </div>
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <Clock className="h-8 w-8 mx-auto mb-2 text-primary" />
                    <div className="font-medium">{t('duration_preview_label')}</div>
                    <div className="text-sm text-muted-foreground">{quizConfig.questionCount} {t('questions_unit')} • {quizConfig.timeLimit} {t('minutes_unit')}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </Layout>
    );
  }

  const currentQ = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <Layout>
      <div className="p-4 lg:p-8 pb-20 lg:pb-8">
        <div className="max-w-4xl mx-auto">
          {/* Quiz Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gradient-primary">
                  <Brain className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl lg:text-2xl font-bold">{t('quiz_title_dynamic', { topic: t(`topic_${quizConfig.topic}`) })}</h1>
                  <p className="text-muted-foreground">{t('question_label')} {currentQuestion + 1} {t('of_label')} {questions.length}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span className="font-mono">{formatTime(timeRemaining)}</span>
                </div>
                <Badge variant="secondary" className="bg-learning-progress text-white">
                  {t(`level_${quizConfig.level}`)}
                </Badge>
              </div>
            </div>
            
            <Progress value={progress} className="w-full" />
          </div>

          {!showResult ? (
            /* Question Card */
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  {currentQ.question}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {currentQ.options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleAnswerSelect(index)}
                      className={`w-full p-4 text-left rounded-lg border transition-colors ${
                        selectedAnswer === index
                          ? 'border-primary bg-primary/10'
                          : 'border-border hover:border-primary/50 hover:bg-muted/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          selectedAnswer === index ? 'border-primary bg-primary text-primary-foreground' : 'border-muted-foreground'
                        }`}>
                          {String.fromCharCode(65 + index)}
                        </div>
                        <span>{option}</span>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="flex justify-between pt-4">
                  <Button variant="outline" onClick={handleShowResult}>
                    {t('show_explanation_button')}
                  </Button>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline"
                      disabled={currentQuestion === 0}
                    >
                      {t('previous_button')}
                    </Button>
                    <Button 
                      onClick={handleNextQuestion}
                      disabled={selectedAnswer === null}
                    >
                      {currentQuestion === questions.length - 1 ? t('finish_quiz_button') : t('next_question_button')}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            /* Result Card */
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {selectedAnswer === currentQ.correct ? (
                    <CheckCircle className="h-6 w-6 text-learning-success" />
                  ) : (
                    <X className="h-6 w-6 text-destructive" />
                  )}
                  {selectedAnswer === currentQ.correct ? t('correct_answer_feedback') : t('incorrect_answer_feedback')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className={`p-4 rounded-lg ${selectedAnswer === currentQ.correct ? 'bg-learning-success/10' : 'bg-destructive/10'}`}>
                  <div className="font-medium mb-2">
                    {t('correct_answer_label')}: {String.fromCharCode(65 + currentQ.correct)} - {currentQ.options[currentQ.correct]}
                  </div>
                  <p className="text-muted-foreground">{currentQ.explanation}</p>
                </div>

                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setShowResult(false)}>
                    {t('back_to_question_button')}
                  </Button>
                  <Button onClick={handleNextQuestion}>
                    {currentQuestion === questions.length - 1 ? t('view_results_button') : t('next_question_button')}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Final Results */}
          {currentQuestion === questions.length - 1 && showResult && (
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-6 w-6 text-primary" />
                  {t('quiz_complete_title')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">{calculateScore()}%</div>
                  <p className="text-muted-foreground">
                    {t('quiz_score_summary', { correctAnswers: questions.filter(q => q.userAnswer === q.correct).length, totalQuestions: questions.length })}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <div className="font-medium">{t('score_label')}</div>
                    <div className="text-2xl font-bold text-primary">{calculateScore()}%</div>
                  </div>
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <div className="font-medium">{t('time_taken_label')}</div>
                    <div className="text-2xl font-bold">{formatTime(1800 - timeRemaining)}</div>
                  </div>
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <div className="font-medium">{t('accuracy_label')}</div>
                    <div className="text-2xl font-bold">{Math.round((questions.filter(q => q.userAnswer === q.correct).length / questions.length) * 100)}%</div>
                  </div>
                </div>

                <div className="flex justify-center gap-4">
                  <Button variant="outline" onClick={() => {
                    setIsQuizStarted(false);
                    setCurrentQuestion(0);
                    setSelectedAnswer(null);
                    setShowResult(false);
                  }}>
                    <RotateCcw className="h-4 w-4 mr-2" />
                    {t('take_another_quiz_button')}
                  </Button>
                  <Button>
                    {t('view_detailed_results_button')}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </Layout>
  );
}