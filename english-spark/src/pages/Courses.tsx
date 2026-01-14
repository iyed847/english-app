import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useNavigate } from "react-router-dom";
import {
  MessageCircle,
  Target,
  Briefcase,
  Plane,
  GraduationCap,
  Clock,
  Users,
  Star,
  Play,
  CheckCircle,
  BookOpen,

} from "lucide-react";
import { useTranslation } from "react-i18next";

const generalEnglishCourses = [
  { id: "english-basics", level: "A1", title: "courses_english_basics_title", description: "courses_english_basics_description", progress: 100, lessons: 24, duration: 8 },
  { id: "elementary-english", level: "A2", title: "courses_elementary_english_title", description: "courses_elementary_english_description", progress: 85, lessons: 32, duration: 10 },
  { id: "intermediate-english", level: "B1", title: "courses_intermediate_english_title", description: "courses_intermediate_english_description", progress: 47, lessons: 40, duration: 12 },
  { id: "upper-intermediate", level: "B2", title: "courses_upper_intermediate_title", description: "courses_upper_intermediate_description", progress: 0, lessons: 48, duration: 14 },
  { id: "advanced-english", level: "C1", title: "courses_advanced_english_title", description: "courses_advanced_english_description", progress: 0, lessons: 56, duration: 16 },
  { id: "mastery-level", level: "C2", title: "courses_mastery_level_title", description: "courses_mastery_level_description", progress: 0, lessons: 64, duration: 18 }
];

const specializedCourses = [
  {
    id: "ielts-preparation",
    title: "courses_ielts_preparation_title",
    category: "courses_ielts_preparation_category",
    description: "courses_ielts_preparation_description",
    icon: Target,
    duration: 12,
    lessons: 36,
    difficulty: "intermediate_plus",
    features: ["courses_ielts_preparation_feature_practice_tests", "courses_ielts_preparation_feature_speaking_mock_tests", "courses_ielts_preparation_feature_writing_feedback", "courses_ielts_preparation_feature_score_prediction"]
  },
  {
    id: "business-english",
    title: "courses_business_english_title",
    category: "courses_business_english_category",
    description: "courses_business_english_description",
    icon: Briefcase,
    duration: 8,
    lessons: 24,
    difficulty: "intermediate",
    features: ["courses_business_english_feature_email_writing", "courses_business_english_feature_meeting_skills", "courses_business_english_feature_presentation_tips", "courses_business_english_feature_negotiation"]
  },
  {
    id: "travel-english",
    title: "courses_travel_english_title",
    category: "courses_travel_english_category",
    description: "courses_travel_english_description",
    icon: Plane,
    duration: 4,
    lessons: 16,
    difficulty: "beginner_plus",
    features: ["courses_travel_english_feature_airport_conversations", "courses_travel_english_feature_hotel_bookings", "courses_travel_english_feature_restaurant_orders", "courses_travel_english_feature_emergency_phrases"]
  },
  {
    id: "academic-english",
    title: "courses_academic_english_title",
    category: "courses_academic_english_category",
    description: "courses_academic_english_description",
    icon: GraduationCap,
    duration: 10,
    lessons: 30,
    difficulty: "advanced",
    features: ["courses_academic_english_feature_essay_writing", "courses_academic_english_feature_research_skills", "courses_academic_english_feature_academic_vocabulary", "courses_academic_english_feature_citation_styles"]
  }
];

const vocabularyCourses = [
  { id: "vocab-beginner", level: "A1", title: "courses_vocab_beginner_title", description: "courses_vocab_beginner_description" },
  { id: "vocab-everyday", level: "A2", title: "courses_vocab_everyday_title", description: "courses_vocab_everyday_description" },
  { id: "vocab-intermediate", level: "B1/B2", title: "courses_vocab_intermediate_title", description: "courses_vocab_intermediate_description" },
  { id: "vocab-advanced", level: "C1/C2", title: "courses_vocab_advanced_title", description: "courses_vocab_advanced_description" }
];

import { LucideIcon } from "lucide-react";
// ... (other imports)

interface Course {
  id: string;
  title: string;
  description: string;
  level?: string;
  progress?: number;
  lessons?: number;
  duration?: number;
  category?: string;
  icon?: LucideIcon;
  difficulty?: string;
  features?: string[];
}

