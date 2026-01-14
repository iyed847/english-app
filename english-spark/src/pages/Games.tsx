import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Gamepad2,
  Volume2,
  Target,
  Zap,
  Trophy,
  Users,
  Play,
  Star,
  Clock,
  Headphones,
  Grid3X3
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { LucideIcon } from "lucide-react";

const statusColors: Record<string, string> = {
  "popular": "bg-primary", // This uses the translation key directly, but the lookup happens before t()
  "games_status_classic": "bg-secondary",
  "games_status_brain_teaser": "bg-learning-progress",
  "games_status_audio_focus": "bg-accent",
  "difficulty_advanced": "bg-destructive",
  "games_status_multiplayer": "bg-learning-success",
  "games_status_speed_round": "bg-learning-warning",
  "games_status_scenario": "bg-learning-info",
  "games_status_professional": "bg-muted-foreground"
};

interface Game {
  title: string;
  description: string;
  icon: LucideIcon;
  difficulty: string; // This will now be a translation key
  timeLimit: string;
  maxScore: string | number;
  status: string; // This will now be a translation key
  route: string;
}

interface GameCardProps {
  games: Game[];
}

function GameCard({ games }: GameCardProps) {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {games.map((game) => {
        const Icon = game.icon;
        return (
          <Card key={game.title} className="hover:shadow-learning transition-all duration-300 hover:-translate-y-1">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{t(game.title)}</CardTitle>
                </div>
                <Badge
                  variant="secondary"
                  className={`text-white ${statusColors[game.status as keyof typeof statusColors]}`}
                >
                  {t(game.status)}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {t(game.description)}
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-2 text-sm">
                <div className="text-center">
                  <div className="font-medium">{t(game.difficulty)}</div>
                  <div className="text-muted-foreground text-xs">{t("games_difficulty_label")}</div>
                </div>
                <div className="text-center">
                  <div className="font-medium">
                    {game.timeLimit === "games_time_limit_live" ? t("games_time_limit_live") :
                      (game.timeLimit === "90" ? t("games_time_seconds", { count: parseInt(game.timeLimit) }) :
                        t("games_time_minutes", { count: parseInt(game.timeLimit) }))}
                  </div>
                  <div className="text-muted-foreground text-xs">{t("games_time_label")}</div>
                </div>
                <div className="text-center">
                  <div className="font-medium">{game.maxScore}</div>
                  <div className="text-muted-foreground text-xs">{t("games_max_score_label")}</div>
                </div>
              </div>

              <Button
                className="w-full"
                onClick={() => game.route !== "#" && navigate(game.route)}
                disabled={game.route === "#"}
              >
                {game.route === "#" ? t("games_coming_soon_button") : t("games_play_now_button")}
              </Button>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

const wordGames = [
  {
    title: "games_word_scramble_title",
    description: "games_word_scramble_description",
    icon: Zap,
    difficulty: "difficulty_easy",
    timeLimit: "2",
    maxScore: 100,
    status: "popular",
    route: "/games/word-scramble"
  },
  {
    title: "games_hangman_title",
    description: "games_hangman_description",
    icon: Target,
    difficulty: "difficulty_medium",
    timeLimit: "5",
    maxScore: 150,
    status: "games_status_classic",
    route: "/games/hangman"
  },
  {
    title: "games_crossword_puzzle_title",
    description: "games_crossword_puzzle_description",
    icon: Grid3X3,
    difficulty: "difficulty_hard",
    timeLimit: "10",
    maxScore: 200,
    status: "games_status_brain_teaser",
    route: "/games/crossword"
  }
];

const listeningChallenges = [
  {
    title: "games_identify_phrase_title",
    description: "games_identify_phrase_description",
    icon: Headphones,
    difficulty: "difficulty_medium",
    timeLimit: "3",
    maxScore: 120,
    status: "games_status_audio_focus",
    route: "#"
  },
  {
    title: "games_accent_challenge_title",
    description: "games_accent_challenge_description",
    icon: Volume2,
    difficulty: "difficulty_hard",
    timeLimit: "5",
    maxScore: 180,
    status: "difficulty_advanced",
    route: "#"
  }
];

const grammarBattles = [
  {
    title: "games_grammar_duel_title",
    description: "games_grammar_duel_description",
    icon: Users,
    difficulty: "difficulty_medium",
    timeLimit: "games_time_limit_live",
    maxScore: "∞",
    status: "games_status_multiplayer",
    route: "/games/grammar-duel"
  },
  {
    title: "games_tense_master_title",
    description: "games_tense_master_description",
    icon: Zap,
    difficulty: "difficulty_hard",
    timeLimit: "90",
    maxScore: 300,
    status: "games_status_speed_round",
    route: "#"
  }
];

const speakingMissions = [
  {
    title: "games_restaurant_order_title",
    description: "games_restaurant_order_description",
    icon: Play,
    difficulty: "difficulty_easy",
    timeLimit: "3",
    maxScore: 100,
    status: "games_status_scenario",
    route: "/games/restaurant-order"
  },
  {
    title: "games_job_interview_title",
    description: "games_job_interview_description",
    icon: Target,
    difficulty: "difficulty_hard",
    timeLimit: "5",
    maxScore: 250,
    status: "games_status_professional",
    route: "#"
  }
];

export default function Games() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  return (
    <Layout>
      <div className="p-4 lg:p-8 pb-20 lg:pb-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-gradient-accent">
                <Gamepad2 className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-3xl lg:text-4xl font-bold">{t("games_title")}</h1>
            </div>
            <p className="text-muted-foreground text-lg">
              {t("games_description")}
            </p>
          </div>

          {/* Daily Challenge */}
          <Card className="mb-8 bg-gradient-success text-white shadow-elevated">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5" />
                {t("games_daily_challenge_title")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold">{t("games_daily_challenge_description")}</h3>
                  <p className="opacity-90">{t("games_daily_challenge_task")}</p>
                </div>
                <div className="flex items-center gap-4">
                  <Button variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-white/20">
                    {t("games_start_challenge_button")}
                  </Button>
                  <div className="flex items-center gap-2 text-sm opacity-90">
                    <Clock className="h-4 w-4" />
                    <span>{t("games_resets_in")} {t("games_resets_time")}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-8">
            {/* Word Games */}
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Zap className="h-6 w-6 text-primary" />
                {t("games_word_games_title")}
              </h2>
              <GameCard games={wordGames} />
            </div>

            {/* Listening Challenges */}
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Volume2 className="h-6 w-6 text-accent" />
                {t("games_listening_challenges_title")}
              </h2>
              <GameCard games={listeningChallenges} />
            </div>

            {/* Grammar Battles */}
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Users className="h-6 w-6 text-learning-success" />
                {t("games_grammar_battles_title")}
              </h2>
              <GameCard games={grammarBattles} />
            </div>

            {/* Speaking Missions */}
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Target className="h-6 w-6 text-learning-progress" />
                {t("games_speaking_missions_title")}
              </h2>
              <GameCard games={speakingMissions} />
            </div>
          </div>

          {/* Leaderboard Preview */}
          <Card className="mt-8 shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-accent" />
                {t("games_weekly_leaderboard_title")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { rank: 1, name: t("games_player_alex_john_johnson"), score: 2840, avatar: "A" },
                  { rank: 2, name: t("games_player_sarah_chen"), score: 2650, avatar: "S" },
                  { rank: 3, name: t("games_player_mike_wilson"), score: 2420, avatar: "M" },
                  { rank: 4, name: t("games_player_you"), score: 1990, avatar: "Y", isUser: true }
                ].map((player) => (
                  <div
                    key={player.rank}
                    className={`flex items-center justify-between p-3 rounded-lg ${player.isUser ? 'bg-primary/10 border border-primary' : 'bg-muted/30'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${player.rank === 1 ? 'bg-accent text-white' :
                          player.rank === 2 ? 'bg-muted-foreground text-white' :
                            player.rank === 3 ? 'bg-learning-warning text-white' :
                              'bg-primary text-white'
                        }`}>
                        {player.rank <= 3 ? player.rank : player.avatar}
                      </div>
                      <div>
                        <div className={`font-medium ${player.isUser ? 'text-primary' : ''}`}>
                          {player.name}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {t("games_rank_label")} {player.rank}
                        </div>
                      </div>
                    </div>
                    <div className={`font-bold ${player.isUser ? 'text-primary' : ''}`}>
                      {player.score.toLocaleString()} {t("games_xp_label")}
                    </div>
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