
import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface TopicCardProps {
  id: string;
  title: string;
  description: string;
  keyPoints: string[];
  onClick: () => void;
}

const TopicCard: React.FC<TopicCardProps> = ({
  id,
  title,
  description,
  keyPoints,
  onClick,
}) => {
  return (
    <Card className="h-full flex flex-col card-hover-effect">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {keyPoints.slice(0, 3).map((point, index) => (
            <Badge key={index} variant="secondary" className="font-normal">
              {point}
            </Badge>
          ))}
          {keyPoints.length > 3 && (
            <Badge variant="outline" className="font-normal">
              +{keyPoints.length - 3} more
            </Badge>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <Button variant="outline" className="w-full" onClick={onClick}>
          Explore Topic
        </Button>
      </CardFooter>
    </Card>
  );
};

export default TopicCard;
