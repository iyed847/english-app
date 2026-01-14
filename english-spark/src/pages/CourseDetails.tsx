import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  ArrowLeft,
  Play,
  Clock,
  Users,
  Star,
  CheckCircle,
  Lock,
  BookOpen,
  Target,
  Award,
  MessageCircle
} from "lucide-react";


const courseDataKeys = {
  // Course Titles
  "English Basics": "courses_english_basics_title",
  "Elementary English": "courses_elementary_english_title",
  "Intermediate English": "courses_intermediate_english_title",
  "IELTS Preparation": "courses_ielts_preparation_title",

  // Course Descriptions
  "Start your English journey with fundamental vocabulary, basic grammar, and essential phrases for everyday communication.": "courses_english_basics_description",
  "Build fundamental skills in speaking, listening, reading, and writing with more complex grammar and vocabulary.": "courses_elementary_english_description",
  "Develop confidence in English with complex grammar structures, expanded vocabulary, and real-world communication scenarios.": "courses_intermediate_english_description",
  "Comprehensive IELTS training with practice tests, strategies, and techniques to achieve your target band score.": "courses_ielts_preparation_description",

  // Module Titles
  "Alphabet & Pronunciation": "module_alphabet_pronunciation",
  "Basic Greetings": "module_basic_greetings",
  "Numbers & Time": "module_numbers_time",
  "Family & Friends": "module_family_friends",
  "Daily Activities": "module_daily_activities",
  "Food & Drinks": "module_food_drinks",
  "Colors & Shapes": "module_colors_shapes",
  "Present Simple & Continuous": "module_present_simple_continuous",
  "Past Simple": "module_past_simple",
  "Questions & Answers": "module_questions_answers",
  "Describing People": "module_describing_people",
  "Places & Directions": "module_places_directions",
  "Shopping & Money": "module_shopping_money",
  "Health & Body": "module_health_body",
  "Weather & Seasons": "module_weather_seasons",
  "Perfect Tenses": "module_perfect_tenses",
  "Modal Verbs": "module_modal_verbs",
  "Conditionals": "module_conditionals",
  "Passive Voice": "module_passive_voice",
  "Reported Speech": "module_reported_speech",
  "Phrasal Verbs": "module_phrasal_verbs",
  "Advanced Vocabulary": "module_advanced_vocabulary",
  "Business Communication": "module_business_communication",
  "IELTS Overview & Strategies": "module_ielts_overview_strategies",
  "Listening Section Mastery": "module_listening_section_mastery",
  "Reading Skills & Techniques": "module_reading_skills_techniques",
  "Writing Task 1": "module_writing_task_1",
  "Writing Task 2": "module_writing_task_2",
  "Speaking Test Preparation": "module_speaking_test_preparation",
  "Practice Tests & Mock Exams": "module_practice_tests_mock_exams",

  // Vocabulary Course Titles
  "Beginner Vocabulary": "courses_vocab_beginner_title",
  "Everyday Vocabulary": "courses_vocab_everyday_title",
  "Intermediate Vocabulary": "courses_vocab_intermediate_title",
  "Advanced Vocabulary Course": "courses_vocab_advanced_title",

  // Vocabulary Descriptions
  "Essential words for starting your English journey": "courses_vocab_beginner_description",
  "Words for daily life, work, and travel": "courses_vocab_everyday_description",
  "Expand your expression with synonyms and adjectives": "courses_vocab_intermediate_description",
  "Academic, business, and sophisticated terminology": "courses_vocab_advanced_description",

  // Vocabulary Modules
  "Basic Nouns": "module_basic_nouns",
  "Basic Verbs": "module_basic_verbs",
  // "Colors & Shapes" is already defined above
  // "Numbers & Time" is already defined above
  // "Family & Friends" is already defined above

  "Home & Daily Life": "module_home_daily_life",
  "School & Work": "module_school_work",
  "Hobbies": "module_hobbies",
  "Shopping": "module_shopping_money",
  "Travel Vocabulary": "module_places_directions",

  "Synonyms & Antonyms": "module_synonyms_antonyms",
  "Descriptive Adjectives": "module_descriptive_adjectives",
  "Action Verbs (Advanced)": "module_action_verbs_advanced",
  "Emotion Vocabulary": "module_emotion_vocabulary",
  "Collocations": "module_collocations",

  "Academic Vocabulary": "module_academic_vocabulary",
  "Business English": "module_business_communication",
  "IELTS/TOEFL Vocabulary": "module_ielts_toefl_vocabulary",
  "Technical Terms": "module_technical_terms",
  "Rare Words": "module_rare_words",
};

