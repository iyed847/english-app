import { 
    MessageCircle, 
    Mic, 
    FileText, 
    Brain,
    Users,
    PenTool,
  } from "lucide-react";
  
  export const aiTools = [
    {
      title: "ai_chat_tutor_title",
      description: "ai_chat_tutor_description",
      icon: MessageCircle,
      features: ["real_time_corrections", "grammar_feedback", "conversation_practice", "personalized_tips"],
      status: "popular",
      difficulty: "all_levels"
    },
    {
      title: "pronunciation_coach_title",
      description: "pronunciation_coach_description",
      icon: Mic,
      features: ["speech_recognition", "accent_scoring", "phonetic_analysis", "practice_exercises"],
      status: "new",
      difficulty: "beginner_plus"
    },
    {
      title: "grammar_checker_title",
      description: "grammar_checker_description",
      icon: FileText,
      features: ["error_detection", "detailed_explanations", "improvement_suggestions", "style_recommendations"],
      status: "essential",
      difficulty: "all_levels"
    },
    {
      title: "ai_quiz_generator_title",
      description: "ai_quiz_generator_description",
      icon: Brain,
      features: ["custom_topics", "adaptive_difficulty", "instant_feedback", "progress_tracking"],
      status: "smart",
      difficulty: "intermediate_plus"
    },
    {
      title: "speaking_scenarios_title",
      description: "speaking_scenarios_description",
      icon: Users,
      features: ["job_interviews", "travel_scenarios", "business_meetings", "social_conversations"],
      status: "practical",
      difficulty: "intermediate"
    },
    {
      title: "writing_evaluator_title",
      description: "writing_evaluator_description",
      icon: PenTool,
      features: ["cefr_level_analysis", "word_level_feedback", "pos_tagging", "vocabulary_suggestions"],
      status: "new",
      difficulty: "all_levels"
    }
  ];