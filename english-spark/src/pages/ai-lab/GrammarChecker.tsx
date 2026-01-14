import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  FileText, 
  CheckCircle, 
  AlertTriangle,
  RotateCcw,
  Copy,
  Download,
  Upload,
  Lightbulb
} from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

interface GrammarError {
  id: number;
  text: string;
  suggestion: string;
  type: 'Grammar' | 'Spelling' | 'Style' | 'Punctuation';
  position: { start: number; end: number };
  explanation: string;
}

export default function GrammarChecker() {
  const { t } = useTranslation();
  const [inputText, setInputText] = useState(t('grammar_checker_initial_text_example'));
  const [isChecking, setIsChecking] = useState(false);
  const [errors, setErrors] = useState<GrammarError[]>([
    {
      id: 1,
      text: t("grammar_checker_error_example_1_text"),
      suggestion: t("grammar_checker_error_example_1_suggestion"),
      type: "Grammar",
      position: { start: 29, end: 36 },
      explanation: t("grammar_checker_error_example_1_explanation")
    },
    {
      id: 2,
      text: t("grammar_checker_error_example_2_text"),
      suggestion: t("grammar_checker_error_example_2_suggestion"),
      type: "Grammar",
      position: { start: 65, end: 70 },
      explanation: t("grammar_checker_error_example_2_explanation")
    },
    {
      id: 3,
      text: t("grammar_checker_error_example_3_text"),
      suggestion: t("grammar_checker_error_example_3_suggestion"),
      type: "Spelling",
      position: { start: 120, end: 130 },
      explanation: t("grammar_checker_error_example_3_explanation")
    },
    {
      id: 4,
      text: t("grammar_checker_error_example_4_text"),
      suggestion: t("grammar_checker_error_example_4_suggestion"),
      type: "Grammar",
      position: { start: 136, end: 142 },
      explanation: t("grammar_checker_error_example_4_explanation")
    },
    {
      id: 5,
      text: t("grammar_checker_error_example_5_text"),
      suggestion: t("grammar_checker_error_example_5_suggestion"),
      type: "Spelling",
      position: { start: 180, end: 187 },
      explanation: t("grammar_checker_error_example_5_explanation")
    }
  ]);

  const handleCheck = () => {
    setIsChecking(true);
    // Simulate checking process
    setTimeout(() => {
      setIsChecking(false);
    }, 2000);
  };

  const applySuggestion = (errorId: number) => {
    const error = errors.find(e => e.id === errorId);
    if (!error) return;

    const newText = inputText.substring(0, error.position.start) + 
                   error.suggestion + 
                   inputText.substring(error.position.end);
    setInputText(newText);
    
    // Remove the applied error and update positions
    setErrors(prev => prev.filter(e => e.id !== errorId));
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case t('error_type_grammar'): return 'bg-destructive';
      case t('error_type_spelling'): return 'bg-learning-warning';
      case t('error_type_style'): return 'bg-learning-info';
      case t('error_type_punctuation'): return 'bg-learning-progress';
      default: return 'bg-secondary';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case t('error_type_grammar'): return AlertTriangle;
      case t('error_type_spelling'): return AlertTriangle;
      case t('error_type_style'): return Lightbulb;
      case t('error_type_punctuation'): return AlertTriangle;
      default: return AlertTriangle;
    }
  };

  return (
    <Layout>
      <div className="p-4 lg:p-8 pb-20 lg:pb-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-gradient-primary">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold">{t('grammar_checker_title')}</h1>
                <p className="text-muted-foreground">{t('grammar_checker_slogan')}</p>
              </div>
            </div>
            
            <div className="flex gap-2">
              <Badge variant="secondary" className="bg-learning-success text-white">
                <CheckCircle className="h-3 w-3 mr-1" />
                {errors.length} {t('issues_found_label')}
              </Badge>
              <Badge variant="secondary" className="bg-learning-progress text-white">
                {t('word_count_label')}: {inputText.split(' ').length}
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Text Input Area */}
            <div className="lg:col-span-2 space-y-4">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{t('your_text_title')}</CardTitle>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Upload className="h-4 w-4 mr-2" />
                        {t('upload_button')}
                      </Button>
                      <Button variant="outline" size="sm">
                        <Copy className="h-4 w-4 mr-2" />
                        {t('copy_button')}
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        {t('export_button')}
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder={t('grammar_checker_textarea_placeholder')}
                    className="min-h-[400px] text-base leading-relaxed"
                  />
                  <div className="flex justify-between items-center mt-4">
                    <div className="text-sm text-muted-foreground">
                      {inputText.length} {t('characters_label')} • {inputText.split(' ').length} {t('words_label')}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" onClick={() => setInputText('')}>
                        <RotateCcw className="h-4 w-4 mr-2" />
                        {t('clear_button')}
                      </Button>
                      <Button onClick={handleCheck} disabled={isChecking}>
                        {isChecking ? t('checking_button_label') : t('check_grammar_button')}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Corrected Text Preview */}
              {errors.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-learning-success" />
                      {t('suggested_corrections_title')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="p-4 bg-muted rounded-lg">
                      <p className="text-base leading-relaxed">
                        Hello! My name is John and I <span className="bg-learning-success/20 px-1 rounded">{t('grammar_checker_error_example_1_suggestion')}</span> to the store yesterday. I <span className="bg-learning-success/20 px-1 rounded">{t('grammar_checker_error_example_2_suggestion')}</span> some apples and oranges. The weather was very <span className="bg-learning-success/20 px-1 rounded">{t('grammar_checker_error_example_3_suggestion')}</span>, so I <span className="bg-learning-success/20 px-1 rounded">{t('grammar_checker_error_example_4_suggestion')}</span> to walk home. I hope you have a great day <span className="bg-learning-success/20 px-1 rounded">{t('grammar_checker_error_example_5_suggestion')}</span>!
                      </p>
                    </div>
                    <Button className="mt-4" onClick={() => {
                      setInputText(t('grammar_checker_corrected_text_full_example'));
                      setErrors([]);
                    }}>
                      {t('apply_all_corrections_button')}
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Errors Sidebar */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">{t('issues_found_sidebar_title')} ({errors.length})</CardTitle>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[600px]">
                    <div className="space-y-3">
                      {errors.map((error) => {
                        const TypeIcon = getTypeIcon(error.type);
                        return (
                          <div key={error.id} className="border rounded-lg p-3 space-y-3">
                            <div className="flex items-center justify-between">
                              <Badge className={`${getTypeColor(error.type)} text-white`}>
                                <TypeIcon className="h-3 w-3 mr-1" />
                                {t(error.type as keyof typeof aiToolKeys)}
                              </Badge>
                            </div>
                            
                            <div>
                              <div className="text-sm text-muted-foreground mb-1">{t('found_label')}:</div>
                              <div className="bg-destructive/10 p-2 rounded text-sm font-mono">
                                "{error.text}"
                              </div>
                            </div>

                            <div>
                              <div className="text-sm text-muted-foreground mb-1">{t('suggestion_label')}:</div>
                              <div className="bg-learning-success/10 p-2 rounded text-sm font-mono">
                                "{error.suggestion}"
                              </div>
                            </div>

                            <div className="text-sm text-muted-foreground">
                              {error.explanation}
                            </div>

                            <Button 
                              size="sm" 
                              className="w-full"
                              onClick={() => applySuggestion(error.id)}
                            >
                              {t('apply_fix_button')}
                            </Button>
                          </div>
                        );
                      })}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>

              {/* Stats Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">{t('analysis_summary_title')}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">{t('grammar_errors_label')}</span>
                    <span className="font-medium">{errors.filter(e => e.type === t('error_type_grammar')).length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">{t('spelling_errors_label')}</span>
                    <span className="font-medium">{errors.filter(e => e.type === t('error_type_spelling')).length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">{t('style_issues_label')}</span>
                    <span className="font-medium">{errors.filter(e => e.type === t('error_type_style')).length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">{t('reading_level_label')}</span>
                    <span className="font-medium">B2</span>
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