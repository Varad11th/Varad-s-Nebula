
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Home from './components/Home';
import PracticeDashboard from './components/PracticeDashboard';
import QuizPlayer from './components/QuizPlayer';
import PYQSearch from './components/PYQSearch';
import AITutor from './components/AITutor';
import Analytics from './components/Analytics';
import LoadingSpinner from './components/LoadingSpinner';
import { Question, Subject } from './types';

interface SessionStats {
  totalAttempted: number;
  totalCorrect: number;
  subjectStats: Record<string, { correct: number, total: number }>;
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [activeQuestions, setActiveQuestions] = useState<Question[] | null>(null);
  const [appStats, setAppStats] = useState<SessionStats>({
    totalAttempted: 0,
    totalCorrect: 0,
    subjectStats: {
      'Physics': { correct: 0, total: 0 },
      'Chemistry': { correct: 0, total: 0 },
      'Mathematics': { correct: 0, total: 0 },
      'Biology': { correct: 0, total: 0 },
    }
  });

  const handleStartQuiz = (questions: Question[]) => {
    setActiveQuestions(questions);
  };

  const handleFinishQuiz = (score: number) => {
    if (!activeQuestions) return;

    const subject = activeQuestions[0].subject;
    setAppStats(prev => ({
      ...prev,
      totalAttempted: prev.totalAttempted + activeQuestions.length,
      totalCorrect: prev.totalCorrect + score,
      subjectStats: {
        ...prev.subjectStats,
        [subject]: {
          correct: prev.subjectStats[subject].correct + score,
          total: prev.subjectStats[subject].total + activeQuestions.length
        }
      }
    }));

    setActiveQuestions(null);
    setActiveTab('analytics');
  };

  const handleExitQuiz = () => {
    setActiveQuestions(null);
    setActiveTab('practice');
  };

  const renderContent = () => {
    if (activeQuestions) {
      return (
        <QuizPlayer 
          questions={activeQuestions} 
          onFinish={handleFinishQuiz} 
          onExit={handleExitQuiz} 
        />
      );
    }

    switch (activeTab) {
      case 'home':
        return <Home onStart={() => setActiveTab('practice')} />;
      case 'practice':
        return <PracticeDashboard onStartQuiz={handleStartQuiz} />;
      case 'pyq':
        return <PYQSearch />;
      case 'tutor':
        return <AITutor />;
      case 'analytics':
        return <Analytics stats={appStats} />;
      default:
        return <Home onStart={() => setActiveTab('practice')} />;
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      <React.Suspense fallback={<div className="h-full w-full flex items-center justify-center"><LoadingSpinner message="Entering the Nebula..." /></div>}>
        {renderContent()}
      </React.Suspense>
    </Layout>
  );
};

export default App;