export default function Courses() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleCourseAction = (course: Course, action: string) => {
    if (action === 'details') {
      navigate(`/courses/${course.id}`);
    } else if (action === 'continue' || action === 'start') {
      navigate('/learn', { state: { courseId: course.id } });
    } else if (action === 'review') {
      navigate('/learn', { state: { courseId: course.id, reviewMode: true } });
    } else if (action === 'enroll') {
      navigate('/start-learning', { state: { selectedCourse: course } });
    }
  };

  return (
    <Layout>
      <div className="p-4 lg:p-8 pb-20 lg:pb-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl lg:text-4xl font-bold mb-2">{t("courses_title")}</h1>
            <p className="text-muted-foreground text-lg">
              {t("courses_description")}
            </p>
          </div>

          <div className="mb-8 p-6 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-lg text-white shadow-elevated relative overflow-hidden">
            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl md:text-2xl font-bold mb-2 flex items-center gap-2">
                  <Target className="h-6 w-6" />
                  {t("courses_placement_test_title")}
                </h3>
                <p className="text-white/90 max-w-lg">
                  {t("courses_placement_test_description")}
                </p>
              </div>
              <Button
                onClick={() => navigate("/level-test")}
                variant="secondary"
                size="lg"
                className="whitespace-nowrap bg-white text-violet-600 hover:bg-white/90"
              >
                {t("courses_placement_test_button")}
              </Button>
            </div>

            {/* Background Decorations */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 bg-black/10 rounded-full blur-2xl" />
          </div>

          {/* Current Course Progress */}
          <Card className="mb-8 bg-gradient-primary text-primary-foreground shadow-elevated">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Play className="h-5 w-5" />
                {t("courses_continue_learning")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold">{t("courses_b1_intermediate_english")}</h3>
                    <p className="opacity-90">{t("courses_lesson_past_perfect_tense")}</p>
                  </div>
                  <Badge variant="secondary" className="bg-white/20 text-white">
                    {t("courses_complete_percentage")}
                  </Badge>
                </div>
                <Progress value={47} className="h-3 bg-white/20" />
                <div className="flex items-center gap-4">
                  <Button
                    variant="secondary"
                    className="bg-white/20 hover:bg-white/30 text-white border-white/20"
                    onClick={() => navigate('/learn')}
                  >
                    {t("courses_continue_lesson")}
                  </Button>
                  <span className="text-sm opacity-90">{t("courses_lessons_completed")}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* General English Courses */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <MessageCircle className="h-6 w-6 text-primary" />
              {t("courses_general_english_courses")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {generalEnglishCourses.map((course) => (
                <Card
                  key={course.level}
                  className={`hover:shadow-learning transition-all duration-300 hover:-translate-y-1 cursor-pointer ${course.progress > 0 ? 'border-primary' : ''
                    }`}
                  onClick={() => handleCourseAction(course, 'details')}
                >
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge
                        variant={course.progress > 0 ? "default" : "secondary"}
                        className={course.progress === 100 ? "bg-learning-success" : ""}
                      >
                        {t(`courses_level_${course.level}`)}
                      </Badge>
                      {course.progress === 100 && (
                        <CheckCircle className="h-5 w-5 text-learning-success" />
                      )}
                    </div>
                    <CardTitle className="text-lg">{t(course.title)}</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {t(course.description)}
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        {course.duration} {t("courses_weeks_label")}
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        {course.lessons} {t("courses_lessons_label")}
                      </div>
                    </div>

                    {course.progress > 0 && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>{t("courses_progress_label")}</span>
                          <span className="font-medium">{course.progress}%</span>
                        </div>
                        <Progress value={course.progress} className="h-2" />
                      </div>
                    )}

                    <Button
                      className="w-full"
                      variant={course.progress > 0 ? "default" : "outline"}
                      onClick={(e) => {
                        e.stopPropagation();
                        const action = course.progress === 100 ? 'review' :
                          course.progress > 0 ? 'continue' : 'start';
                        handleCourseAction(course, action);
                      }}
                    >
                      {course.progress === 100 ? t("courses_review_course") :
                        course.progress > 0 ? t("courses_continue_button") : t("courses_start_course")}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Vocabulary Courses */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-emerald-500" />
              {t("courses_vocabulary_section_title")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {vocabularyCourses.map((course) => (
                <Card
                  key={course.id}
                  className="hover:shadow-learning transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                  onClick={() => handleCourseAction(course, 'details')}
                >
                  <CardHeader>
                    <Badge variant="outline" className="w-fit mb-2">{course.level}</Badge>
                    <CardTitle className="text-lg">{t(course.title)}</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {t(course.description)}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <Button
                      className="w-full"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCourseAction(course, 'details');
                      }}
                    >
                      {t("courses_view_details")}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Specialized Courses */}
          <div>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Target className="h-6 w-6 text-accent" />
              {t("courses_specialized_courses")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {specializedCourses.map((course) => {
                const Icon = course.icon;
                return (
                  <Card
                    key={course.id}
                    className="hover:shadow-learning transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                    onClick={() => handleCourseAction(course, 'details')}
                  >
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 rounded-lg bg-accent/10">
                          <Icon className="h-6 w-6 text-accent" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{t(course.title)}</CardTitle>
                          <Badge variant="outline">{t(course.category)}</Badge>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {t(course.description)}
                      </p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div className="text-center">
                          <div className="font-medium">{course.duration} {t("courses_weeks_label")}</div>
                          <div className="text-muted-foreground">{t("courses_duration_label")}</div>
                        </div>
                        <div className="text-center">
                          <div className="font-medium">{course.lessons}</div>
                          <div className="text-muted-foreground">{t("courses_lessons_count_label")}</div>
                        </div>
                        <div className="text-center">
                          <div className="font-medium">{t(course.difficulty)}</div>
                          <div className="text-muted-foreground">{t("courses_level_label")}</div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-medium text-sm">{t("courses_what_youll_learn")}</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          {course.features.map((feature, index) => (
                            <li key={index} className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                              {t(feature)}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Button
                        className="w-full"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCourseAction(course, 'enroll');
                        }}
                      >
                        {t("courses_enroll_now")}
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}