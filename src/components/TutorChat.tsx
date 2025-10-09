
import React, { useState, useRef, useEffect } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { toast } from "sonner";
import ReactMarkdown from 'react-markdown';
import { commonSystemDesignQuestions } from '@/data/systemDesignTopics';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface TutorChatProps {
  onSelectTopic?: (topic: string) => void;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: '1',
    role: 'assistant',
    content: 'Hi! I\'m your System Design AI Tutor. I can help you prepare for both high-level and low-level system design interviews. What would you like to learn about today?'
  }
];

const TutorChat: React.FC<TutorChatProps> = ({ onSelectTopic }) => {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  useEffect(() => {
    // Randomly select 3 common questions as suggestions
    const randomQuestions = [...commonSystemDesignQuestions]
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
    
    setSuggestions(randomQuestions);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const generateAIResponse = async (userMessage: string) => {
    setIsLoading(true);
    
    // Simulated AI response logic - in a real app you would connect to an API
    try {
      // Simple keyword-based responses for demo purposes
      let aiResponse = '';
      
      const lowercaseMessage = userMessage.toLowerCase();
      
      if (lowercaseMessage.includes('url') || lowercaseMessage.includes('tiny')) {
        aiResponse = "# URL Shortener Design\n\nA URL shortener converts a long URL into a shorter, more manageable link.\n\n## Key Components:\n\n1. **API Gateway**: Handles incoming requests\n2. **URL Service**: Manages URL mapping and generation\n3. **Database**: Stores URL mappings\n4. **Cache**: Improves lookup performance\n\nWould you like me to explain the detailed architecture and design considerations?";
      } 
      else if (lowercaseMessage.includes('microservice') || lowercaseMessage.includes('architecture')) {
        aiResponse = "# Microservices Architecture\n\nMicroservices architecture is an approach to building applications as a collection of small, independently deployable services.\n\n## Key Principles:\n\n1. **Single Responsibility**: Each service handles one business capability\n2. **Independence**: Services can be developed, deployed, and scaled independently\n3. **Decentralized Data**: Each service manages its own database\n4. **Resilience**: Failure in one service doesn't bring down the entire system\n\nWould you like to know more about communication patterns or deployment strategies?";
      }
      else if (lowercaseMessage.includes('database') || lowercaseMessage.includes('sql') || lowercaseMessage.includes('nosql')) {
        aiResponse = "# Database Selection in System Design\n\nChoosing the right database is critical for system performance and scalability.\n\n## SQL vs. NoSQL:\n\n1. **SQL**: ACID compliant, structured data, complex queries\n   - Examples: PostgreSQL, MySQL, Oracle\n\n2. **NoSQL**: Horizontal scaling, flexible schema, eventual consistency\n   - Document stores: MongoDB, CouchDB\n   - Key-value stores: Redis, DynamoDB\n   - Column-family: Cassandra, HBase\n   - Graph databases: Neo4j\n\nWould you like to discuss specific database selection criteria for your use case?";
      }
      else if (lowercaseMessage.includes('scale') || lowercaseMessage.includes('scaling')) {
        aiResponse = "# Scaling Strategies\n\n## Vertical Scaling (Scaling Up):\n- Adding more power (CPU, RAM) to existing machines\n- Simpler but has hardware limits\n\n## Horizontal Scaling (Scaling Out):\n- Adding more machines to your pool of resources\n- More complex but virtually unlimited\n\n## Key Scaling Components:\n1. **Load Balancers**: Distribute traffic across servers\n2. **Database Sharding**: Partition data across multiple databases\n3. **Caching**: Reduce database load and improve performance\n4. **Asynchronous Processing**: Handle time-consuming tasks separately\n\nWould you like to explore a specific scaling strategy in more detail?";
      }
      else {
        aiResponse = "That's an interesting system design topic! When approaching this problem, I would consider:\n\n1. **Requirements clarification**: What are the functional and non-functional requirements?\n2. **Capacity estimation**: Calculate expected traffic, storage, and memory needs\n3. **System interface**: Define the API endpoints\n4. **Data model**: Choose appropriate databases and schema\n5. **High-level design**: Map out the core components\n6. **Detailed design**: Dive into critical components\n7. **Bottlenecks**: Identify and address potential issues\n\nWould you like me to elaborate on any of these aspects for your specific scenario?";
      }
      
      setTimeout(() => {
        const newMessage: ChatMessage = {
          id: Date.now().toString(),
          role: 'assistant',
          content: aiResponse,
        };
        
        setMessages(prev => [...prev, newMessage]);
        setIsLoading(false);
      }, 1000);
      
    } catch (error) {
      console.error('Error generating response:', error);
      toast.error('Failed to generate a response. Please try again.');
      setIsLoading(false);
    }
  };

  const handleSendMessage = () => {
    if (inputValue.trim() === '') return;
    
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
    };
    
    setMessages(prev => [...prev, newMessage]);
    setInputValue('');
    
    generateAIResponse(inputValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: suggestion,
    };
    
    setMessages(prev => [...prev, newMessage]);
    generateAIResponse(suggestion);
    
    // Generate new suggestions
    const newSuggestions = [...commonSystemDesignQuestions]
      .filter(q => !suggestions.includes(q) && q !== suggestion)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
    
    setSuggestions(newSuggestions);
  };

  return (
    <div className="flex flex-col h-full">
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div className="flex items-start gap-3 max-w-[80%]">
                {message.role === 'assistant' && (
                  <Avatar className="h-8 w-8 bg-primary text-white">
                    <span className="text-xs font-bold">AI</span>
                  </Avatar>
                )}
                <Card className={`p-3 ${
                  message.role === 'user' 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-secondary'
                }`}>
                  <div className="prose prose-sm dark:prose-invert max-w-none fade-in">
                    <ReactMarkdown>{message.content}</ReactMarkdown>
                  </div>
                </Card>
                {message.role === 'user' && (
                  <Avatar className="h-8 w-8 bg-zinc-700 text-white">
                    <span className="text-xs font-bold">YOU</span>
                  </Avatar>
                )}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="flex items-start gap-3 max-w-[80%]">
                <Avatar className="h-8 w-8 bg-primary text-white">
                  <span className="text-xs font-bold">AI</span>
                </Avatar>
                <Card className="p-3 bg-secondary">
                  <div className="flex items-center gap-1.5">
                    <div className="h-2 w-2 animate-pulse rounded-full bg-zinc-400"></div>
                    <div className="h-2 w-2 animate-pulse rounded-full bg-zinc-400 animation-delay-200"></div>
                    <div className="h-2 w-2 animate-pulse rounded-full bg-zinc-400 animation-delay-500"></div>
                  </div>
                </Card>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>
      
      {suggestions.length > 0 && (
        <div className="px-4 py-2">
          <p className="text-sm text-muted-foreground mb-2">Try asking about:</p>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((suggestion, index) => (
              <Button 
                key={index} 
                variant="outline" 
                size="sm" 
                onClick={() => handleSuggestionClick(suggestion)}
                className="text-xs"
              >
                {suggestion.length > 40 ? `${suggestion.substring(0, 40)}...` : suggestion}
              </Button>
            ))}
          </div>
        </div>
      )}
      
      <div className="p-4 border-t">
        <div className="flex gap-2">
          <Input
            placeholder="Ask about system design..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            className="flex-1"
          />
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button onClick={handleSendMessage} disabled={isLoading || inputValue.trim() === ''}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-send">
                    <path d="M22 2L11 13"></path>
                    <path d="M22 2l-7 20-4-9-9-4 20-7z"></path>
                  </svg>
                  <span className="sr-only">Send</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Send message</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>
    </div>
  );
};

export default TutorChat;
