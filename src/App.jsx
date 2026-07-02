import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import MobileMenu from './components/MobileMenu.jsx';
import StartScreen from './components/StartScreen.jsx';
import QuizScreen from './components/QuizScreen.jsx';
import ResultsScreen from './components/ResultsScreen.jsx';
import GuideOverlay from './components/GuideOverlay.jsx';
import PracticeOverlay from './components/PracticeOverlay.jsx';

export default function App() {
  const [screen, setScreen] = useState("start"); // start | quiz | results
  const [level, setLevel] = useState(null);
  const [quizKey, setQuizKey] = useState(0);
  const [result, setResult] = useState({ score: 0, total: 10 });

  const [guideOpen, setGuideOpen] = useState(false);
  const [practiceOpen, setPracticeOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  function startQuiz(lvl) {
    setLevel(lvl);
    setQuizKey(k => k + 1);
    setScreen("quiz");
  }

  function retryQuiz() {
    setQuizKey(k => k + 1);
    setScreen("quiz");
  }

  function finishQuiz(score, total) {
    setResult({ score, total });
    setScreen("results");
  }

  function goHome() {
    setScreen("start");
  }

  function openGuide() {
    setMobileMenuOpen(false);
    setGuideOpen(true);
  }

  function openPractice() {
    setMobileMenuOpen(false);
    setPracticeOpen(true);
  }

  // Fecha overlays/menu com Escape
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key !== "Escape") return;
      if (guideOpen) setGuideOpen(false);
      else if (practiceOpen) setPracticeOpen(false);
      else if (mobileMenuOpen) setMobileMenuOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [guideOpen, practiceOpen, mobileMenuOpen]);

  return (
    <>
      <Header
        onOpenGuide={openGuide}
        onOpenPractice={openPractice}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        isMobileMenuOpen={mobileMenuOpen}
      />

      <MobileMenu
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenGuide={openGuide}
        onOpenPractice={openPractice}
      />

      {screen === "start" && <StartScreen onSelectLevel={startQuiz} />}
      {screen === "quiz" && (
        <QuizScreen key={quizKey} level={level} onExit={goHome} onFinish={finishQuiz} />
      )}
      {screen === "results" && (
        <ResultsScreen score={result.score} total={result.total} onRetry={retryQuiz} onHome={goHome} />
      )}

      <GuideOverlay open={guideOpen} onClose={() => setGuideOpen(false)} />
      <PracticeOverlay open={practiceOpen} onClose={() => setPracticeOpen(false)} />
    </>
  );
}
