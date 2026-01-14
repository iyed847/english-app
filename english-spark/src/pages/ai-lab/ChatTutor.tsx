import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  MessageCircle,
  Send,
  Mic,
  Settings,
  Bot,
  User,
  CheckCircle,
  AlertTriangle,
  Sparkles,
  Zap
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import axios from "axios";

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  corrections?: string[];
  suggestions?: string[];
}

interface ChatResponse {
  text: string;
  corrections: string[];
  suggestions: string[];
  cefr_level?: string;
}

export default function ChatTutor() {
  const { t } = useTranslation();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: t("chat_tutor_initial_ai_message"),
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // Auto-scroll to bottom when new messages are added
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText("");
    setIsTyping(true);

    try {
      const response = await axios.post<ChatResponse>('http://localhost:9090/api/chat', {
        message: userMessage.text
      });

      const data = response.data;

      const aiMessage: Message = {
        id: Date.now() + 1,
        text: data.text,
        sender: 'ai',
        timestamp: new Date(),
        corrections: data.corrections,
        suggestions: data.suggestions
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error("Error chatting with AI:", error);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <Layout>
      <div className="relative min-h-screen bg-transparent p-4 lg:p-8 pb-20 lg:pb-8 overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-[-100px] right-[-100px] w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50 animate-pulse"></div>
          <div className="absolute bottom-[-50px] left-[-50px] w-72 h-72 bg-learning-accent/10 rounded-full blur-3xl opacity-50 animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          {/* Creative Header */}
          <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/30 rounded-full blur-lg animate-pulse"></div>
                <div className="relative p-3 rounded-2xl bg-gradient-to-br from-primary to-blue-600 shadow-lg transform transition-transform hover:scale-105 active:scale-95 duration-300">
                  <Bot className="h-8 w-8 text-white" />
                </div>
                <div className="absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-background animate-bounce"></div>
              </div>
              <div>
                <h1 className="text-3xl lg:text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600 tracking-tight">
                  {t('ai_chat_tutor_title')}
                </h1>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="outline" className="bg-primary/5 border-primary/20 text-primary">
                    <Sparkles className="h-3 w-3 mr-1" />
                    AI Powered
                  </Badge>
                  <p className="text-muted-foreground text-sm font-medium">{t('chat_tutor_slogan')}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden lg:flex flex-col items-end mr-2">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{t('level_label')}</span>
                <Badge variant="secondary" className="bg-gradient-to-r from-learning-progress to-purple-500 text-white border-0 shadow-sm">
                  {t('intermediate')}
                </Badge>
              </div>
              <Button variant="outline" size="icon" className="rounded-full hover:bg-muted/80 transition-colors shadow-sm">
                <Settings className="h-5 w-5 text-muted-foreground" />
              </Button>
            </div>
          </div>

          {/* Main Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-220px)] min-h-[600px]">
            {/* Sidebar (Quick Actions) */}
            <div className="lg:col-span-3 space-y-4 hidden lg:block overflow-y-auto pr-2">
              <Card className="border-none shadow-elevated bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                    <Zap className="h-4 w-4 text-learning-warning" />
                    {t('quick_topics_title')}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 p-3 pt-0">
                  {[
                    t('quick_topic_introduce_yourself'),
                    t('quick_topic_talk_about_hobbies'),
                    t('quick_topic_describe_your_day'),
                    t('quick_topic_future_plans'),
                    t('quick_topic_travel_experiences')
                  ].map((topic, i) => (
                    <Button
                      key={topic}
                      variant="ghost"
                      className="w-full justify-start text-sm h-auto py-3 px-4 rounded-xl hover:bg-primary/5 hover:text-primary transition-all duration-200 border border-transparent hover:border-primary/10"
                      onClick={() => setInputText(`${t('lets_talk_about')} ${topic.toLowerCase()}`)}
                      style={{ animationDelay: `${i * 100}ms` }}
                    >
                      <span className="truncate">{topic}</span>
                    </Button>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-none shadow-elevated bg-gradient-to-br from-primary/5 to-transparent backdrop-blur-sm">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold uppercase text-muted-foreground">{t('session_stats_title')}</span>
                    <Badge variant="secondary" className="bg-white/50 text-xs">Live</Badge>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground flex items-center gap-2"><MessageCircle className="h-3 w-3" /> Msgs</span>
                      <span className="font-bold">{messages.length - 1}</span>
                    </div>
                    <div className="bg-white/50 rounded-lg p-2 text-xs text-center text-muted-foreground">
                      {t('keep_practicing_msg', 'Keep practicing to improve!')}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Chat Area */}
            <div className="lg:col-span-9 flex flex-col h-full relative">
              <Card className="flex-1 flex flex-col border-none shadow-2xl bg-white/90 backdrop-blur-xl rounded-3xl overflow-hidden">
                {/* Chat Header inside card (Mobile only) */}
                <div className="lg:hidden p-4 border-b bg-muted/30 flex items-center gap-2">
                  <Bot className="h-5 w-5 text-primary" />
                  <span className="font-semibold">{t('conversation_practice_title')}</span>
                </div>

                <CardContent className="flex-1 flex flex-col p-0 min-h-0">
                  {/* Scrollable Messages Area */}
                  <ScrollArea
                    className="flex-1 h-full w-full p-4 lg:p-6"
                    ref={scrollAreaRef}
                  >
                    <div className="space-y-6 pb-4">
                      {messages.map((message) => (
                        <div key={message.id} className={`flex gap-4 group ${message.sender === 'user' ? 'flex-row-reverse' : ''} animate-in fade-in slide-in-from-bottom-2 duration-500`}>
                          <Avatar className={`w-10 h-10 shadow-md ring-2 ring-white ${message.sender === 'ai' ? 'ring-primary/20' : 'ring-secondary/20'}`}>
                            <AvatarFallback className={message.sender === 'ai'
                              ? 'bg-gradient-to-br from-primary to-blue-500 text-white'
                              : 'bg-gradient-to-br from-slate-200 to-slate-300 text-slate-700'}>
                              {message.sender === 'ai' ? <Bot className="h-6 w-6" /> : <User className="h-5 w-5" />}
                            </AvatarFallback>
                          </Avatar>

                          <div className={`flex-1 max-w-[85%] lg:max-w-[75%] ${message.sender === 'user' ? 'text-right' : ''}`}>
                            {/* Name Label */}
                            <div className={`text-xs text-muted-foreground mb-1 px-1 ${message.sender === 'user' ? 'mr-1' : 'ml-1'}`}>
                              {message.sender === 'ai' ? 'English Spark AI' : 'You'}
                            </div>

                            <div className={`relative p-4 lg:p-5 shadow-sm text-base leading-relaxed
                              ${message.sender === 'user'
                                ? 'bg-gradient-to-tr from-primary to-blue-600 text-white rounded-2xl rounded-tr-sm'
                                : 'bg-white border border-border/50 text-foreground rounded-2xl rounded-tl-sm'}`}>
                              {message.text}
                            </div>

                            {/* Corrections & Suggestions (AI Only, separate bubbles) */}
                            {message.corrections && message.corrections.length > 0 && (
                              <div className="mt-2 animate-in fade-in zoom-in-95 duration-700 delay-150">
                                <div className="inline-block bg-learning-warning/10 border border-learning-warning/30 rounded-xl p-3 text-left">
                                  <div className="flex items-center gap-2 text-learning-warning font-semibold text-xs uppercase tracking-wider mb-2">
                                    <AlertTriangle className="h-3 w-3" />
                                    {t('corrections_label')}
                                  </div>
                                  <ul className="space-y-1">
                                    {message.corrections.map((correction, idx) => (
                                      <li key={idx} className="text-sm text-foreground/80 flex items-start gap-2">
                                        <span className="text-learning-warning mt-1">•</span>
                                        {correction}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            )}

                            {message.suggestions && message.suggestions.length > 0 && (
                              <div className="mt-2 animate-in fade-in zoom-in-95 duration-700 delay-300">
                                <div className="inline-block bg-learning-success/10 border border-learning-success/30 rounded-xl p-3 text-left">
                                  <div className="flex items-center gap-2 text-learning-success font-semibold text-xs uppercase tracking-wider mb-2">
                                    <CheckCircle className="h-3 w-3" />
                                    {t('suggestions_label')}
                                  </div>
                                  <ul className="space-y-1">
                                    {message.suggestions.map((suggestion, idx) => (
                                      <li key={idx} className="text-sm text-foreground/80 flex items-start gap-2">
                                        <span className="text-learning-success mt-1">•</span>
                                        {suggestion}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            )}

                            <div className={`text-[10px] text-muted-foreground/60 mt-1 uppercase tracking-wider font-medium opacity-0 group-hover:opacity-100 transition-opacity ${message.sender === 'user' ? 'mr-1' : 'ml-1'}`}>
                              {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                          </div>
                        </div>
                      ))}

                      {isTyping && (
                        <div className="flex gap-4 animate-in fade-in slide-in-from-left-2 duration-300">
                          <Avatar className="w-10 h-10 ring-2 ring-primary/20">
                            <AvatarFallback className="bg-gradient-to-br from-primary to-blue-500 text-white">
                              <Bot className="h-6 w-6" />
                            </AvatarFallback>
                          </Avatar>
                          <div className="bg-muted/50 border rounded-2xl rounded-tl-sm p-4 flex items-center gap-1.5 h-[56px]">
                            <div className="w-2.5 h-2.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDuration: '0.8s' }}></div>
                            <div className="w-2.5 h-2.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDuration: '0.8s', animationDelay: '0.2s' }}></div>
                            <div className="w-2.5 h-2.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDuration: '0.8s', animationDelay: '0.4s' }}></div>
                          </div>
                        </div>
                      )}
                      {/* Invisible element for auto-scrolling */}
                      <div ref={messagesEndRef} />
                    </div>
                  </ScrollArea>

                  {/* Input Area */}
                  <div className="p-4 lg:p-6 bg-gradient-to-t from-white via-white to-white/0 pt-10 border-t">
                    <div className="relative flex items-center gap-3 p-2 bg-white border shadow-elevated rounded-full focus-within:ring-2 focus-within:ring-primary/20 transition-all duration-300">
                      <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 h-10 w-10 shrink-0">
                        <Mic className="h-5 w-5" />
                      </Button>

                      <Input
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        placeholder={t('type_your_message_placeholder')}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        className="flex-1 border-none shadow-none focus-visible:ring-0 bg-transparent text-lg placeholder:text-muted-foreground/50 h-auto py-2"
                      />

                      <Button
                        onClick={handleSendMessage}
                        size="icon"
                        disabled={!inputText.trim() || isTyping}
                        className={`rounded-full h-10 w-10 shrink-0 transition-all duration-300 
                          ${inputText.trim()
                            ? 'bg-gradient-to-r from-primary to-blue-600 shadow-md hover:shadow-lg scale-100'
                            : 'bg-muted text-muted-foreground scale-90 opacity-70'}`}
                      >
                        <Send className="h-5 w-5 text-white" />
                      </Button>
                    </div>
                    <div className="text-center mt-2">
                      <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">{t('press_enter_to_send', 'Press Enter to send')}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}