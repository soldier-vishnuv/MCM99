import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { X, CheckCircle } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface AssessmentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type AssessmentQuestion = {
  id: string;
  text: string;
  type: 'multiple-choice' | 'rating' | 'ranking';
  options?: string[];
  category: 'personality' | 'interests' | 'values' | 'skills';
};

export default function AssessmentModal({ open, onOpenChange }: AssessmentModalProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const { toast } = useToast();

  const { data: demoUser } = useQuery({
    queryKey: ["/api/demo-user"],
  });

  const { data: questionsData, isLoading } = useQuery({
    queryKey: ["/api/assessment/questions"],
    enabled: open,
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

  const handleClose = () => {
    onOpenChange(false);
    // Reset state when modal closes
    setTimeout(() => {
      setCurrentQuestion(0);
      setAnswers({});
      setIsCompleted(false);
    }, 300);
  };

  const canProceed = currentQuestionData && answers[currentQuestionData.id];
  const isLastQuestion = currentQuestion === questions.length - 1;

  if (isCompleted) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-2xl">
          <div className="text-center py-8">
            <CheckCircle className="h-16 w-16 text-secondary mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-2">Assessment Complete!</h2>
            <p className="text-muted-foreground mb-6">
              Thank you for completing the assessment. Your career recommendations have been updated 
              based on your responses.
            </p>
            <div className="flex gap-4 justify-center">
              <Button onClick={handleClose} data-testid="button-view-results">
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
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl font-bold">Career Assessment</DialogTitle>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={handleClose}
              data-testid="button-close-assessment"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
          <p className="text-muted-foreground">
            Answer these questions to get personalized career recommendations
          </p>
        </DialogHeader>

        {isLoading ? (
          <div className="p-6 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Loading questions...</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Question {currentQuestion + 1} of {questions.length}</span>
                <span>{Math.round(progress)}% Complete</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            {currentQuestionData && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-foreground">
                  {currentQuestionData.text}
                </h3>
                
                <RadioGroup
                  value={answers[currentQuestionData.id] || ""}
                  onValueChange={handleAnswerChange}
                  className="space-y-3"
                >
                  {currentQuestionData.options?.map((option, index) => (
                    <div 
                      key={option}
                      className="assessment-option flex items-center space-x-3 p-4 rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-all cursor-pointer"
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

                <div className="flex justify-between">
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
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