const courseData = {
  "english-basics": {
    level: "A1",
    title: courseDataKeys["English Basics"],
    description: courseDataKeys["Start your English journey with fundamental vocabulary, basic grammar, and essential phrases for everyday communication."],
    progress: 100,
    lessons: 24,
    duration: "8 weeks",
    enrolled: true,
    completed: true,
    modules: [
      { title: courseDataKeys["Alphabet & Pronunciation"], lessons: 4, completed: true },
      { title: courseDataKeys["Basic Greetings"], lessons: 3, completed: true },
      { title: courseDataKeys["Numbers & Time"], lessons: 4, completed: true },
      { title: courseDataKeys["Family & Friends"], lessons: 3, completed: true },
      { title: courseDataKeys["Daily Activities"], lessons: 4, completed: true },
      { title: courseDataKeys["Food & Drinks"], lessons: 3, completed: true },
      { title: courseDataKeys["Colors & Shapes"], lessons: 3, completed: true }
    ]
  },
  "elementary-english": {
    level: "A2",
    title: courseDataKeys["Elementary English"],
    description: courseDataKeys["Build fundamental skills in speaking, listening, reading, and writing with more complex grammar and vocabulary."],
    progress: 85,
    lessons: 32,
    duration: "10 weeks",
    enrolled: true,
    completed: false,
    modules: [
      { title: courseDataKeys["Present Simple & Continuous"], lessons: 5, completed: true },
      { title: courseDataKeys["Past Simple"], lessons: 4, completed: true },
      { title: courseDataKeys["Questions & Answers"], lessons: 4, completed: true },
      { title: courseDataKeys["Describing People"], lessons: 3, completed: true },
      { title: courseDataKeys["Places & Directions"], lessons: 4, completed: true },
      { title: courseDataKeys["Shopping & Money"], lessons: 4, completed: true },
      { title: courseDataKeys["Health & Body"], lessons: 4, completed: false },
      { title: courseDataKeys["Weather & Seasons"], lessons: 4, completed: false }
    ]
  },
  "intermediate-english": {
    level: "B1",
    title: courseDataKeys["Intermediate English"],
    description: courseDataKeys["Develop confidence in English with complex grammar structures, expanded vocabulary, and real-world communication scenarios."],
    progress: 47,
    lessons: 40,
    duration: "12 weeks",
    enrolled: true,
    completed: false,
    modules: [
      { title: courseDataKeys["Perfect Tenses"], lessons: 6, completed: true },
      { title: courseDataKeys["Modal Verbs"], lessons: 5, completed: true },
      { title: courseDataKeys["Conditionals"], lessons: 5, completed: true },
      { title: courseDataKeys["Passive Voice"], lessons: 4, completed: false },
      { title: courseDataKeys["Reported Speech"], lessons: 5, completed: false },
      { title: courseDataKeys["Phrasal Verbs"], lessons: 5, completed: false },
      { title: courseDataKeys["Advanced Vocabulary"], lessons: 5, completed: false },
      { title: courseDataKeys["Business Communication"], lessons: 5, completed: false }
    ]
  },
  "ielts-preparation": {
    level: "B2+",
    title: courseDataKeys["IELTS Preparation"],
    description: courseDataKeys["Comprehensive IELTS training with practice tests, strategies, and techniques to achieve your target band score."],
    progress: 0,
    lessons: 36,
    duration: "12 weeks",
    enrolled: false,
    completed: false,
    modules: [
      { title: courseDataKeys["IELTS Overview & Strategies"], lessons: 4, completed: false },
      { title: courseDataKeys["Listening Section Mastery"], lessons: 6, completed: false },
      { title: courseDataKeys["Reading Skills & Techniques"], lessons: 6, completed: false },
      { title: courseDataKeys["Writing Task 1"], lessons: 5, completed: false },
      { title: courseDataKeys["Writing Task 2"], lessons: 5, completed: false },
      { title: courseDataKeys["Speaking Test Preparation"], lessons: 6, completed: false },
      { title: courseDataKeys["Practice Tests & Mock Exams"], lessons: 4, completed: false }
    ]
  },
  "vocab-beginner": {
    level: "A1",
    title: courseDataKeys["Beginner Vocabulary"],
    description: courseDataKeys["Essential words for starting your English journey"],
    progress: 0,
    lessons: 20,
    duration: "4 weeks",
    enrolled: false,
    completed: false,
    modules: [
      { title: courseDataKeys["Basic Nouns"], lessons: 4, completed: false },
      { title: courseDataKeys["Basic Verbs"], lessons: 4, completed: false },
      { title: courseDataKeys["Colors & Shapes"], lessons: 4, completed: false },
      { title: courseDataKeys["Numbers & Time"], lessons: 4, completed: false },
      { title: courseDataKeys["Family & Friends"], lessons: 4, completed: false }
    ]
  },
  "vocab-everyday": {
    level: "A2",
    title: courseDataKeys["Everyday Vocabulary"],
    description: courseDataKeys["Words for daily life, work, and travel"],
    progress: 0,
    lessons: 25,
    duration: "5 weeks",
    enrolled: false,
    completed: false,
    modules: [
      { title: courseDataKeys["Home & Daily Life"], lessons: 5, completed: false },
      { title: courseDataKeys["School & Work"], lessons: 5, completed: false },
      { title: courseDataKeys["Hobbies"], lessons: 5, completed: false },
      { title: courseDataKeys["Shopping"], lessons: 5, completed: false },
      { title: courseDataKeys["Travel Vocabulary"], lessons: 5, completed: false }
    ]
  },
  "vocab-intermediate": {
    level: "B1/B2",
    title: courseDataKeys["Intermediate Vocabulary"],
    description: courseDataKeys["Expand your expression with synonyms and adjectives"],
    progress: 0,
    lessons: 25,
    duration: "6 weeks",
    enrolled: false,
    completed: false,
    modules: [
      { title: courseDataKeys["Synonyms & Antonyms"], lessons: 5, completed: false },
      { title: courseDataKeys["Describing Adjectives"], lessons: 5, completed: false },
      { title: courseDataKeys["Action Verbs (Advanced)"], lessons: 5, completed: false },
      { title: courseDataKeys["Emotion Vocabulary"], lessons: 5, completed: false },
      { title: courseDataKeys["Collocations"], lessons: 5, completed: false }
    ]
  },
  "vocab-advanced": {
    level: "C1/C2",
    title: courseDataKeys["Advanced Vocabulary Course"],
    description: courseDataKeys["Academic, business, and sophisticated terminology"],
    progress: 0,
    lessons: 25,
    duration: "8 weeks",
    enrolled: false,
    completed: false,
    modules: [
      { title: courseDataKeys["Academic Vocabulary"], lessons: 5, completed: false },
      { title: courseDataKeys["Business English"], lessons: 5, completed: false },
      { title: courseDataKeys["IELTS/TOEFL Vocabulary"], lessons: 5, completed: false },
      { title: courseDataKeys["Technical Terms"], lessons: 5, completed: false },
      { title: courseDataKeys["Rare Words"], lessons: 5, completed: false }
    ]
  }
};

