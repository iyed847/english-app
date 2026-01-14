import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { 
  Brain,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Globe,
  Users,
  Star
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const features = [
    t("login_feature_track_progress"),
    t("login_feature_personalized_ai"),
    t("login_feature_sync_devices"),
    t("login_feature_earn_certificates")
  ];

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

  return (
    <div className="relative min-h-screen bg-gradient-learning flex items-center justify-center p-4">
      
      {/* Language Switcher */}
      <div className="absolute top-4 right-4">
        <Button 
          variant="ghost" 
          className="bg-transparent hover:bg-purple-500/10 text-gray-300 hover:text-white transition-colors"
          onClick={toggleLanguage}
        >
          <Globe className="h-5 w-5 mr-2" />
          {i18n.language.toUpperCase()}
        </Button>
      </div>

      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">
        
        {/* Left Side - Branding & Features */}
        <div className="text-center lg:text-left space-y-8">
          <div className="space-y-4">
            <div className="flex items-center justify-center lg:justify-start gap-3">
              <div className="p-3 rounded-full bg-purple-500/10 backdrop-blur-sm border border-purple-500/20 shadow-lg">
                <Brain className="h-8 w-8 text-purple-300 animate-float" />
              </div>
              <h1 className="text-3xl font-bold text-gray-200">{t("english_pro")}</h1>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-200 leading-tight">
              {t("login_master_english_with")}
              <span className="block text-learning-accent">{t("login_ai_powered_learning")}</span>
            </h2>
            
            <p className="text-xl text-gray-400 max-w-lg">
              {t("login_join_millions")}
            </p>
          </div>

          {/* Features List */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-200">{t("login_why_choose")}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3 text-gray-300">
                  <div className="p-1 rounded-full bg-learning-success/20">
                    <Star className="h-4 w-4 text-learning-success" />
                  </div>
                  {feature}
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-center lg:justify-start gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-200">50M+</div>
              <div className="text-gray-400">{t("login_learners")}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-200">150+</div>
              <div className="text-gray-400">{t("login_countries")}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-200">4.8★</div>
              <div className="text-gray-400">{t("login_rating")}</div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="flex justify-center">
          <Card className="w-full max-w-md bg-black/20 backdrop-blur-lg border border-purple-500/20 shadow-2xl">
            <CardHeader className="space-y-1 text-center">
              <CardTitle className="text-2xl text-gray-200">
                {isSignUp ? t("login_create_your_account") : t("login_welcome_back")}
              </CardTitle>
              <CardDescription className="text-gray-400">
                {isSignUp 
                  ? t("login_start_your_journey")
                  : t("login_sign_in_to_continue")
                }
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Social Login */}
              <div className="grid grid-cols-2 gap-4">
                <Button variant="secondary" className="w-full">
                  <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  {t("login_google_button")}
                </Button>
                <Button variant="secondary" className="w-full">
                  <svg className="h-4 w-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  {t("login_facebook_button")}
                </Button>
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <Separator className="w-full bg-gray-600" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-transparent px-2 text-gray-400">
                    {t("login_or_continue_with_email")}
                  </span>
                </div>
              </div>

              {/* Form */}
              <form className="space-y-4">
                {isSignUp && (
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-gray-300">{t("login_full_name")}</Label>
                    <Input
                      id="name"
                      placeholder={t("login_enter_your_full_name")}
                      required
                      className="bg-white/5 border-gray-600 text-white placeholder:text-gray-500"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-300">{t("login_email")}</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                    <Input
                      id="email"
                      type="email"
                      placeholder={t("login_enter_your_email")}
                      className="pl-10 bg-white/5 border-gray-600 text-white placeholder:text-gray-500"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-gray-300">{t("login_password")}</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder={t("login_enter_your_password")}
                      className="pl-10 pr-10 bg-white/5 border-gray-600 text-white placeholder:text-gray-500"
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-gray-500" />
                      ) : (
                        <Eye className="h-4 w-4 text-gray-500" />
                      )}
                    </Button>
                  </div>
                </div>

                {!isSignUp && (
                  <div className="flex items-center justify-between">
                    <label className="flex items-center space-x-2 text-sm text-gray-400">
                      <input type="checkbox" className="rounded bg-gray-800 border-gray-600" />
                      <span>{t("login_remember_me")}</span>
                    </label>
                    <Button variant="link" className="px-0 font-normal text-learning-accent">
                      {t("login_forgot_password")}
                    </Button>
                  </div>
                )}

                <Button 
                  type="submit" 
                  className="w-full bg-learning-accent hover:bg-purple-500 text-white"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/start-learning');
                  }}
                >
                  {isSignUp ? t("login_create_account") : t("login_sign_in")}
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </form>

              {/* Toggle Sign In/Up */}
              <div className="text-center">
                <span className="text-gray-400">
                  {isSignUp ? t("login_already_have_account") : t("login_dont_have_account")}
                </span>
                <Button 
                  variant="link" 
                  className="px-1 font-normal text-learning-accent"
                  onClick={() => setIsSignUp(!isSignUp)}
                >
                  {isSignUp ? t("login_sign_in") : t("login_sign_up")}
                </Button>
              </div>

              {/* Guest Access */}
              <div className="text-center">
                <Button 
                  variant="ghost" 
                  className="text-gray-400 hover:text-white"
                  onClick={() => navigate('/start-learning')}
                >
                  {t("login_continue_as_guest")}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}