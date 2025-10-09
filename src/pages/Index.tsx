
import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  highLevelTopics, 
  lowLevelTopics, 
  sampleInterviewQuestions
} from '@/data/systemDesignTopics';
import TopicCard from '@/components/TopicCard';
import TopicDetail from '@/components/TopicDetail';
import InterviewQuestion from '@/components/InterviewQuestion';
import TutorChat from '@/components/TutorChat';
import WelcomeModal from '@/components/WelcomeModal';
import { BookOpenIcon, LayoutGridIcon, MessageCircleIcon } from 'lucide-react';

type SelectedView = {
  type: 'topics' | 'topic-detail' | 'question' | 'chat';
  id?: string;
};

const Index = () => {
  const [selectedView, setSelectedView] = useState<SelectedView>({ type: 'topics' });
  const [activeTab, setActiveTab] = useState('high-level');
  const [userQuestion, setUserQuestion] = useState('');
  const [showWelcome, setShowWelcome] = useState(true);

  const selectedTopic = 
    activeTab === 'high-level' 
      ? highLevelTopics.find(t => t.id === selectedView.id)
      : lowLevelTopics.find(t => t.id === selectedView.id);
  
  const selectedQuestion = sampleInterviewQuestions.find(q => q.id === selectedView.id);

  const handleTopicClick = (id: string) => {
    setSelectedView({ type: 'topic-detail', id });
  };

  const handleQuestionClick = (id: string) => {
    setSelectedView({ type: 'question', id });
  };

  const handleAskQuestion = (question: string) => {
    setUserQuestion(question);
    setSelectedView({ type: 'chat' });
  };

  const handleBackToTopics = () => {
    setSelectedView({ type: 'topics' });
  };

  const renderTopics = () => {
    const topics = activeTab === 'high-level' ? highLevelTopics : lowLevelTopics;
    
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {topics.map((topic) => (
          <TopicCard
            key={topic.id}
            id={topic.id}
            title={topic.title}
            description={topic.description}
            keyPoints={topic.keyPoints}
            onClick={() => handleTopicClick(topic.id)}
          />
        ))}
      </div>
    );
  };

  const renderPracticeQuestions = () => {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sampleInterviewQuestions.map((question) => (
          <div key={question.id} className="h-full">
            <div 
              className="border rounded-lg p-4 h-full flex flex-col cursor-pointer hover:border-primary/50 card-hover-effect"
              onClick={() => handleQuestionClick(question.id)}
            >
              <div className="flex justify-between mb-2">
                <div className="font-medium">{question.title}</div>
                <div className="text-xs px-2 py-0.5 rounded-full bg-muted">
                  {question.difficulty}
                </div>
              </div>
              <div className="text-sm text-muted-foreground mb-4 flex-1">{question.description}</div>
              <div className="flex justify-end">
                <button className="text-xs text-primary hover:underline">View Question →</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen max-w-screen-2xl mx-auto p-4 md:p-6">
      {showWelcome && <WelcomeModal onClose={() => setShowWelcome(false)} />}
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-center text-primary">System Design AI Tutor</h1>
        <p className="text-center text-muted-foreground mt-1">
          Learn high-level and low-level system design concepts for technical interviews
        </p>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <aside className="md:col-span-1 space-y-6">
          <div className="rounded-lg border overflow-hidden">
            <div className="bg-muted px-4 py-3 font-medium">Navigation</div>
            <div className="p-2">
              <button 
                className={`flex items-center gap-2 w-full rounded-md px-3 py-2 text-sm transition-colors ${selectedView.type === 'topics' || selectedView.type === 'topic-detail' ? 'bg-secondary' : 'hover:bg-muted'}`}
                onClick={() => setSelectedView({ type: 'topics' })}
              >
                <LayoutGridIcon className="h-4 w-4" />
                <span>Study Topics</span>
              </button>
              <button 
                className={`flex items-center gap-2 w-full rounded-md px-3 py-2 text-sm transition-colors ${selectedView.type === 'question' ? 'bg-secondary' : 'hover:bg-muted'}`}
                onClick={() => setSelectedView({ type: 'topics' })}
              >
                <BookOpenIcon className="h-4 w-4" />
                <span>Practice Questions</span>
              </button>
              <button 
                className={`flex items-center gap-2 w-full rounded-md px-3 py-2 text-sm transition-colors ${selectedView.type === 'chat' ? 'bg-secondary' : 'hover:bg-muted'}`}
                onClick={() => setSelectedView({ type: 'chat' })}
              >
                <MessageCircleIcon className="h-4 w-4" />
                <span>AI Tutor Chat</span>
              </button>
            </div>
          </div>
          
          {selectedView.type === 'chat' ? (
            <div className="rounded-lg border overflow-hidden">
              <div className="bg-muted px-4 py-3 font-medium">Chat Features</div>
              <div className="p-4 text-sm space-y-2">
                <p className="text-muted-foreground">Ask the AI tutor about:</p>
                <ul className="space-y-1 list-disc list-inside pl-2">
                  <li>System design principles</li>
                  <li>Architecture patterns</li>
                  <li>Interview strategies</li>
                  <li>Practice problem solving</li>
                  <li>Code design questions</li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="rounded-lg border overflow-hidden">
              <div className="bg-muted px-4 py-3 font-medium">Learning Path</div>
              <div className="p-4 text-sm space-y-2">
                <p>Master system design interviews with this guided approach:</p>
                <ol className="space-y-2 list-decimal list-inside pl-2">
                  <li>Learn core concepts from study topics</li>
                  <li>Review sample interview questions</li>
                  <li>Practice with the AI tutor</li>
                  <li>Apply knowledge to real-world designs</li>
                </ol>
              </div>
            </div>
          )}
        </aside>
        
        <main className="md:col-span-2 lg:col-span-3">
          {selectedView.type === 'topics' && (
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
              <div className="flex justify-between items-center">
                <TabsList>
                  <TabsTrigger value="high-level">High-Level Design</TabsTrigger>
                  <TabsTrigger value="low-level">Low-Level Design</TabsTrigger>
                </TabsList>
                <button 
                  className="text-sm text-primary hover:underline"
                  onClick={() => setSelectedView({ type: 'chat' })}
                >
                  Ask the tutor →
                </button>
              </div>
              
              <TabsContent value="high-level" className="space-y-8 mt-0">
                <div>
                  <h2 className="text-xl font-semibold mb-4">High-Level System Design Topics</h2>
                  {renderTopics()}
                </div>
                
                <div>
                  <h2 className="text-xl font-semibold mb-4">Practice Interview Questions</h2>
                  {renderPracticeQuestions()}
                </div>
              </TabsContent>
              
              <TabsContent value="low-level" className="space-y-8 mt-0">
                <div>
                  <h2 className="text-xl font-semibold mb-4">Low-Level System Design Topics</h2>
                  {renderTopics()}
                </div>
                
                <div>
                  <h2 className="text-xl font-semibold mb-4">Practice Interview Questions</h2>
                  {renderPracticeQuestions()}
                </div>
              </TabsContent>
            </Tabs>
          )}
          
          {selectedView.type === 'topic-detail' && selectedTopic && (
            <TopicDetail
              title={selectedTopic.title}
              description={selectedTopic.description}
              keyPoints={selectedTopic.keyPoints}
              examples={selectedTopic.examples}
              commonQuestions={selectedTopic.commonQuestions}
              onBack={handleBackToTopics}
              onAskQuestion={handleAskQuestion}
            />
          )}
          
          {selectedView.type === 'question' && selectedQuestion && (
            <InterviewQuestion
              title={selectedQuestion.title}
              difficulty={selectedQuestion.difficulty}
              category={selectedQuestion.category}
              description={selectedQuestion.description}
              requirements={selectedQuestion.requirements}
              sampleAnswer={selectedQuestion.sampleAnswer}
              onBack={handleBackToTopics}
              onPractice={() => handleAskQuestion(`Help me solve this problem: ${selectedQuestion.title}`)}
            />
          )}
          
          {selectedView.type === 'chat' && (
            <div className="h-[700px] border rounded-lg overflow-hidden">
              <div className="bg-muted px-4 py-3 font-medium">AI Tutor Chat</div>
              <div className="h-[calc(100%-44px)]">
                <TutorChat
                  onSelectTopic={(topic) => {
                    // You can handle topic selection from chat if needed
                  }}
                />
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Index;
