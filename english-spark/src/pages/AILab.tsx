import { useTranslation } from 'react-i18next';
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  MessageCircle, 
  Mic, 
  FileText, 
  Brain,
  Users,
  PenTool,
  Sparkles,
  Zap
} from "lucide-react";

const aiToolKeys = {
  // Titles
  "AI Chat Tutor": "ai_chat_tutor_title",
  "Pronunciation Coach": "pronunciation_coach_title",
  "Grammar Checker": "grammar_checker_title",
  "AI Quiz Generator": "ai_quiz_generator_title",
  "Speaking Scenarios": "speaking_scenarios_title",
  "Writing Evaluator": "writing_evaluator_title",

  // Descriptions
  "Practice real conversations with an AI that corrects and guides you": "ai_chat_tutor_description",
  "Speak and get instant feedback on your pronunciation": "pronunciation_coach_description",
  "Paste text and get corrections with detailed explanations": "grammar_checker_description",
  "Choose topic and level to get instant personalized quizzes": "ai_quiz_generator_description",
  "Simulated real-world dialogues for practical situations": "speaking_scenarios_description",
  "Get an analysis of your writing with CEFR level and word-by-word feedback": "writing_evaluator_description",

  // Features (some might be shared)
  "Real-time corrections": "real_time_corrections",
  "Grammar feedback": "grammar_feedback",
  "Conversation practice": "conversation_practice",
  "Personalized tips": "personalized_tips",
  "Speech recognition": "speech_recognition",
  "Accent scoring": "accent_scoring",
  "Phonetic analysis": "phonetic_analysis",
  "Practice exercises": "practice_exercises",
  "Error detection": "error_detection",
  "Detailed explanations": "detailed_explanations",
  "Improvement suggestions": "improvement_suggestions",
  "Style recommendations": "style_recommendations",
  "Custom topics": "custom_topics",
  "Adaptive difficulty": "adaptive_difficulty",
  "Instant feedback": "instant_feedback",
  "Progress tracking": "progress_tracking",
  "Job interviews": "job_interviews",
  "Travel scenarios": "travel_scenarios",
  "Business meetings": "business_meetings",
  "Social conversations": "social_conversations",
  "CEFR level analysis": "cefr_level_analysis",
  "Word-level feedback": "word_level_feedback",
  "POS tagging": "pos_tagging",
  "Vocabulary suggestions": "vocabulary_suggestions",

  // Statuses
  "Popular": "popular",
  "New": "new",
  "Essential": "essential",
  "Smart": "smart",
  "Practical": "practical",

  // Difficulties
  "All Levels": "all_levels",
  "Beginner+": "beginner_plus",
  "Intermediate+": "intermediate_plus",
  "Intermediate": "intermediate",
};

const aiTools = [
  {
    title: "AI Chat Tutor",
    description: "Practice real conversations with an AI that corrects and guides you",
    icon: MessageCircle,
    features: ["Real-time corrections", "Grammar feedback", "Conversation practice", "Personalized tips"],
    status: "Popular",
    difficulty: "All Levels"
  },
  {
    title: "Pronunciation Coach",
    description: "Speak and get instant feedback on your pronunciation",
    icon: Mic,
    features: ["Speech recognition", "Accent scoring", "Phonetic analysis", "Practice exercises"],
    status: "New",
    difficulty: "Beginner+"
  },
  {
    title: "Grammar Checker",
    description: "Paste text and get corrections with detailed explanations",
    icon: FileText,
    features: ["Error detection", "Detailed explanations", "Improvement suggestions", "Style recommendations"],
    status: "Essential",
    difficulty: "All Levels"
  },
  {
    title: "AI Quiz Generator",
    description: "Choose topic and level to get instant personalized quizzes",
    icon: Brain,
    features: ["Custom topics", "Adaptive difficulty", "Instant feedback", "Progress tracking"],
    status: "Smart",
    difficulty: "Intermediate+"
  },
  {
    title: "Speaking Scenarios",
    description: "Simulated real-world dialogues for practical situations",
    icon: Users,
    features: ["Job interviews", "Travel scenarios", "Business meetings", "Social conversations"],
    status: "Practical",
    difficulty: "Intermediate"
  },
  {
    title: "Writing Evaluator",
    description: "Get an analysis of your writing with CEFR level and word-by-word feedback",
    icon: PenTool,
    features: ["CEFR level analysis", "Word-level feedback", "POS tagging", "Vocabulary suggestions"],
    status: "New",
    difficulty: "All Levels"
  }
];

