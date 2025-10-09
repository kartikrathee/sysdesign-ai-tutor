
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";

interface TopicDetailProps {
  title: string;
  description: string;
  keyPoints: string[];
  examples: string[];
  commonQuestions: string[];
  onBack: () => void;
  onAskQuestion: (question: string) => void;
}

const TopicDetail: React.FC<TopicDetailProps> = ({
  title,
  description,
  keyPoints,
  examples,
  commonQuestions,
  onBack,
  onAskQuestion,
}) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onBack}
          className="h-8 w-8"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          <span className="sr-only">Back</span>
        </Button>
        <div>
          <h2 className="text-2xl font-bold">{title}</h2>
          <p className="text-muted-foreground">{description}</p>
        </div>
      </div>
      
      <Separator />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="card-hover-effect">
          <CardHeader>
            <CardTitle>Key Concepts</CardTitle>
            <CardDescription>Important aspects to understand</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 fade-in">
              {keyPoints.map((point, index) => (
                <li key={index} className="flex items-start gap-2">
                  <div className="rounded-full bg-primary h-5 w-5 flex items-center justify-center mt-0.5 flex-shrink-0">
                    <span className="text-xs text-primary-foreground font-medium">{index + 1}</span>
                  </div>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        
        <Card className="card-hover-effect">
          <CardHeader>
            <CardTitle>Real-World Examples</CardTitle>
            <CardDescription>Systems that implement these concepts</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 fade-in">
              {examples.map((example, index) => (
                <li key={index} className="flex items-start gap-2">
                  <div className="text-primary">•</div>
                  <span>{example}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
      
      <Card className="card-hover-effect">
        <CardHeader>
          <CardTitle>Common Interview Questions</CardTitle>
          <CardDescription>Practice with these questions to test your understanding</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 fade-in">
            {commonQuestions.map((question, index) => (
              <div key={index} className="rounded-lg border p-3">
                <div className="flex justify-between items-start gap-2">
                  <p className="font-medium flex-1">{question}</p>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => onAskQuestion(question)}
                    className="text-primary"
                  >
                    Ask Tutor
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TopicDetail;