export default function CourseDetails() {
  const { t } = useTranslation();
  const { courseId } = useParams();
  const navigate = useNavigate();

  const course = courseData[courseId as keyof typeof courseData];

  if (!course) {
    return (
      <Layout>
        <div className="p-8 text-center">
          <h1 className="text-2xl font-bold mb-4">{t('course_not_found_title')}</h1>
          <Button onClick={() => navigate("/courses")}>
            {t('back_to_courses_button')}
          </Button>
        </div>
      </Layout>
    );
  }

  const handleEnrollNow = () => {
    // Navigate to enrollment process
    navigate("/start-learning", { state: { selectedCourse: course } });
  };

  const handleContinueLearning = () => {
    // Navigate to the current lesson
    navigate("/learn", { state: { courseId, resumeLesson: true } });
  };

  const handleStartCourse = () => {
    navigate("/learn", { state: { courseId, startFromBeginning: true } });
  };

  const completedModules = course.modules.filter(module => module.completed).length;
  const totalLessonsCompleted = course.modules
    .filter(module => module.completed)
    .reduce((sum, module) => sum + module.lessons, 0);

  return (
    <Layout>
      <div className="p-4 lg:p-8 pb-20 lg:pb-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <Button
              variant="ghost"
              onClick={() => navigate("/courses")}
              className="mb-4 -ml-2"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              {t('back_to_courses_button')}
            </Button>

            <div className="flex items-start gap-4 mb-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <Badge variant="default" className="text-sm">
                    {course.level}
                  </Badge>
                  {course.completed && (
                    <Badge variant="secondary" className="bg-learning-success text-white">
                      <Award className="h-3 w-3 mr-1" />
                      {t('completed_badge')}
                    </Badge>
                  )}
                  {course.enrolled && !course.completed && (
                    <Badge variant="outline">{t('enrolled_badge')}</Badge>
                  )}
                </div>
                <h1 className="text-3xl lg:text-4xl font-bold mb-2">{t(course.title as keyof typeof courseDataKeys)}</h1>
                <p className="text-muted-foreground text-lg">{t(course.description as keyof typeof courseDataKeys)}</p>
              </div>
            </div>

            {/* Course Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <Clock className="h-6 w-6 mx-auto mb-2 text-primary" />
                <div className="font-semibold">{course.duration}</div>
                <div className="text-sm text-muted-foreground">{t('courses_duration_label')}</div>
              </div>
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <BookOpen className="h-6 w-6 mx-auto mb-2 text-primary" />
                <div className="font-semibold">{course.lessons}</div>
                <div className="text-sm text-muted-foreground">{t('courses_lessons_count_label')}</div>
              </div>
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <Users className="h-6 w-6 mx-auto mb-2 text-primary" />
                <div className="font-semibold">{completedModules}/{course.modules.length}</div>
                <div className="text-sm text-muted-foreground">{t('modules_label')}</div>
              </div>
            </div>
          </div>

          {/* Progress Section */}
          {course.enrolled && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  {t('your_progress_title')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{t('learn_overall_progress')}</span>
                    <span className="font-semibold">{course.progress}%</span>
                  </div>
                  <Progress value={course.progress} className="h-3" />
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{t('lessons_completed_label_full', { count: totalLessonsCompleted })}</span>
                    <span>{t('modules_completed_label_full', { count: completedModules })}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4 mb-8">
            {!course.enrolled ? (
              <Button
                onClick={handleEnrollNow}
                className="flex-1"
                size="lg"
              >
                {t('courses_enroll_now')}
              </Button>
            ) : course.completed ? (
              <Button
                onClick={() => navigate("/learn")}
                variant="outline"
                className="flex-1"
                size="lg"
              >
                <Star className="h-4 w-4 mr-2" />
                {t('courses_review_course')}
              </Button>
            ) : course.progress > 0 ? (
              <Button
                onClick={handleContinueLearning}
                className="flex-1"
                size="lg"
              >
                <Play className="h-4 w-4 mr-2" />
                {t('courses_continue_learning')}
              </Button>
            ) : (
              <Button
                onClick={handleStartCourse}
                className="flex-1"
                size="lg"
              >
                <Play className="h-4 w-4 mr-2" />
                {t('courses_start_course')}
              </Button>
            )}
          </div>

          {/* Course Modules */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                {t('course_modules_title')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {course.modules.map((module, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between p-4 rounded-lg border transition-colors ${module.completed
                      ? 'bg-learning-success/10 border-learning-success/20'
                      : course.enrolled
                        ? 'bg-muted/50 hover:bg-muted'
                        : 'bg-muted/20'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      {module.completed ? (
                        <CheckCircle className="h-5 w-5 text-learning-success" />
                      ) : course.enrolled ? (
                        <Play className="h-5 w-5 text-primary" />
                      ) : (
                        <Lock className="h-5 w-5 text-muted-foreground" />
                      )}
                      <div>
                        <h4 className="font-medium">{t(module.title as keyof typeof courseDataKeys)}</h4>
                        <p className="text-sm text-muted-foreground">
                          {module.lessons} {t('courses_lessons_label')}
                        </p>
                      </div>
                    </div>
                    {module.completed && (
                      <Badge variant="secondary" className="bg-learning-success text-white">
                        {t('completed_badge_module')}
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}