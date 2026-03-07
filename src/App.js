import React, { useState, useEffect } from 'react';

// Generate random dot pattern as SVG
const generateRandomDotsBg = () => {
  let svg = '<svg width="200" height="200" xmlns="http://www.w3.org/2000/svg">';
  for (let i = 0; i < 50; i++) {
    const x = Math.random() * 200;
    const y = Math.random() * 200;
    const radius = Math.random() * 1.5 + 0.8;
    svg += `<circle cx="${x}" cy="${y}" r="${radius}" fill="rgba(60,30,20,0.4)" />`;
  }
  svg += '</svg>';
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};

const randomDotsBg = generateRandomDotsBg();

export default function Top10Game() {
  const [currentPage, setCurrentPage] = useState('home');
  
  // Initialize gameData from localStorage or use default
  const [gameData, setGameData] = useState(() => {
    const saved = localStorage.getItem('top10GameData');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error loading saved games:', e);
      }
    }
    // Default questions
    return [
      {
        id: 1,
        question: 'أعلى الدول مساحة في العالم؟',
        questionEn: 'Largest countries by area in the world?',
        answers: [
          { rank: 1, text: 'روسيا', points: 1 },
          { rank: 2, text: 'كندا', points: 2 },
          { rank: 3, text: 'الولايات المتحدة', points: 3 },
          { rank: 4, text: 'الصين', points: 4 },
          { rank: 5, text: 'البرازيل', points: 5 },
          { rank: 6, text: 'أستراليا', points: 6 },
          { rank: 7, text: 'الهند', points: 7 },
          { rank: 8, text: 'الأرجنتين', points: 8 },
          { rank: 9, text: 'كازاخستان', points: 9 },
          { rank: 10, text: 'الجزائر', points: 10 }
        ]
      },
      {
        id: 2,
        question: 'أكثر الوجبات اكلا في العالم؟',
        questionEn: 'Most eaten meals/dishes in the world?',
        answers: [
          { rank: 1, text: 'البيتزا', points: 1 },
          { rank: 2, text: 'البرغر', points: 2 },
          { rank: 3, text: 'النودلز / المكرونة', points: 3 },
          { rank: 4, text: 'البطاطس المقلية', points: 4 },
          { rank: 5, text: 'الدجاج المقلي', points: 5 },
          { rank: 6, text: 'التاكو', points: 6 },
          { rank: 7, text: 'الساندويتشات', points: 7 },
          { rank: 8, text: 'الكيسة', points: 8 },
          { rank: 9, text: 'الشاورما', points: 9 },
          { rank: 10, text: 'الكاري', points: 10 }
        ]
      },
      {
        id: 3,
        question: 'أعلى 10 مدن من حيث السكان في السعودية؟',
        questionEn: 'Top 10 most populated cities in Saudi Arabia?',
        answers: [
          { rank: 1, text: 'الرياض', points: 1 },
          { rank: 2, text: 'جدة', points: 2 },
          { rank: 3, text: 'الدمام', points: 3 },
          { rank: 4, text: 'مكة المكرمة', points: 4 },
          { rank: 5, text: 'المدينة المنورة', points: 5 },
          { rank: 6, text: 'الأحساء', points: 6 },
          { rank: 7, text: 'تبوك', points: 7 },
          { rank: 8, text: 'خميس مشيط', points: 8 },
          { rank: 9, text: 'الطائف', points: 9 },
          { rank: 10, text: 'حفر الباطن', points: 10 }
        ]
      },
      {
        id: 4,
        question: 'أعلى اللغات تحديثا في العالم؟',
        questionEn: 'Most spoken languages in the world?',
        answers: [
          { rank: 1, text: 'الصينية', points: 1 },
          { rank: 2, text: 'الإسبانية', points: 2 },
          { rank: 3, text: 'الإنجليزية', points: 3 },
          { rank: 4, text: 'الهندية', points: 4 },
          { rank: 5, text: 'العربية', points: 5 },
          { rank: 6, text: 'البنغالية', points: 6 },
          { rank: 7, text: 'البرتغالية', points: 7 },
          { rank: 8, text: 'الروسية', points: 8 },
          { rank: 9, text: 'اليابانية', points: 9 },
          { rank: 10, text: 'البنجابية', points: 10 }
        ]
      },
      {
        id: 5,
        question: 'حيوانات محبوبة لدى الناس؟',
        questionEn: 'Beloved animals by people?',
        answers: [
          { rank: 1, text: 'الكلاب', points: 1 },
          { rank: 2, text: 'القطط', points: 2 },
          { rank: 3, text: 'الأرانب', points: 3 },
          { rank: 4, text: 'الطيور', points: 4 },
          { rank: 5, text: 'الأسماك', points: 5 },
          { rank: 6, text: 'الخيول', points: 6 },
          { rank: 7, text: 'الفئران / الهامستر', points: 7 },
          { rank: 8, text: 'السلاحف', points: 8 },
          { rank: 9, text: 'الأغنام', points: 9 },
          { rank: 10, text: 'القردة', points: 10 }
        ]
      },
      {
        id: 6,
        question: 'اختراعات غيرت العالم؟',
        questionEn: 'Inventions that changed the world?',
        answers: [
          { rank: 1, text: 'الإنترنت', points: 1 },
          { rank: 2, text: 'الكهرباء', points: 2 },
          { rank: 3, text: 'الهاتف', points: 3 },
          { rank: 4, text: 'الطباعة', points: 4 },
          { rank: 5, text: 'السيارة', points: 5 },
          { rank: 6, text: 'الطائرة', points: 6 },
          { rank: 7, text: 'الحاسوب', points: 7 },
          { rank: 8, text: 'البنسلين', points: 8 },
          { rank: 9, text: 'الرادار', points: 9 },
          { rank: 10, text: 'التلفزيون', points: 10 }
        ]
      },
      {
        id: 7,
        question: 'أعلى المسلسلات مشاهدة في التاريخ؟',
        questionEn: 'Most watched TV series in history?',
        answers: [
          { rank: 1, text: 'لعبة العروش', points: 1 },
          { rank: 2, text: 'Breaking Bad', points: 2 },
          { rank: 3, text: 'Friends', points: 3 },
          { rank: 4, text: 'Stranger Things', points: 4 },
          { rank: 5, text: 'The Crown', points: 5 },
          { rank: 6, text: 'The Office', points: 6 },
          { rank: 7, text: 'Squid Game', points: 7 },
          { rank: 8, text: 'The Mandalorian', points: 8 },
          { rank: 9, text: 'Sherlock', points: 9 },
          { rank: 10, text: 'The Witcher', points: 10 }
        ]
      },
      {
        id: 8,
        question: 'أكثر التطبيقات تحميلا في العالم؟',
        questionEn: 'Most downloaded apps in the world?',
        answers: [
          { rank: 1, text: 'WhatsApp', points: 1 },
          { rank: 2, text: 'Facebook', points: 2 },
          { rank: 3, text: 'Instagram', points: 3 },
          { rank: 4, text: 'TikTok', points: 4 },
          { rank: 5, text: 'WeChat', points: 5 },
          { rank: 6, text: 'Telegram', points: 6 },
          { rank: 7, text: 'Snapchat', points: 7 },
          { rank: 8, text: 'YouTube', points: 8 },
          { rank: 9, text: 'Gmail', points: 9 },
          { rank: 10, text: 'Uber', points: 10 }
        ]
      }
    ];
  });

  const [gameState, setGameState] = useState({
    currentQuestion: 0,
    team1: { name: 'Team 1', score: 0, strikes: 0 },
    team2: { name: 'Team 2', score: 0, strikes: 0 },
    currentTeam: 1,
    revealedAnswers: [],
    gameActive: false
  });

  const [adminForm, setAdminForm] = useState({
    question: '',
    questionEn: '',
    answers: Array(10).fill('').map((_, i) => ({ rank: i + 1, text: '' }))
  });

  // Save gameData to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('top10GameData', JSON.stringify(gameData));
  }, [gameData]);

  const startNewGame = () => {
    setGameState({
      currentQuestion: 0,
      team1: { name: 'Team 1', score: 0, strikes: 0 },
      team2: { name: 'Team 2', score: 0, strikes: 0 },
      currentTeam: 1,
      revealedAnswers: [],
      gameActive: true
    });
    setCurrentPage('game');
  };

  const selectAnswer = (answerIndex) => {
    if (gameState.revealedAnswers.includes(answerIndex)) return;
    
    // Prevent locked team from answering
    const currentTeamKey = gameState.currentTeam === 1 ? 'team1' : 'team2';
    if (gameState[currentTeamKey].strikes >= 3) {
      alert('This team is locked and cannot answer!');
      return;
    }

    const currentQ = gameData[gameState.currentQuestion];
    const answer = currentQ.answers[answerIndex];
    const updatedRevealed = [...gameState.revealedAnswers, answerIndex];
    
    const newGameState = { ...gameState, revealedAnswers: updatedRevealed };
    newGameState[currentTeamKey] = {
      ...gameState[currentTeamKey],
      score: gameState[currentTeamKey].score + answer.points
    };

    // Get the other team
    const otherTeam = gameState.currentTeam === 1 ? 2 : 1;
    const otherTeamKey = otherTeam === 1 ? 'team1' : 'team2';
    
    // When both teams are locked, don't switch - stay on current page
    // Buttons will appear to reveal answers or move to next question
    if (newGameState[otherTeamKey].strikes >= 3) {
      // Other team is locked, so current team continues (don't switch)
      // Stay with current team - DON'T end game
    } else {
      // Other team is NOT locked, switch to them
      newGameState.currentTeam = otherTeam;
    }

    setGameState(newGameState);
  };

  const giveStrike = () => {
    const currentTeamKey = gameState.currentTeam === 1 ? 'team1' : 'team2';
    
    // Prevent locked team from giving strike
    if (gameState[currentTeamKey].strikes >= 3) {
      alert('This team is locked and cannot answer!');
      return;
    }
    
    const newTeam = { ...gameState[currentTeamKey], strikes: gameState[currentTeamKey].strikes + 1 };
    
    const newGameState = { ...gameState };
    newGameState[currentTeamKey] = newTeam;

    const otherTeam = gameState.currentTeam === 1 ? 2 : 1;
    const otherTeamKey = otherTeam === 1 ? 'team1' : 'team2';

    // When both teams are locked, don't end game - show buttons instead
    if (newGameState[otherTeamKey].strikes >= 3) {
      // Other team is locked, so current team continues (don't switch)
      // Stay with current team - DON'T end game, show buttons
    } else {
      // Other team is NOT locked, switch to them
      newGameState.currentTeam = otherTeam;
    }

    setGameState(newGameState);
  };

  const revealRemainingAnswers = () => {
    const currentQ = gameData[gameState.currentQuestion];
    // Reveal all unanswered answers
    const allAnswerIndices = currentQ.answers.map((_, idx) => idx);
    setGameState({
      ...gameState,
      revealedAnswers: allAnswerIndices
    });
  };

  const nextQuestion = () => {
    const totalQuestions = gameData.length;
    const currentQuestionIndex = gameState.currentQuestion;
    
    if (currentQuestionIndex < totalQuestions - 1) {
      // Move to next question and RESET strikes for both teams
      // Alternate starting team: if current was 1, next is 2, and vice versa
      const nextStartingTeam = currentQuestionIndex % 2 === 0 ? 2 : 1;
      
      setGameState({
        ...gameState,
        currentQuestion: currentQuestionIndex + 1,
        revealedAnswers: [],
        currentTeam: nextStartingTeam,
        team1: { ...gameState.team1, strikes: 0 },
        team2: { ...gameState.team2, strikes: 0 }
      });
    } else {
      // No more questions - game over
      setGameState({ 
        ...gameState, 
        gameActive: false 
      });
    }
  };

  const addQuestion = () => {
    if (!adminForm.question.trim() || !adminForm.questionEn.trim()) {
      alert('Please fill in both question fields');
      return;
    }

    const newQuestion = {
      id: gameData.length + 1,
      question: adminForm.question,
      questionEn: adminForm.questionEn,
      answers: adminForm.answers.filter(a => a.text.trim()).map((a, i) => ({
        ...a,
        rank: i + 1,
        points: i + 1
      }))
    };

    if (newQuestion.answers.length < 5) {
      alert('Please add at least 5 answers');
      return;
    }

    setGameData([...gameData, newQuestion]);
    setAdminForm({
      question: '',
      questionEn: '',
      answers: Array(10).fill('').map((_, i) => ({ rank: i + 1, text: '' }))
    });
    alert('Question added successfully!');
  };

  const updateAnswerText = (index, value) => {
    const newAnswers = [...adminForm.answers];
    newAnswers[index] = { ...newAnswers[index], text: value };
    setAdminForm({ ...adminForm, answers: newAnswers });
  };

  // HOME PAGE
  if (currentPage === 'home') {
    return (
      <div style={{
        minHeight: '100vh',
        padding: '24px',
        display: 'flex',
        alignItems: 'center',
        backgroundColor: '#1f2937',
        backgroundImage: randomDotsBg,
        backgroundSize: '200px 200px',
        backgroundRepeat: 'repeat'
      }}>
        <div style={{ maxWidth: '900px', width: '100%', margin: '0 auto' }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div style={{
              display: 'inline-block',
              border: '4px solid black',
              padding: '24px 48px',
              borderRadius: '8px',
              boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
              marginBottom: '24px',
              backgroundColor: '#ff0054',
              transform: 'scale(1)',
              transition: 'transform 0.3s'
            }}>
              <h1 style={{
                fontSize: '48px',
                fontWeight: 'black',
                color: 'white',
                margin: '0',
                fontFamily: 'Impact, sans-serif'
              }}>
                TOP 10 with Seba
              </h1>
            </div>
          </div>

          {/* Main Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
            <button
              onClick={startNewGame}
              style={{
                width: '100%',
                color: 'white',
                fontWeight: 'black',
                padding: '24px 32px',
                border: '4px solid black',
                borderRadius: '8px',
                boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
                fontSize: '24px',
                backgroundColor: '#137547',
                cursor: 'pointer',
                transition: 'all 0.3s',
                fontFamily: 'Arial, sans-serif'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            >
              START GAME
            </button>

            <button
              onClick={() => setCurrentPage('admin')}
              style={{
                width: '100%',
                color: 'white',
                fontWeight: 'black',
                padding: '24px 32px',
                border: '4px solid black',
                borderRadius: '8px',
                boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
                fontSize: '24px',
                backgroundColor: '#134074',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            >
              ADMIN PANEL
            </button>

            <button
              onClick={() => setCurrentPage('questions')}
              style={{
                width: '100%',
                color: 'white',
                fontWeight: 'black',
                padding: '24px 32px',
                border: '4px solid black',
                borderRadius: '8px',
                boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
                fontSize: '24px',
                backgroundColor: '#f35b04',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            >
              BROWSE QUESTIONS ({gameData.length})
            </button>
          </div>

          {/* Info Box */}
          <div style={{
            border: '4px solid black',
            padding: '32px',
            borderRadius: '8px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
            backgroundColor: '#DB2777'
          }}>
            <h2 style={{
              fontSize: '32px',
              fontWeight: 'black',
              color: 'white',
              margin: '0 0 16px 0',
              textAlign: 'center'
            }}>
              كيفية اللعب
            </h2>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              color: 'white',
              fontWeight: 'bold',
              fontSize: '18px',
              direction: 'rtl',
              textAlign: 'right'
            }}>
              <p>✓ فريقان يتنافسان بالتبادل</p>
              <p>✓ انقر على الإجابات لكشفها</p>
              <p>✓ الإجابة الصحيحة = نقاط مكتسبة</p>
              <p>✓ الإجابة الخاطئة = خطأ (❌)</p>
              <p>✓ 3 أخطاء = تبديل الفريق</p>
              <p>✓ أعلى درجة تفوز! 🏆</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // GAME PAGE
  if (currentPage === 'game' && gameState.gameActive) {
    const currentQ = gameData[gameState.currentQuestion];
    const isTeam1 = gameState.currentTeam === 1;

    return (
      <div style={{
        minHeight: '100vh',
        padding: '24px',
        backgroundColor: '#CA6702',
        backgroundImage: randomDotsBg,
        backgroundSize: '200px 200px',
        backgroundRepeat: 'repeat'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {/* Top Score Boxes */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
            <div style={{
              backgroundColor: '#0d7377',
              border: '4px solid black',
              padding: '12px 24px',
              borderRadius: '8px'
            }}>
              <p style={{ color: 'white', fontSize: '32px', fontWeight: 'black', margin: '0' }}>
                {gameState.team1.score}
              </p>
            </div>

            <div style={{ textAlign: 'center' }}>
              <h2 style={{
                color: 'white',
                fontSize: '24px',
                fontWeight: 'black',
                textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
              }}>
                Question {gameState.currentQuestion + 1}/{gameData.length}
              </h2>
              <p style={{
                fontSize: '20px',
                fontWeight: 'black',
                marginTop: '8px',
                color: 'white',
                backgroundColor: isTeam1 ? (gameState.team1.strikes >= 3 ? '#6b7280' : '#dc2626') : (gameState.team2.strikes >= 3 ? '#6b7280' : '#2563eb'),
                padding: '12px 20px',
                borderRadius: '8px',
                border: '3px solid black'
              }}>
                {isTeam1 ? '🔴 TEAM 1' : '🔵 TEAM 2'} {gameState[isTeam1 ? 'team1' : 'team2'].strikes >= 3 ? '(LOCKED)' : 'TURN'}
              </p>
            </div>

            <div style={{
              backgroundColor: '#0d7377',
              border: '4px solid black',
              padding: '12px 24px',
              borderRadius: '8px'
            }}>
              <p style={{ color: 'white', fontSize: '32px', fontWeight: 'black', margin: '0' }}>
                {gameState.team2.score}
              </p>
            </div>
          </div>

          {/* Question Box */}
          <div style={{ marginBottom: '32px' }}>
            <div style={{
              backgroundColor: '#ec4899',
              border: '4px solid black',
              padding: '32px',
              borderRadius: '8px',
              boxShadow: '0 10px 25px rgba(0,0,0,0.3)'
            }}>
              <p style={{
                color: 'white',
                textAlign: 'center',
                fontSize: '32px',
                fontWeight: 'black',
                margin: '0 0 8px 0'
              }}>
                {currentQ.question}
              </p>
              <p style={{
                color: 'white',
                textAlign: 'center',
                fontSize: '14px',
                fontWeight: '500',
                margin: '0'
              }}>
                {currentQ.questionEn}
              </p>
            </div>
          </div>

          {/* Answers List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
            {currentQ.answers.map((answer, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                {/* Answer Button */}
                <button
                  onClick={() => selectAnswer(idx)}
                  disabled={gameState.revealedAnswers.includes(idx)}
                  style={{
                    flex: 1,
                    padding: '16px',
                    border: '4px solid black',
                    fontWeight: 'black',
                    fontSize: gameState.revealedAnswers.includes(idx) ? '20px' : '16px',
                    backgroundColor: gameState.revealedAnswers.includes(idx) ? '#e9c46a' : '#14b8a6',
                    color: '#000000',
                    cursor: gameState.revealedAnswers.includes(idx) ? 'not-allowed' : 'pointer',
                    borderRadius: '8px',
                    opacity: 1,
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => !gameState.revealedAnswers.includes(idx) && (e.target.style.backgroundColor = '#0d9488')}
                  onMouseLeave={(e) => !gameState.revealedAnswers.includes(idx) && (e.target.style.backgroundColor = '#14b8a6')}
                >
                  {!gameState.revealedAnswers.includes(idx) ? 'Click to reveal' : answer.text}
                </button>

                {/* Rank Number Box */}
                <div style={{
                  backgroundColor: '#ec4899',
                  border: '4px solid black',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  minWidth: 'fit-content'
                }}>
                  <p style={{ color: 'white', fontSize: '20px', fontWeight: 'black', margin: '0' }}>
                    {answer.rank}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Revealed Answers Info */}
          {gameState.revealedAnswers.length > 0 && (
            <div style={{
              backgroundColor: 'white',
              border: '4px solid black',
              padding: '16px',
              borderRadius: '8px',
              marginBottom: '32px',
              boxShadow: '0 10px 25px rgba(0,0,0,0.3)'
            }}>
              <p style={{ fontWeight: 'black', color: '#1f2937', margin: '0 0 16px 0', fontSize: '18px' }}>
                Points earned this round: {currentQ.answers
                  .filter((_, idx) => gameState.revealedAnswers.includes(idx))
                  .reduce((sum, ans) => sum + ans.points, 0)}
              </p>
              <p style={{ fontWeight: 'black', color: '#1f2937', fontSize: '20px', margin: '0 0 8px 0' }}>
                Team 1 Strikes: {'⚠️'.repeat(gameState.team1.strikes)}/3 {gameState.team1.strikes >= 3 ? '(LOCKED)' : ''}
              </p>
              <p style={{ fontWeight: 'black', color: '#1f2937', fontSize: '20px', margin: '0' }}>
                Team 2 Strikes: {'⚠️'.repeat(gameState.team2.strikes)}/3 {gameState.team2.strikes >= 3 ? '(LOCKED)' : ''}
              </p>
            </div>
          )}

          {/* Buttons Section */}
          {gameState.revealedAnswers.length < currentQ.answers.length && !(gameState.team1.strikes >= 3 && gameState.team2.strikes >= 3) && ((gameState.currentTeam === 1 && gameState.team1.strikes < 3) || (gameState.currentTeam === 2 && gameState.team2.strikes < 3)) && (
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '16px' }}>
              <button
                onClick={giveStrike}
                style={{
                  backgroundColor: '#dc2626',
                  color: 'white',
                  fontWeight: 'black',
                  padding: '12px 24px',
                  border: '4px solid black',
                  borderRadius: '8px',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  fontSize: '16px'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#b91c1c'}
                onMouseLeave={(e) => e.target.style.backgroundColor = '#dc2626'}
              >
                ❌ WRONG ANSWER (Auto-Switch)
              </button>
            </div>
          )}

          {(gameState.revealedAnswers.length === currentQ.answers.length || (gameState.team1.strikes >= 3 && gameState.team2.strikes >= 3)) && (
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '16px' }}>
              {gameState.team1.strikes >= 3 && gameState.team2.strikes >= 3 && gameState.revealedAnswers.length < currentQ.answers.length && (
                <button
                  onClick={revealRemainingAnswers}
                  style={{
                    backgroundColor: '#7c3aed',
                    color: 'white',
                    fontWeight: 'black',
                    padding: '12px 24px',
                    border: '4px solid black',
                    borderRadius: '8px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
                    cursor: 'pointer',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#6d28d9'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = '#7c3aed'}
                >
                  REVEAL REMAINING ANSWERS
                </button>
              )}
              <button
                onClick={nextQuestion}
                style={{
                  backgroundColor: '#16a34a',
                  color: 'white',
                  fontWeight: 'black',
                  padding: '12px 24px',
                  border: '4px solid black',
                  borderRadius: '8px',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#15803d'}
                onMouseLeave={(e) => e.target.style.backgroundColor = '#16a34a'}
              >
                NEXT QUESTION
              </button>
            </div>
          )}

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => {
                setCurrentPage('home');
                setGameState({ ...gameState, gameActive: false });
              }}
              style={{
                backgroundColor: '#374151',
                color: 'white',
                fontWeight: 'bold',
                padding: '12px 24px',
                border: '4px solid black',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#1f2937'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#374151'}
            >
              MENU
            </button>
          </div>
        </div>
      </div>
    );
  }

  // GAME OVER PAGE
  if (currentPage === 'game' && !gameState.gameActive) {
    const winner = gameState.team1.score > gameState.team2.score ? 'Team 1' : gameState.team2.score > gameState.team1.score ? 'Team 2' : 'Tie';

    return (
      <div style={{
        minHeight: '100vh',
        padding: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#CA6702',
        backgroundImage: randomDotsBg,
        backgroundSize: '200px 200px',
        backgroundRepeat: 'repeat'
      }}>
        <div style={{ maxWidth: '600px', width: '100%', textAlign: 'center' }}>
          <div style={{
            backgroundColor: '#ec4899',
            border: '4px solid black',
            padding: '48px',
            borderRadius: '8px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
            marginBottom: '32px'
          }}>
            <h1 style={{ fontSize: '56px', fontWeight: 'black', color: 'white', margin: '0 0 32px 0' }}>
              GAME OVER!
            </h1>

            <h2 style={{ fontSize: '36px', fontWeight: 'black', color: '#fbbf24', margin: '0 0 32px 0' }}>
              FINAL SCORES
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', marginBottom: '32px' }}>
              <div style={{
                padding: '24px',
                border: '4px solid black',
                borderRadius: '8px',
                backgroundColor: gameState.team1.score > gameState.team2.score ? '#fcd34d' : '#d1d5db'
              }}>
                <p style={{ fontSize: '18px', fontWeight: 'black', color: '#1f2937', margin: '0 0 8px 0' }}>
                  🔴 TEAM 1
                </p>
                <p style={{ fontSize: '48px', fontWeight: 'black', color: '#b91c1c', margin: '0' }}>
                  {gameState.team1.score}
                </p>
              </div>
              <div style={{
                padding: '24px',
                border: '4px solid black',
                borderRadius: '8px',
                backgroundColor: gameState.team2.score > gameState.team1.score ? '#fcd34d' : '#d1d5db'
              }}>
                <p style={{ fontSize: '18px', fontWeight: 'black', color: '#1f2937', margin: '0 0 8px 0' }}>
                  🔵 TEAM 2
                </p>
                <p style={{ fontSize: '48px', fontWeight: 'black', color: '#1e40af', margin: '0' }}>
                  {gameState.team2.score}
                </p>
              </div>
            </div>

            <div style={{
              marginBottom: '32px',
              padding: '24px',
              backgroundColor: '#fcd34d',
              border: '4px solid black',
              borderRadius: '8px'
            }}>
              <p style={{ fontSize: '28px', fontWeight: 'black', color: '#1f2937', margin: '0' }}>
                🏆 {winner} WINS! 🏆
              </p>
            </div>
          </div>

          <button
            onClick={() => setCurrentPage('home')}
            style={{
              backgroundColor: '#16a34a',
              color: 'white',
              fontWeight: 'black',
              padding: '16px 32px',
              border: '4px solid black',
              borderRadius: '8px',
              boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
              fontSize: '20px',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#15803d'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#16a34a'}
          >
            🏠 BACK TO HOME
          </button>
        </div>
      </div>
    );
  }

  // ADMIN PAGE
  if (currentPage === 'admin') {
    return (
      <div style={{
        minHeight: '100vh',
        padding: '24px',
        backgroundColor: '#CA6702',
        backgroundImage: randomDotsBg,
        backgroundSize: '200px 200px',
        backgroundRepeat: 'repeat'
      }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
            <div style={{
              backgroundColor: '#2563eb',
              border: '4px solid black',
              padding: '16px 32px',
              borderRadius: '8px'
            }}>
              <h1 style={{ fontSize: '32px', fontWeight: 'black', color: 'white', margin: '0' }}>
                ADMIN PANEL
              </h1>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => {
                  if (window.confirm('Are you sure you want to delete ALL questions? This cannot be undone!')) {
                    localStorage.removeItem('top10GameData');
                    setGameData([
                      {
                        id: 1,
                        question: 'أعلى الدول مساحة في العالم؟',
                        questionEn: 'Largest countries by area in the world?',
                        answers: [
                          { rank: 1, text: 'روسيا', points: 1 },
                          { rank: 2, text: 'كندا', points: 2 },
                          { rank: 3, text: 'الولايات المتحدة', points: 3 },
                          { rank: 4, text: 'الصين', points: 4 },
                          { rank: 5, text: 'البرازيل', points: 5 },
                          { rank: 6, text: 'أستراليا', points: 6 },
                          { rank: 7, text: 'الهند', points: 7 },
                          { rank: 8, text: 'الأرجنتين', points: 8 },
                          { rank: 9, text: 'كازاخستان', points: 9 },
                          { rank: 10, text: 'الجزائر', points: 10 }
                        ]
                      }
                    ]);
                    alert('All questions deleted! Reset to default question.');
                  }
                }}
                style={{
                  backgroundColor: '#dc2626',
                  color: 'white',
                  fontWeight: 'black',
                  padding: '12px 16px',
                  border: '4px solid black',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                🗑️ RESET
              </button>
              <button
                onClick={() => setCurrentPage('home')}
                style={{
                  backgroundColor: '#374151',
                  color: 'white',
                  fontWeight: 'black',
                  padding: '12px 24px',
                  border: '4px solid black',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                🏠 BACK
              </button>
            </div>
          </div>

          {/* Add Question Form */}
          <div style={{
            backgroundColor: 'white',
            border: '4px solid black',
            padding: '32px',
            borderRadius: '8px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
            marginBottom: '32px'
          }}>
            <div style={{ backgroundColor: '#dbeafe', border: '3px solid #2563eb', padding: '16px', borderRadius: '8px', marginBottom: '24px' }}>
              <p style={{ color: '#1e40af', fontWeight: 'bold', margin: '0' }}>
                💾 All your questions are automatically saved! They will stay even after you close and reopen the app.
              </p>
            </div>
            <h2 style={{ fontSize: '24px', fontWeight: 'black', color: '#2563eb', marginBottom: '24px' }}>
              Add New Question
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: 'black', color: '#1f2937', marginBottom: '8px' }}>
                  Question (Arabic)
                </label>
                <input
                  type="text"
                  value={adminForm.question}
                  onChange={(e) => setAdminForm({ ...adminForm, question: e.target.value })}
                  placeholder="أدخل السؤال بالعربية"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '3px solid #1f2937',
                    borderRadius: '8px',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: 'black', color: '#1f2937', marginBottom: '8px' }}>
                  Question (English)
                </label>
                <input
                  type="text"
                  value={adminForm.questionEn}
                  onChange={(e) => setAdminForm({ ...adminForm, questionEn: e.target.value })}
                  placeholder="Enter question in English"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '3px solid #1f2937',
                    borderRadius: '8px',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    boxSizing: 'border-box'
                  }}
                />
              </div>
            </div>

            {/* Answers Grid */}
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 'black', color: '#1f2937', marginBottom: '16px' }}>
                Answers (ordered from most popular to least popular)
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                {adminForm.answers.map((answer, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{
                      fontWeight: 'black',
                      fontSize: '14px',
                      color: 'white',
                      backgroundColor: '#ec4899',
                      border: '2px solid black',
                      padding: '8px 12px',
                      borderRadius: '4px',
                      minWidth: '48px',
                      textAlign: 'center'
                    }}>
                      #{idx + 1}
                    </span>
                    <input
                      type="text"
                      value={answer.text}
                      onChange={(e) => updateAnswerText(idx, e.target.value)}
                      placeholder={`Answer ${idx + 1} (${idx + 1} points)`}
                      style={{
                        flex: 1,
                        padding: '8px 12px',
                        border: '3px solid #1f2937',
                        borderRadius: '8px',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={addQuestion}
              style={{
                width: '100%',
                backgroundColor: '#16a34a',
                color: 'white',
                fontWeight: 'black',
                padding: '16px 24px',
                border: '4px solid black',
                borderRadius: '8px',
                boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
                fontSize: '16px',
                cursor: 'pointer'
              }}
            >
              ✅ ADD QUESTION
            </button>
          </div>

          {/* Questions List */}
          <div style={{
            backgroundColor: 'white',
            border: '4px solid black',
            padding: '32px',
            borderRadius: '8px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.3)'
          }}>
            <h2 style={{ fontSize: '24px', fontWeight: 'black', color: '#2563eb', marginBottom: '24px' }}>
              Existing Questions ({gameData.length})
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxHeight: '600px', overflowY: 'auto' }}>
              {gameData.map((question, qIdx) => (
                <div key={question.id} style={{
                  backgroundColor: '#f3f4f6',
                  border: '3px solid #1f2937',
                  padding: '16px',
                  borderRadius: '8px'
                }}>
                  <p style={{ fontWeight: 'black', color: '#1f2937', margin: '0 0 8px 0' }}>
                    Question {qIdx + 1}: {question.question}
                  </p>
                  <p style={{ fontSize: '14px', fontWeight: '500', color: '#4b5563', margin: '0 0 12px 0' }}>
                    {question.questionEn}
                  </p>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                    {question.answers.map((ans, aIdx) => (
                      <div key={aIdx} style={{
                        fontSize: '12px',
                        backgroundColor: 'white',
                        padding: '8px',
                        borderRadius: '4px',
                        border: '2px solid #9ca3af',
                        fontWeight: 'bold'
                      }}>
                        <span style={{ color: '#ec4899' }}>#{ans.rank}:</span> {ans.text} <span style={{ color: '#16a34a' }}>( +{ans.points})</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // QUESTIONS BROWSE PAGE
  if (currentPage === 'questions') {
    return (
      <div style={{
        minHeight: '100vh',
        padding: '24px',
        backgroundColor: '#CA6702',
        backgroundImage: randomDotsBg,
        backgroundSize: '200px 200px',
        backgroundRepeat: 'repeat'
      }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
            <div style={{
              backgroundColor: '#7c3aed',
              border: '4px solid black',
              padding: '16px 32px',
              borderRadius: '8px'
            }}>
              <h1 style={{ fontSize: '32px', fontWeight: 'black', color: 'white', margin: '0' }}>
                QUESTIONS LIBRARY
              </h1>
            </div>
            <button
              onClick={() => setCurrentPage('home')}
              style={{
                backgroundColor: '#374151',
                color: 'white',
                fontWeight: 'black',
                padding: '12px 24px',
                border: '4px solid black',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              🏠 BACK
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {gameData.map((question, qIdx) => (
              <div key={question.id} style={{
                backgroundColor: 'white',
                border: '4px solid black',
                padding: '32px',
                borderRadius: '8px',
                boxShadow: '0 10px 25px rgba(0,0,0,0.3)'
              }}>
                <h2 style={{ fontSize: '24px', fontWeight: 'black', color: '#7c3aed', margin: '0 0 8px 0' }}>
                  Question {qIdx + 1}
                </h2>
                <p style={{ fontSize: '18px', fontWeight: 'black', color: '#1f2937', margin: '0 0 8px 0' }}>
                  {question.question}
                </p>
                <p style={{ fontSize: '14px', fontWeight: '500', color: '#4b5563', margin: '0 0 24px 0' }}>
                  {question.questionEn}
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  {question.answers.map((answer, aIdx) => (
                    <div key={aIdx} style={{
                      backgroundColor: '#14b8a6',
                      border: '3px solid black',
                      padding: '16px',
                      borderRadius: '8px'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                        <span style={{
                          fontSize: '20px',
                          fontWeight: 'black',
                          color: 'white',
                          backgroundColor: '#ec4899',
                          border: '2px solid black',
                          padding: '6px 12px',
                          borderRadius: '4px',
                          minWidth: 'fit-content'
                        }}>
                          #{answer.rank}
                        </span>
                        <div>
                          <p style={{ fontWeight: 'black', color: '#1f2937', margin: '0 0 4px 0' }}>
                            {answer.text}
                          </p>
                          <p style={{ fontSize: '14px', fontWeight: 'black', color: 'white', margin: '0' }}>
                            +{answer.points} pts
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
}