const statusColors = {
  "Popular": "bg-gradient-primary",
  "New": "bg-learning-success",
  "Essential": "bg-accent",
  "Smart": "bg-learning-progress",
  "Practical": "bg-secondary",
  "Advanced": "bg-destructive"
};

export default function AILab() {
  const { t } = useTranslation();
  return (
    <Layout>
      <div className="p-4 lg:p-8 pb-20 lg:pb-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-gradient-primary">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-3xl lg:text-4xl font-bold">{t('ai_lab_title')}</h1>
            </div>
            <p className="text-muted-foreground text-lg">
              {t('ai_lab_description')}
            </p>
          </div>

          {/* Featured Tool */}
          <Card className="mb-8 bg-gradient-primary text-primary-foreground shadow-elevated">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  {t('featured_ai_chat_tutor')}
                </CardTitle>
                <Badge variant="secondary" className="bg-white/20 text-white">
                  {t('most_popular')}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p>{t('ai_chat_tutor_featured_description')}</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    t('real_time_feedback'),
                    t('natural_conversations'),
                    t('personalized_learning'),
                    t('available_24_7')
                  ].map((feature) => (
                    <span key={feature} className="px-3 py-1 bg-white/20 rounded-full text-sm">
                      {feature}
                    </span>
                  ))}
                </div>
                <Button 
                  variant="secondary" 
                  className="bg-white/20 hover:bg-white/30 text-white border-white/20"
                  onClick={() => window.location.href = "/ai-lab/chat-tutor"}
                >
                  {t('start_chatting_now')}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* AI Tools Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {aiTools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Card key={tool.title} className="hover:shadow-learning transition-all duration-300 hover:-translate-y-1">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{t(aiToolKeys[tool.title as keyof typeof aiToolKeys])}</CardTitle>
                          <Badge 
                            variant="secondary" 
                            className={`mt-1 text-white ${statusColors[tool.status as keyof typeof statusColors]}`}
                          >
                            {t(aiToolKeys[tool.status as keyof typeof aiToolKeys])}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {t(aiToolKeys[tool.description as keyof typeof aiToolKeys])}
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                  <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">{t('difficulty')}:</span>
                        <span className="text-primary">{t(aiToolKeys[tool.difficulty as keyof typeof aiToolKeys])}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="font-medium text-sm">{t('features')}:</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {tool.features.map((feature, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                            {t(aiToolKeys[feature as keyof typeof aiToolKeys])}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <Button 
                      className="w-full"
                      onClick={() => {
                        const routes = {
                          "AI Chat Tutor": "/ai-lab/chat-tutor",
                          "Pronunciation Coach": "/ai-lab/pronunciation-coach", 
                          "Grammar Checker": "/ai-lab/grammar-checker",
                          "AI Quiz Generator": "/ai-lab/quiz-generator",
                          "Writing Evaluator": "/ai-lab/writing-evaluator"
                        };
                        const route = routes[tool.title as keyof typeof routes];
                        if (route) window.location.href = route;
                      }}
                    >
                      {t('try_now')}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Coming Soon */}
          <Card className="mt-8 border-dashed border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-muted-foreground">
                <Brain className="h-5 w-5" />
                {t('coming_soon')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <p className="text-muted-foreground">
                  {t('coming_soon_description')}
                </p>
                <Button variant="outline" disabled>
                  {t('stay_tuned')}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}