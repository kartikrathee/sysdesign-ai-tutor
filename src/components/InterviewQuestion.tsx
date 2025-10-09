
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowLeftIcon, BookOpenIcon } from "lucide-react";
import ReactMarkdown from 'react-markdown';

interface InterviewQuestionProps {
  title: string;
  difficulty: string;
  category: string;
  description: string;
  requirements: string[];
  sampleAnswer: string;
  onBack: () => void;
  onPractice: () => void;
}

const InterviewQuestion: React.FC<InterviewQuestionProps> = ({
  title,
  difficulty,
  category,
  description,
  requirements,
  sampleAnswer,
  onBack,
  onPractice,
}) => {
  const [showSolution, setShowSolution] = useState(false);
  
  const difficultyColor = {
    'Easy': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    'Medium': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    'Hard': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
  }[difficulty] || 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
  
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
        <h2 className="text-2xl font-bold flex-1">{title}</h2>
        <div className="flex gap-2">
          <Badge className={difficultyColor}>
            {difficulty}
          </Badge>
          <Badge variant="outline">
            {category}
          </Badge>
        </div>
      </div>
      
      <Card className="card-hover-effect">
        <CardHeader>
          <CardTitle>Problem Statement</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium mb-2">Requirements:</h3>
              <ul className="list-disc list-inside space-y-1 pl-2 fade-in">
                {requirements.map((req, index) => (
                  <li key={index} className="text-sm">{req}</li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex gap-2 justify-end">
          <Button variant="outline" onClick={() => setShowSolution(!showSolution)}>
            {showSolution ? 'Hide Solution' : 'Show Solution'}
          </Button>
          <Button onClick={onPractice}>
            <BookOpenIcon className="mr-2 h-4 w-4" />
            Practice with Tutor
          </Button>
        </CardFooter>
      </Card>
      
      {showSolution && (
        <Card className="card-hover-effect">
          <CardHeader>
            <CardTitle>Solution Approach</CardTitle>
            <CardDescription>A complete walkthrough of how to solve this problem</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm dark:prose-invert max-w-none fade-in">
              <ReactMarkdown>{sampleAnswer}</ReactMarkdown>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default InterviewQuestion;
