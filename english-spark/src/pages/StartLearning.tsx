import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Brain,
  Target,
  Clock,
  Users,
  Play,
  Star,
  CheckCircle,
  ArrowRight,
  BookOpen,
  MessageCircle,
  Mic,
  PenTool
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { t } from "i18next";

export default function StartLearning() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const skillLevels = [
    {
      level: "A1",
      title: t("level_beginner_title"),
      description: t("level_beginner_description"),
      features: [t("level_beginner_feature1"), t("level_beginner_feature2"), t("level_beginner_feature3"), t("level_beginner_feature4")],
      duration: t("level_beginner_duration"), // Changed to t() if it's a key, original code was string literal "level_beginner_duration" which is likely a bug too if it was meant to be a key? 
      // Wait, original code was `duration: "level_beginner_duration"`. This is a KEY string.
      // But looking at how it is used: `{level.duration.split('-')[0]}`.
      // If "level_beginner_duration" is the string, split('-') might fail if the key doesn't contain '-'.
      // Let's check ar.json for "level_beginner_duration": "2-3 أشهر". It has a dash.
      // So logic expects the TRANSLATED string to have a dash.
      // So it MUST be t("level_beginner_duration").
      // Original code: `duration: "level_beginner_duration"` -> This is just the KEY.
      // Inside render: `{level.duration.split('-')[0]}` -> "level_beginner_duration".split('-') -> ["level_beginner_duration"].
      // This produces "level_beginner_duration" in the UI for duration.
      // This looks like a BUG in the original code AND it wasn't translated.
      // I will fix it to `t("level_beginner_duration")`.
      recommended: false
    },
    {
      level: "A2",
      title: t("level_elementary_title"),
      description: t("level_elementary_description"),
      features: [t("level_elementary_feature1"), t("level_elementary_feature2"), t("level_elementary_feature3"), t("level_elementary_feature4")],
      duration: t("level_elementary_duration"),
      recommended: false
    },
    {
      level: "B1",
      title: t("level_intermediate_title"),
      description: t("level_intermediate_description"),
      features: [t("level_intermediate_feature1"), t("level_intermediate_feature2"), t("level_intermediate_feature3"), t("level_intermediate_feature4")],
      duration: t("level_intermediate_duration"),
      recommended: true
    },
    {
      level: "B2",
      title: t("level_upper_intermediate_title"),
      description: t("level_upper_intermediate_description"),
      features: [t("level_upper_intermediate_feature1"), t("level_upper_intermediate_feature2"), t("level_upper_intermediate_feature3"), t("level_upper_intermediate_feature4")],
      duration: t("level_upper_intermediate_duration"),
      recommended: false
    }
  ];

  const learningGoals = [
    {
      icon: MessageCircle,
      title: t("goal_conversation_skills_title"),
      description: t("goal_conversation_skills_description"),
      color: "text-blue-500"
    },
    {
      icon: BookOpen,
      title: t("goal_reading_writing_title"),
      description: t("goal_reading_writing_description"),
      color: "text-green-500"
    },
    {
      icon: Mic,
      title: t("goal_pronunciation_title"),
      description: t("goal_pronunciation_description"),
      color: "text-purple-500"
    },
    {
      icon: Target,
      title: t("goal_exam_preparation_title"),
      description: t("goal_exam_preparation_description"),
      color: "text-red-500"
    },
    {
      icon: PenTool,
      title: t("goal_business_english_title"),
      description: t("goal_business_english_description"),
      color: "text-orange-500"
    }
  ];

  return (
    <Layout>
      <div className="p-4 lg:p-8 pb-20 lg:pb-8">
        <div className="max-w-4xl mx-auto">

          {/* Hero Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-primary mb-6">
              <Brain className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold mb-4">
              {t('start_journey_hero_title')}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('start_journey_hero_description')}
            </p>
          </div>

          {/* Learning Goals */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center">{t('main_goal_question')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {learningGoals.map((goal) => {
                const Icon = goal.icon;
                return (
                  <Card
                    key={goal.title}
                    className="cursor-pointer hover:shadow-learning transition-all duration-300 hover:-translate-y-1 hover:border-primary"
                  >
                    <CardContent className="p-6">
                      <div className="flex flex-col items-center text-center space-y-3">
                        <div className="p-3 rounded-full bg-muted">
                          <Icon className={`h-6 w-6 ${goal.color}`} />
                        </div>
                        <h3 className="font-semibold">{t(goal.title)}</h3>
                        <p className="text-sm text-muted-foreground">
                          {t(goal.description)}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Skill Level Assessment */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center">{t('choose_level_question')}</h2>
            <div className="space-y-4">
              {skillLevels.map((level) => (
                <Card
                  key={level.level}
                  className={`cursor-pointer hover:shadow-learning transition-all duration-300 hover:-translate-y-1 ${level.recommended ? 'border-primary ring-2 ring-primary/20' : 'hover:border-primary'
                    }`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <Badge
                          variant={level.recommended ? "default" : "secondary"}
                          className="text-lg px-3 py-1"
                        >
                          {level.level}
                        </Badge>
                        <div>
                          <h3 className="text-xl font-bold flex items-center gap-2">
                            {t(level.title)}
                            {level.recommended && (
                              <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                            )}
                          </h3>
                          <p className="text-muted-foreground">{t(level.description)}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                          <Clock className="h-4 w-4" />
                          {level.duration.split('-')[0]}-{level.duration.split('-')[1].split(' ')[0]} {t('months_unit')}
                        </div>
                        {level.recommended && (
                          <Badge variant="outline" className="border-primary text-primary">
                            {t('recommended_label')}
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {level.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-learning-success" />
                          {t(feature)}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Quick Level Test */}
          <Card className="mb-8 bg-gradient-subtle">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2">
                <Target className="h-6 w-6 text-accent" />
                {t('not_sure_level_title')}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-muted-foreground">
                {t('not_sure_level_description')}
              </p>
              <Button variant="outline" className="hover:bg-accent hover:text-accent-foreground">
                {t('take_level_test_button')}
              </Button>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="px-8"
              onClick={() => navigate('/courses')}
            >
              <Play className="h-5 w-5 mr-2" />
              {t('start_learning_now_button')}
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="px-8"
              onClick={() => navigate('/login')}
            >
              <Users className="h-5 w-5 mr-2" />
              {t('sign_in_to_continue_button')}
            </Button>
          </div>

        </div>
      </div>
    </Layout>
  );
}