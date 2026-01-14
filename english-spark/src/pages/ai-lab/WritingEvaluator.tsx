
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2 } from "lucide-react";
import Layout from "@/components/Layout";
import { t } from "i18next";

interface AnalysisToken {
  word: string;
  pos: string;
  is_skipped: boolean;
  level: number | null;
  cefr: string | null;
  start: number;
  end: number;
}

interface AnalysisResponse {
  tokens: AnalysisToken[];
  overall: {
    average_float: number;
    average_cefr: string;
    levels_counted: number;
  } | null;
}

const cefrColors: { [key: string]: string } = {
  [t('cefr_a1')]: "bg-green-500 text-white",
  [t('cefr_a2')]: "bg-blue-500 text-white",
  [t('cefr_b1')]: "bg-yellow-500 text-white",
  [t('cefr_b2')]: "bg-orange-500 text-white",
  [t('cefr_c1')]: "bg-red-500 text-white",
  [t('cefr_c2')]: "bg-purple-500 text-white",
};

const WritingEvaluator = () => {
  const { t } = useTranslation();
  const [text, setText] = useState(t("writing_evaluator_initial_text_example"));

  const mutation = useMutation<AnalysisResponse, Error, string>({
    mutationFn: async (newText: string) => {
      const response = await fetch("http://localhost:8800/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: newText }),
      });
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    },
  });

  const handleAnalyze = () => {
    mutation.mutate(text);
  };

  return (
    <Layout>
      <div className="p-4 md:p-8">
        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle>{t('writing_evaluator_title')}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-muted-foreground">
              {t('writing_evaluator_slogan')}
            </p>
            <Textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={t('writing_evaluator_textarea_placeholder')}
              className="min-h-[200px] text-lg"
            />
            <Button onClick={handleAnalyze} disabled={mutation.isPending} className="mt-4">
              {mutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {t('analyze_text_button')}
            </Button>

            {mutation.isError && (
              <Alert variant="destructive" className="mt-4">
                <AlertTitle>{t('error_alert_title')}</AlertTitle>
                <AlertDescription>
                  {t('analyze_error_message')}
                  <pre className="mt-2 bg-gray-100 p-2 rounded-md">{mutation.error.message}</pre>
                </AlertDescription>
              </Alert>
            )}

            {mutation.isSuccess && mutation.data && (
              <div className="mt-6">
                {mutation.data.overall && (
                  <Card className="mb-4">
                    <CardHeader>
                      <CardTitle>{t('overall_analysis_title')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-4">
                        <p className="text-lg">
                          {t('average_cefr_level_label')}{" "}
                          <Badge className="text-lg">{mutation.data.overall.average_cefr}</Badge>
                        </p>
                        <p className="text-sm text-muted-foreground">
                          ({mutation.data.overall.levels_counted} {t('words_analyzed_label')})
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )}

                <Card>
                  <CardHeader>
                    <CardTitle>{t('word_by_word_analysis_title')}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="p-4 border rounded-md text-lg leading-relaxed">
                      {mutation.data.tokens.map((token, index) => (
                        <Tooltip key={index}>
                          <TooltipTrigger asChild>
                            <span
                              className={`
                                ${token.cefr && !token.is_skipped ? `relative inline-flex items-center ${cefrColors[token.cefr]}` : ""}
                                ${token.is_skipped ? "text-muted-foreground" : ""}
                                rounded-md px-1 py-0.5
                              `}
                            >
                              {token.word}
                              {token.cefr && !token.is_skipped && (
                                <Badge
                                  variant="secondary"
                                  className={`absolute -top-2 -right-2 h-5 w-7 p-0 rounded-full flex items-center justify-center text-[0.6rem] border border-white ${cefrColors[token.cefr]}`}
                                >
                                  {token.cefr}
                                </Badge>
                              )}{" "}
                            </span>
                          </TooltipTrigger>
                          {!token.is_skipped && token.cefr && (
                            <TooltipContent>
                              <p>{t('level_tooltip_label')} {token.cefr}</p>
                              <p>{t('pos_tooltip_label')} {token.pos}</p>
                            </TooltipContent>
                          )}
                        </Tooltip>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default WritingEvaluator;
