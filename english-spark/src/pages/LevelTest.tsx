import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Brain,
  Clock,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Target,
  Award
} from "lucide-react";
import { levelTestQuestions as levelTestQuestionsData } from "@/data/levelTestQuestions";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { t } from "i18next";

export default function LevelTest() {
  const { t } = useTranslation();

  // Use questions from data file but map them to include translated text
  const questions = levelTestQuestionsData.map(q => ({
    ...q,
    question: t(`${q.translationKey}_question`),
    options: [
      t(`${q.translationKey}_option1`),
      t(`${q.translationKey}_option2`),
      t(`${q.translationKey}_option3`),
      t(`${q.translationKey}_option4`)
    ]
  }));

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [estimatedLevel, setEstimatedLevel] = useState("A1");
  const navigate = useNavigate();

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNext = () => {
    if (selectedAnswer === null) return;

    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);

    if (currentQuestion === questions.length - 1) {
      // Calculate results
      const correctAnswers = newAnswers.reduce((total, answer, index) => {
        return total + (answer === questions[index].correct ? 1 : 0);
      }, 0);

      setScore(correctAnswers);

      // Determine level based on score (30 questions total)
      // 0-5: A1
      // 6-10: A2
      // 11-15: B1
      // 16-20: B2
      // 21-25: C1
      // 26-30: C2
      if (correctAnswers >= 26) setEstimatedLevel("C2");
      else if (correctAnswers >= 21) setEstimatedLevel("C1");
      else if (correctAnswers >= 16) setEstimatedLevel("B2");
      else if (correctAnswers >= 11) setEstimatedLevel("B1");
      else if (correctAnswers >= 6) setEstimatedLevel("A2");
      else setEstimatedLevel("A1");

      setIsCompleted(true);
    } else {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedAnswer(answers[currentQuestion - 1] || null);
      setAnswers(answers.slice(0, -1));
    }
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (isCompleted) {
    return (
      <Layout>
        <div className="p-4 lg:p-8 pb-20 lg:pb-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-primary mb-6">
                <Award className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-3xl lg:text-4xl font-bold mb-4">
                {t('level_test_complete_title')}
              </h1>
              <p className="text-lg text-muted-foreground">
                {t('level_test_complete_description')}
              </p>
            </div>

            <Card className="mb-8">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div>
                    <div className="text-6xl font-bold text-primary mb-2">
                      {estimatedLevel}
                    </div>
                    <h2 className="text-2xl font-bold mb-2">
                      {t('level_test_estimated_level_title')}
                    </h2>
                    <p className="text-muted-foreground">
                      {t('level_test_score_summary', { score, total: questions.length })}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-learning-success">{score}</div>
                      <div className="text-sm text-muted-foreground">{t('wordscramble_correct_label')}</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-accent">{estimatedLevel}</div>
                      <div className="text-sm text-muted-foreground">{t('courses_level_label')}</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary">85%</div>
                      <div className="text-sm text-muted-foreground">{t('accuracy_label')}</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-semibold">{t('level_test_recommendations_title')}</h3>
                    <div className="text-left space-y-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-learning-success" />
                        <span className="text-sm">{t('level_test_recommendation1', { level: estimatedLevel })}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-learning-success" />
                        <span className="text-sm">{t('level_test_recommendation2')}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-learning-success" />
                        <span className="text-sm">{t('level_test_recommendation3')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => navigate('/courses')}
                className="px-8"
              >
                {t('level_test_start_course_button', { level: estimatedLevel })}
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate('/start-learning')}
                className="px-8"
              >
                {t('level_test_back_to_setup_button')}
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
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-primary mb-6">
              <Target className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold mb-2">
              {t('level_test_main_title')}
            </h1>
            <p className="text-muted-foreground">
              {t('level_test_main_description', { count: questions.length })}
            </p>
          </div>

          {/* Progress */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">
                {t('question_label')} {currentQuestion + 1} {t('of_label')} {questions.length}
              </span>
              <span className="text-sm text-muted-foreground">
                {Math.round(progress)}{t('percent_complete_label')}
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Question Card */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">
                  {t('question_label')} {currentQuestion + 1}
                </CardTitle>
                <Badge variant="outline">
                  {questions[currentQuestion].level} {t('courses_level_label')}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <h2 className="text-lg font-medium">
                {t(questions[currentQuestion].question)}
              </h2>

              <div className="space-y-3">
                {questions[currentQuestion].options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all duration-200 ${selectedAnswer === index
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50 hover:bg-muted/50'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedAnswer === index
                          ? 'border-primary bg-primary'
                          : 'border-muted-foreground'
                          }`}
                      >
                        {selectedAnswer === index && (
                          <div className="w-3 h-3 rounded-full bg-white" />
                        )}
                      </div>
                      <span>{t(option)}</span>
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              {t('previous_button')}
            </Button>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              {t('level_test_time_estimate')}
            </div>

            <Button
              onClick={handleNext}
              disabled={selectedAnswer === null}
            >
              {currentQuestion === questions.length - 1 ? t('finish_button') : t('next_button')}
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}