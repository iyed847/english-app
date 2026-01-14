import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { 
  BookOpen, 
  Brain, 
  BarChart3, 
  GraduationCap, 
  Gamepad2,
  Sparkles,
  Users,
  Star,
  CheckCircle,
  Play,
  Target,
  Globe,
  Zap,
  Trophy,
  MessageCircle,
  Languages
} from "lucide-react";
import { useTranslation } from "react-i18next";

const Index = () => {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const currentLang = i18n.language;
    if (currentLang === 'en') {
      i18n.changeLanguage('fr');
    } else if (currentLang === 'fr') {
      i18n.changeLanguage('ar');
    } else {
      i18n.changeLanguage('en');
    }
  };

  const features = [
    {
      icon: BookOpen,
      title: t("feature_learn_core_skills_title"),
      description: t("feature_learn_core_skills_desc"),
      color: "text-primary"
    },
    {
      icon: Brain,
      title: t("feature_ai_powered_tools_title"),
      description: t("feature_ai_powered_tools_desc"),
      color: "text-learning-progress"
    },
    {
      icon: BarChart3,
      title: t("feature_track_progress_title"),
      description: t("feature_track_progress_desc"),
      color: "text-learning-success"
    },
    {
      icon: GraduationCap,
      title: t("feature_structured_courses_title"),
      description: t("feature_structured_courses_desc"),
      color: "text-accent"
    },
    {
      icon: Gamepad2,
      title: t("feature_fun_games_title"),
      description: t("feature_fun_games_desc"),
      color: "text-destructive"
    },
    {
      icon: Globe,
      title: t("feature_real_world_practice_title"),
      description: t("feature_real_world_practice_desc"),
      color: "text-learning-info"
    }
  ];

  const stats = [
    { number: "10M+", label: t("stats_students_worldwide") },
    { number: "95%", label: t("stats_success_rate") },
    { number: "50+", label: t("stats_countries") },
    { number: "24/7", label: t("stats_ai_support") }
  ];

  const quickLinks = [
    { title: t("quick_link_start_learning"), href: "/learn", icon: BookOpen, description: t("quick_link_start_learning_desc") },
    { title: t("quick_link_ai_tutor"), href: "/ai-lab", icon: Brain, description: t("quick_link_ai_tutor_desc") },
    { title: t("quick_link_take_course"), href: "/courses", icon: GraduationCap, description: t("quick_link_take_course_desc") },
    { title: t("quick_link_play_games"), href: "/games", icon: Gamepad2, description: t("quick_link_play_games_desc") }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              {t("english_pro")}
            </div>
            <div className="flex items-center gap-4">
              <Link to="/learn">
                <Button variant="ghost">{t("header_features")}</Button>
              </Link>
              <Link to="/courses">
                <Button variant="ghost">{t("header_courses")}</Button>
              </Link>
              <Link to="/learn">
                <Button>{t("header_get_started")}</Button>
              </Link>
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleLanguage}
              >
                <Languages className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        <div className="container mx-auto px-4 relative">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Sparkles className="h-6 w-6 text-accent animate-float" />
              <Badge variant="secondary" className="bg-gradient-accent text-white">
                {t("hero_ai_powered_learning_badge")}
              </Badge>
              <Sparkles className="h-6 w-6 text-primary animate-float" />
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fade-in">
              {t("hero_master_english_title_p1")}{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                {t("hero_master_english_title_p2")}
              </span>{" "}
              {t("hero_master_english_title_p3")}
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              {t("hero_description")}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link to="/learn">
                <Button size="lg" className="text-lg px-8 py-3 shadow-learning">
                  <Play className="mr-2 h-5 w-5" />
                  {t("hero_start_learning_free")}
                </Button>
              </Link>
              <Link to="/ai-lab">
                <Button variant="outline" size="lg" className="text-lg px-8 py-3">
                  <Brain className="mr-2 h-5 w-5" />
                  {t("hero_try_ai_tutor")}
                </Button>
              </Link>
            </div>

            {/* Quick Access Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {quickLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <Link key={index} to={link.href}>
                    <Card className="hover:shadow-learning transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                      <CardContent className="p-4 text-center">
                        <Icon className="h-8 w-8 mx-auto mb-2 text-primary" />
                        <h3 className="font-semibold mb-1">{link.title}</h3>
                        <p className="text-sm text-muted-foreground">{link.description}</p>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              {t("features_section_title")}
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t("features_section_description")}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="hover:shadow-learning transition-all duration-300 hover:-translate-y-1">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Icon className={`h-6 w-6 ${feature.color}`} />
                      </div>
                      <CardTitle>{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            {t("cta_title")}
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            {t("cta_description")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/learn">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-3 bg-white/20 hover:bg-white/30 text-white border-white/20">
                <Target className="mr-2 h-5 w-5" />
                {t("cta_start_your_journey")}
              </Button>
            </Link>
            <Link to="/progress">
              <Button size="lg" variant="outline" className="text-lg px-8 py-3 border-white/20 text-white hover:bg-white/10">
                <Trophy className="mr-2 h-5 w-5" />
                {t("cta_track_progress")}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
                {t("english_pro")}
              </div>
              <p className="text-sm text-muted-foreground">
                {t("footer_description")}
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">{t("footer_learn_title")}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/learn" className="hover:text-foreground transition-colors">{t("footer_core_skills")}</Link></li>
                <li><Link to="/ai-lab" className="hover:text-foreground transition-colors">{t("footer_ai_tools")}</Link></li>
                <li><Link to="/games" className="hover:text-foreground transition-colors">{t("footer_games")}</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">{t("footer_courses_title")}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/courses" className="hover:text-foreground transition-colors">{t("footer_general_english")}</Link></li>
                <li><Link to="/courses" className="hover:text-foreground transition-colors">{t("footer_ielts_prep")}</Link></li>
                <li><Link to="/courses" className="hover:text-foreground transition-colors">{t("footer_business_english")}</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">{t("footer_support_title")}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/progress" className="hover:text-foreground transition-colors">{t("footer_progress")}</Link></li>
                <li><Link to="/ai-lab" className="hover:text-foreground transition-colors">{t("footer_help_center")}</Link></li>
                <li><Link to="/" className="hover:text-foreground transition-colors">{t("footer_contact")}</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>{t("footer_copyright")}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;