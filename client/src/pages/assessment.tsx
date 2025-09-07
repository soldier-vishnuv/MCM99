import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle, CheckCircle } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription } from "@/components/ui/alert";

type AssessmentQuestion = {
  id: string;
  text: string;
  type: 'multiple-choice' | 'rating' | 'ranking';
  options?: string[];
  category: 'personality' | 'interests' | 'values' | 'skills';
};

export default function Assessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const { toast } = useToast();

  const { data: demoUser } = useQuery({
    queryKey: ["/api/demo-user"],
  });

  const { data: questionsData, isLoading, error } = useQuery({
    queryKey: ["/api/assessment/questions"],
  });

  const submitAssessmentMutation = useMutation({
    mutationFn: async (assessmentData: any) => {
      const response = await apiRequest("POST", "/api/assessment", assessmentData);
      return response.json();
    },
    onSuccess: () => {
      setIsCompleted(true);
      queryClient.invalidateQueries({ queryKey: ["/api/users"] });
      toast({
        title: "Assessment Completed!",
        description: "Your career recommendations have been updated.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit assessment. Please try again.",
        variant: "destructive",
      });
    },
  });

  const questions: AssessmentQuestion[] = questionsData?.questions || [];
  const currentQuestionData = questions[currentQuestion];
  const progress = questions.length > 0 ? ((currentQuestion + 1) / questions.length) * 100 : 0;

  const handleAnswerChange = (value: string) => {
    if (!currentQuestionData) return;
    setAnswers(prev => ({
      ...prev,
      [currentQuestionData.id]: value
    }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      // Submit assessment
      if (!demoUser?.id) return;
      
      const assessmentAnswers = Object.entries(answers).map(([questionId, answer]) => ({
        questionId,
        answer
      }));

      submitAssessmentMutation.mutate({
        userId: demoUser.id,
        questions,
        answers: assessmentAnswers
      });
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const canProceed = currentQuestionData && answers[currentQuestionData.id];
  const isLastQuestion = currentQuestion === questions.length - 1;

  if (isLoading) {
    return (
      <div className="p-6 max-w-2xl mx-auto">
        <Skeleton className="h-8 w-64 mb-4" />
        <Skeleton className="h-4 w-full mb-8" />
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-full" />
          </CardHeader>
          <CardContent className="space-y-4">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 max-w-2xl mx-auto">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Failed to load assessment questions. Please try again later.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  if (isCompleted) {
    return (
      <div className="p-6 max-w-2xl mx-auto">
        <Card>
          <CardContent className="pt-6 text-center">
            <CheckCircle className="h-16 w-16 text-secondary mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-2">Assessment Complete!</h2>
            <p className="text-muted-foreground mb-6">
              Thank you for completing the assessment. Your career recommendations have been updated 
              based on your responses.
            </p>
            <Button 
              onClick={() => window.location.href = "/dashboard"}
              className="mr-4"
              data-testid="button-view-results"
            >
              View Results
            </Button>
            <Button 
              variant="outline" 
              onClick={() => {
                setCurrentQuestion(0);
                setAnswers({});
                setIsCompleted(false);
              }}
              data-testid="button-retake"
            >
              Retake Assessment
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground mb-2">Career Assessment</h1>
        <p className="text-muted-foreground mb-4">
          Answer these questions to get personalized career recommendations
        </p>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </div>

      {currentQuestionData && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{currentQuestionData.text}</CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup
              value={answers[currentQuestionData.id] || ""}
              onValueChange={handleAnswerChange}
              className="space-y-3"
            >
              {currentQuestionData.options?.map((option, index) => (
                <div 
                  key={option} 
                  className="flex items-center space-x-3 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer"
                >
                  <RadioGroupItem value={option} id={`option-${index}`} />
                  <Label 
                    htmlFor={`option-${index}`} 
                    className="flex-1 cursor-pointer"
                    data-testid={`option-${index}`}
                  >
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>

            <div className="flex justify-between mt-6">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                data-testid="button-previous"
              >
                Previous
              </Button>
              <Button
                onClick={handleNext}
                disabled={!canProceed || submitAssessmentMutation.isPending}
                data-testid="button-next"
              >
                {submitAssessmentMutation.isPending 
                  ? "Submitting..." 
                  : isLastQuestion 
                    ? "Submit Assessment" 
                    : "Next Question"
                }
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
