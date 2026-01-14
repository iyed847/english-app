import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress as ProgressBar } from "@/components/ui/progress";
import { 
  Trophy,
  Target,
  Calendar,
  TrendingUp,
  Award,
  Clock,
  Book,
  Star,
  CheckCircle,
  Flame
} from "lucide-react";
import { useTranslation } from "react-i18next";

const achievements = [
  { name: "progress_achievement_first_steps_name", description: "progress_achievement_first_steps_desc", icon: CheckCircle, earned: true },
  { name: "progress_achievement_vocabulary_master_name", description: "progress_achievement_vocabulary_master_desc", icon: Book, earned: true },
  { name: "progress_achievement_speaking_confident_name", description: "progress_achievement_speaking_confident_desc", icon: Target, earned: true },
  { name: "progress_achievement_grammar_guru_name", description: "progress_achievement_grammar_guru_desc", icon: Star, earned: false },
  { name: "progress_achievement_reading_champion_name", description: "progress_achievement_reading_champion_desc", icon: Trophy, earned: false },
  { name: "progress_achievement_streak_master_name", description: "progress_achievement_streak_master_desc", icon: Flame, earned: false }
];

const skillProgress = [
  { skill: "learn_vocabulary_title", level: 65, nextLevel: "B2", pointsToNext: 120 },
  { skill: "learn_grammar_title", level: 45, nextLevel: "B1+", pointsToNext: 180 },
  { skill: "learn_listening_title", level: 70, nextLevel: "B2", pointsToNext: 90 },
  { skill: "learn_speaking_title", level: 30, nextLevel: "B1", pointsToNext: 250 },
  { skill: "learn_reading_title", level: 55, nextLevel: "B1+", pointsToNext: 150 },
  { skill: "learn_writing_title", level: 40, nextLevel: "B1", pointsToNext: 200 }
];

export default function Progress() {
  const { t } = useTranslation();

  return (
    <Layout>
      <div className="p-4 lg:p-8 pb-20 lg:pb-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl lg:text-4xl font-bold mb-2">{t("progress_dashboard_title")}</h1>
            <p className="text-muted-foreground text-lg">
              {t("progress_dashboard_description")}
            </p>
          </div>

          {/* User Profile Card */}
          <Card className="mb-8 bg-gradient-primary text-primary-foreground shadow-elevated">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold">A</span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">{t("progress_user_name")}</h2>
                    <p className="opacity-90">{t("progress_user_level")}</p>
                  </div>
                </div>
                <Badge variant="secondary" className="bg-white/20 text-white">
                  {t("progress_level_badge")}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold">47%</div>
                  <div className="text-sm opacity-90">{t("progress_to_b2_level")}</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">642</div>
                  <div className="text-sm opacity-90">{t("progress_words_learned")}</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">23</div>
                  <div className="text-sm opacity-90">{t("progress_days_streak")}</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">47h</div>
                  <div className="text-sm opacity-90">{t("progress_study_time")}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Skills Progress */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold">{t("progress_skills_progress_title")}</h3>
              
              {skillProgress.map((skill, index) => (
                <Card key={index} className="shadow-card">
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold">{t(`learn_${skill.skill.toLowerCase()}_title`)}</h4>
                        <div className="text-right">
                          <div className="font-bold text-primary">{skill.level}%</div>
                          <div className="text-xs text-muted-foreground">{t("progress_skill_next")} {skill.nextLevel}</div>
                        </div>
                      </div>
                      <ProgressBar value={skill.level} className="h-3" />
                      <div className="text-sm text-muted-foreground">
                        {skill.pointsToNext} {t("progress_points_to_next_level")}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Achievements & Activity */}
            <div className="space-y-6">
              {/* Achievements */}
              <div>
                <h3 className="text-2xl font-bold mb-4">{t("progress_achievements_title")}</h3>
                <Card className="shadow-card">
                  <CardContent className="p-6">
                    <div className="grid grid-cols-2 gap-4">
                      {achievements.map((achievement, index) => {
                        const Icon = achievement.icon;
                        return (
                          <div 
                            key={index}
                            className={`flex flex-col items-center text-center p-4 rounded-lg border ${
                              achievement.earned 
                                ? 'border-learning-success bg-learning-success/10' 
                                : 'border-muted bg-muted/30'
                            }`}
                          >
                            <Icon className={`h-8 w-8 mb-2 ${
                              achievement.earned ? 'text-learning-success' : 'text-muted-foreground'
                            }`} />
                            <h4 className={`font-semibold text-sm ${
                              achievement.earned ? '' : 'text-muted-foreground'
                            }`}>
                              {t(achievement.name)}
                            </h4>
                            <p className="text-xs text-muted-foreground">
                              {t(achievement.description)}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Weekly Activity */}
              <div>
                <h3 className="text-2xl font-bold mb-4">{t("progress_this_week_title")}</h3>
                <Card className="shadow-card">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Clock className="h-5 w-5 text-primary" />
                          <span>{t("progress_study_time_label")}</span>
                        </div>
                        <span className="font-bold">5h 30m</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Target className="h-5 w-5 text-learning-success" />
                          <span>{t("progress_lessons_completed_label")}</span>
                        </div>
                        <span className="font-bold">12</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="h-5 w-5 text-accent" />
                          <span>{t("progress_xp_earned_label")}</span>
                        </div>
                        <span className="font-bold">1,240</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Flame className="h-5 w-5 text-destructive" />
                          <span>{t("progress_current_streak_label")}</span>
                        </div>
                        <span className="font-bold">23 {t("progress_days_label")}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Goals */}
              <div>
                <h3 className="text-2xl font-bold mb-4">{t("progress_goals_title")}</h3>
                <Card className="shadow-card">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium">{t("progress_daily_study_goal")}</span>
                          <span className="text-sm text-muted-foreground">25/30 min</span>
                        </div>
                        <ProgressBar value={83} className="h-2" />
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium">{t("progress_weekly_xp_goal")}</span>
                          <span className="text-sm text-muted-foreground">1,240/2,000 {t('games_xp_label')}</span>
                        </div>
                        <ProgressBar value={62} className="h-2" />
                      </div>
                    </div>
                    <Button className="w-full mt-4">
                      {t("progress_update_goals_button")}
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}