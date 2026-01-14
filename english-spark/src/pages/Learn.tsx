import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  BookOpen, 
  Volume2, 
  Mic, 
  PenTool, 
  Target,
  MessageSquare,
  Brain
} from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Learn() {
  const { t } = useTranslation();

  const skillAreas = [
    {
      title: t("learn_vocabulary_title"),
      description: t("learn_vocabulary_description"),
      icon: BookOpen,
      progress: 65,
      features: [t("learn_vocabulary_feature_daily_words"), t("learn_vocabulary_feature_flashcards"), t("learn_vocabulary_feature_spaced_repetition"), t("learn_vocabulary_feature_word_games")]
    },
    {
      title: t("learn_grammar_title"),
      description: t("learn_grammar_description"),
      icon: Target,
      progress: 45,
      features: [t("learn_grammar_feature_interactive_lessons"), t("learn_grammar_feature_practice_exercises"), t("learn_grammar_feature_grammar_quizzes"), t("learn_grammar_feature_rule_explanations")]
    },
    {
      title: t("learn_listening_title"),
      description: t("learn_listening_description"),
      icon: Volume2,
      progress: 70,
      features: [t("learn_listening_feature_audio_practice"), t("learn_listening_feature_podcasts"), t("learn_listening_feature_video_lessons"), t("learn_listening_feature_speed_adjustment")]
    },
    {
      title: t("learn_speaking_title"),
      description: t("learn_speaking_description"),
      icon: Mic,
      progress: 30,
      features: [t("learn_speaking_feature_ai_voice_coach"), t("learn_speaking_feature_pronunciation_scoring"), t("learn_speaking_feature_speech_recognition"), t("learn_speaking_feature_accent_training")]
    },
    {
      title: t("learn_reading_title"),
      description: t("learn_reading_description"),
      icon: MessageSquare,
      progress: 55,
      features: [t("learn_reading_feature_short_stories"), t("learn_reading_feature_news_articles"), t("learn_reading_feature_comprehension_tests"), t("learn_reading_feature_reading_speed")]
    },
    {
      title: t("learn_writing_title"),
      description: t("learn_writing_description"),
      icon: PenTool,
      progress: 40,
      features: [t("learn_writing_feature_ai_feedback"), t("learn_writing_feature_guided_tasks"), t("learn_writing_feature_writing_prompts"), t("learn_writing_feature_grammar_check")]
    },
    {
      title: t("learn_idioms_phrasal_verbs_title"),
      description: t("learn_idioms_phrasal_verbs_description"),
      icon: Brain,
      progress: 25,
      features: [t("learn_idioms_phrasal_verbs_feature_interactive_lessons"), t("learn_idioms_phrasal_verbs_feature_daily_idioms"), t("learn_idioms_phrasal_verbs_feature_context_examples"), t("learn_idioms_phrasal_verbs_feature_usage_practice")]
    }
  ];

  return (
    <Layout>
      <div className="p-4 lg:p-8 pb-20 lg:pb-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl lg:text-4xl font-bold mb-2">{t("learn_title")}</h1>
            <p className="text-muted-foreground text-lg">
              {t("learn_description")}
            </p>
          </div>

          {/* Overall Progress */}
          <Card className="mb-8 shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                {t("learn_overall_progress")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{t("learn_english_level")}</span>
                  <span className="text-sm text-muted-foreground">{t("learn_complete_percentage")}</span>
                </div>
                <Progress value={47} className="h-3" />
                <p className="text-sm text-muted-foreground">
                  {t("learn_progress_tip")}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Skill Areas Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillAreas.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <Card key={index} className="hover:shadow-learning transition-all duration-300 hover:-translate-y-1">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle className="text-lg">{skill.title}</CardTitle>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {skill.description}
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>{t("learn_skill_progress")}</span>
                        <span className="font-medium">{skill.progress}%</span>
                      </div>
                      <Progress value={skill.progress} className="h-2" />
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="font-medium text-sm">{t("features")}</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {skill.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <Button className="w-full">
                      {t("learn_start_learning_button")}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Daily Challenge */}
          <Card className="mt-8 bg-gradient-primary text-primary-foreground shadow-elevated">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                {t("learn_today_challenge_title")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <p>{t("learn_today_challenge_description")}</p>
                <div className="flex items-center gap-4">
                  <Button variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-white/20">
                    {t("learn_start_challenge_button")}
                  </Button>
                  <span className="text-sm opacity-90">{t("learn_challenge_time")}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}