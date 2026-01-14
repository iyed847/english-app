import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Learn from "./pages/Learn";
import AILab from "./pages/AILab";
import ChatTutor from "./pages/ai-lab/ChatTutor";
import PronunciationCoach from "./pages/ai-lab/PronunciationCoach";
import GrammarChecker from "./pages/ai-lab/GrammarChecker";
import QuizGenerator from "./pages/ai-lab/QuizGenerator";
import WritingEvaluator from "./pages/ai-lab/WritingEvaluator";
import StartAILab from "./pages/StartAILab";
import Progress from "./pages/Progress";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import Games from "./pages/Games";
import WordScramble from "./pages/games/WordScramble";
import Hangman from "./pages/games/Hangman";
import RestaurantOrder from "./pages/games/RestaurantOrder";
import GrammarDuel from "./pages/games/GrammarDuel";
import Crossword from "./pages/games/Crossword";
import StartLearning from "./pages/StartLearning";
import Login from "./pages/Login";
import LevelTest from "./pages/LevelTest";
import NotFound from "./pages/NotFound";
import Layout from "./components/Layout";

const queryClient = new QueryClient();

import { useLanguageDirection } from "./hooks/useLanguageDirection";

const App = () => {
  useLanguageDirection();

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/ai-lab" element={<AILab />} />
            <Route path="/ai-lab/chat-tutor" element={<ChatTutor />} />
            <Route path="/ai-lab/pronunciation-coach" element={<PronunciationCoach />} />
            <Route path="/ai-lab/grammar-checker" element={<GrammarChecker />} />
            <Route path="/ai-lab/quiz-generator" element={<QuizGenerator />} />
            <Route path="/ai-lab/writing-evaluator" element={<WritingEvaluator />} />
            <Route path="/ai-lab/:toolName" element={<StartAILab />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:courseId" element={<CourseDetails />} />
            <Route path="/games" element={<Games />} />
            <Route path="/games/word-scramble" element={<WordScramble />} />
            <Route path="/games/hangman" element={<Hangman />} />
            <Route path="/games/restaurant-order" element={<RestaurantOrder />} />
            <Route path="/games/grammar-duel" element={<GrammarDuel />} />
            <Route path="/games/crossword" element={<Crossword />} />
            <Route path="/start-learning" element={<StartLearning />} />
            <Route path="/login" element={<Login />} />
            <Route path="/level-test" element={<LevelTest />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
