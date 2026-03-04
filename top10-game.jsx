import React, { useState, useEffect } from 'react';
import { Trophy, Plus, Settings, Home, RotateCcw } from 'lucide-react';

// Generate random dot pattern as SVG to match the reference image
const generateRandomDotsBg = () => {
  let svg = '<svg width="200" height="200" xmlns="http://www.w3.org/2000/svg">';
  // Generate many small dots to match the image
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
  const [gameData, setGameData] = useState([
    {
      id: 1,
      question: 'أعلى الدول مساحة في العالم؟',
      questionEn: 'Largest countries by area in the world?',
      answers: [
        { rank: 1, text: 'روسيا', points: 10 },
        { rank: 2, text: 'كندا', points: 9 },
        { rank: 3, text: 'الولايات المتحدة', points: 8 },
        { rank: 4, text: 'الصين', points: 7 },
        { rank: 5, text: 'البرازيل', points: 6 },
        { rank: 6, text: 'أستراليا', points: 5 },
        { rank: 7, text: 'الهند', points: 4 },
        { rank: 8, text: 'الأرجنتين', points: 3 },
        { rank: 9, text: 'كازاخستان', points: 2 },
        { rank: 10, text: 'الجزائر', points: 1 }
      ]
    }
  ]);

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

    const answer = gameData[gameState.currentQuestion].answers[answerIndex];
    const updatedRevealed = [...gameState.revealedAnswers, answerIndex];
    
    const currentTeamKey = gameState.currentTeam === 1 ? 'team1' : 'team2';
    const newGameState = { ...gameState, revealedAnswers: updatedRevealed };
    newGameState[currentTeamKey] = {
      ...gameState[currentTeamKey],
      score: gameState[currentTeamKey].score + answer.points
    };

    setGameState(newGameState);
  };

  const giveStrike = () => {
    const currentTeamKey = gameState.currentTeam === 1 ? 'team1' : 'team2';
    const newTeam = { ...gameState[currentTeamKey], strikes: gameState[currentTeamKey].strikes + 1 };
    
    if (newTeam.strikes >= 3) {
      switchTeam();
    } else {
      setGameState({
        ...gameState,
        [currentTeamKey]: newTeam
      });
    }
  };

  const switchTeam = () => {
    setGameState({
      ...gameState,
      currentTeam: gameState.currentTeam === 1 ? 2 : 1,
      [gameState.currentTeam === 1 ? 'team1' : 'team2']: {
        ...gameState[gameState.currentTeam === 1 ? 'team1' : 'team2'],
        strikes: 0
      }
    });
  };

  const nextQuestion = () => {
    if (gameState.currentQuestion < gameData.length - 1) {
      setGameState({
        ...gameState,
        currentQuestion: gameState.currentQuestion + 1,
        revealedAnswers: [],
        currentTeam: 1,
        team1: { ...gameState.team1, strikes: 0 },
        team2: { ...gameState.team2, strikes: 0 }
      });
    } else {
      setGameState({ ...gameState, gameActive: false });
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
        points: 11 - (i + 1)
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
      <div 
        className="min-h-screen p-6 flex items-center"
        style={{
          backgroundColor: '#CA6702',
          backgroundImage: randomDotsBg,
          backgroundSize: '200px 200px',
          backgroundRepeat: 'repeat'
        }}
      >
        <div className="max-w-3xl mx-auto w-full">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-block border-4 border-black px-12 py-6 rounded-lg shadow-xl mb-6 transform hover:scale-105 transition-all" style={{ backgroundColor: '#ff0054' }}>
              <h1 className="text-5xl font-black text-white" style={{ fontFamily: 'Impact, sans-serif' }}>
                TOP 10 with Seba
              </h1>
            </div>
          </div>

          {/* Main Buttons */}
          <div className="space-y-4 mb-10">
            <button
              onClick={startNewGame}
              className="w-full text-white font-black py-6 px-8 border-4 border-black rounded-lg shadow-2xl transform hover:scale-105 transition-all text-2xl"
              style={{ backgroundColor: '#137547' }}
            >
              START GAME
            </button>

            <button
              onClick={() => setCurrentPage('admin')}
              className="w-full text-white font-black py-6 px-8 border-4 border-black rounded-lg shadow-2xl transform hover:scale-105 transition-all text-2xl"
              style={{ backgroundColor: '#134074' }}
            >
              ADMIN PANEL
            </button>

            <button
              onClick={() => setCurrentPage('questions')}
              className="w-full text-white font-black py-6 px-8 border-4 border-black rounded-lg shadow-2xl transform hover:scale-105 transition-all text-2xl"
              style={{ backgroundColor: '#f35b04' }}
            >
              BROWSE QUESTIONS ({gameData.length})
            </button>
          </div>

          {/* Info Box */}
          <div className="border-4 border-black p-8 rounded-lg shadow-xl" style={{ backgroundColor: '#DB2777' }}>
            <h2 className="text-3xl font-black text-white mb-4 text-center">كيفية اللعب</h2>
            <div className="space-y-2 text-white font-bold text-lg" dir="rtl" style={{ direction: 'rtl', textAlign: 'right' }}>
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
    const currentTeam = isTeam1 ? gameState.team1 : gameState.team2;

    return (
      <div 
        className="min-h-screen p-6"
        style={{
          backgroundColor: '#CA6702',
          backgroundImage: randomDotsBg,
          backgroundSize: '200px 200px',
          backgroundRepeat: 'repeat'
        }}
      >
        <div className="max-w-6xl mx-auto">
          {/* Top Score Boxes */}
          <div className="flex justify-between items-center mb-8">
            <div className="bg-teal-700 border-4 border-black px-6 py-3 rounded-lg">
              <p className="text-white text-3xl font-black">
                {gameState.team1.score}
              </p>
            </div>

            <div className="text-center">
              <h2 className="text-white text-2xl font-black drop-shadow-lg">
                Question {gameState.currentQuestion + 1}/{gameData.length}
              </h2>
              <p className={`text-xl font-black mt-2 ${isTeam1 ? 'text-yellow-300' : 'text-cyan-300'}`}>
                {isTeam1 ? '🔴 TEAM 1 TURN' : '🔵 TEAM 2 TURN'}
              </p>
            </div>

            <div className="bg-teal-700 border-4 border-black px-6 py-3 rounded-lg">
              <p className="text-white text-3xl font-black">
                {gameState.team2.score}
              </p>
            </div>
          </div>

          {/* Question Box */}
          <div className="mb-8">
            <div className="bg-pink-600 border-4 border-black p-8 rounded-lg shadow-xl">
              <p className="text-white text-center text-3xl font-black">
                {currentQ.question}
              </p>
              <p className="text-white text-center text-sm mt-2 font-semibold">
                {currentQ.questionEn}
              </p>
            </div>
          </div>

          {/* Answers List */}
          <div className="space-y-3 mb-8">
            {currentQ.answers.map((answer, idx) => (
              <div key={idx} className="flex gap-4 items-center">
                {/* Answer Button */}
                <button
                  onClick={() => selectAnswer(idx)}
                  disabled={gameState.revealedAnswers.includes(idx)}
                  className={`flex-1 p-4 border-4 border-black font-black text-lg transition-all transform hover:scale-105 ${
                    gameState.revealedAnswers.includes(idx)
                      ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
                      : 'bg-teal-500 hover:bg-teal-600 text-white shadow-lg'
                  }`}
                >
                  {!gameState.revealedAnswers.includes(idx) ? (
                    <span>Click to reveal</span>
                  ) : (
                    <span>{answer.text}</span>
                  )}
                </button>

                {/* Rank Number Box */}
                <div className="bg-pink-600 border-4 border-black px-4 py-4 rounded-lg min-w-fit">
                  <p className="text-white text-2xl font-black">{answer.rank}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Revealed Answers Info */}
          {gameState.revealedAnswers.length > 0 && (
            <div className="bg-white border-4 border-black p-4 rounded-lg mb-8 shadow-lg">
              <p className="font-black text-gray-800">
                Points earned this round: {currentQ.answers
                  .filter((_, idx) => gameState.revealedAnswers.includes(idx))
                  .reduce((sum, ans) => sum + ans.points, 0)}
              </p>
              <p className="font-bold text-gray-700 text-sm mt-2">
                Team {gameState.currentTeam} Strikes: {'⚠️'.repeat(currentTeam.strikes)}/3
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4 justify-center flex-wrap">
            <button
              onClick={giveStrike}
              className="bg-red-600 hover:bg-red-700 text-white font-black py-3 px-6 border-4 border-black rounded-lg shadow-lg transform hover:scale-105 transition-all"
            >
              ❌ STRIKE
            </button>

            <button
              onClick={switchTeam}
              className="bg-orange-600 hover:bg-orange-700 text-white font-black py-3 px-6 border-4 border-black rounded-lg shadow-lg transform hover:scale-105 transition-all"
            >
              ➡️ PASS TURN
            </button>

            {gameState.revealedAnswers.length > 0 && (
              <button
                onClick={nextQuestion}
                className="bg-blue-600 hover:bg-blue-700 text-white font-black py-3 px-6 border-4 border-black rounded-lg shadow-lg transform hover:scale-105 transition-all"
              >
                ⏭️ NEXT QUESTION
              </button>
            )}

            <button
              onClick={() => {
                setCurrentPage('home');
                setGameState({ ...gameState, gameActive: false });
              }}
              className="bg-gray-700 hover:bg-gray-800 text-white font-bold py-3 px-6 border-4 border-black rounded-lg"
            >
              🏠 MENU
            </button>
          </div>
        </div>
      </div>
    );
  }

  // GAME OVER PAGE
  if (currentPage === 'game' && !gameState.gameActive && gameState.gameActive === false) {
    const winner = gameState.team1.score > gameState.team2.score ? 'Team 1' : gameState.team2.score > gameState.team1.score ? 'Team 2' : 'Tie';

    return (
      <div 
        className="min-h-screen p-6 flex items-center justify-center"
        style={{
          backgroundColor: '#CA6702',
          backgroundImage: randomDotsBg,
          backgroundSize: '200px 200px',
          backgroundRepeat: 'repeat'
        }}
      >
        <div className="max-w-2xl w-full text-center">
          <div className="bg-pink-600 border-4 border-black p-12 rounded-lg shadow-2xl mb-8">
            <h1 className="text-6xl font-black text-white mb-8">GAME OVER!</h1>

            <h2 className="text-4xl font-black text-yellow-300 mb-8">FINAL SCORES</h2>

            <div className="grid grid-cols-2 gap-8 mb-8">
              <div className={`p-6 border-4 border-black rounded-lg ${gameState.team1.score > gameState.team2.score ? 'bg-yellow-300' : 'bg-gray-300'}`}>
                <p className="text-xl font-black text-gray-800 mb-2">🔴 TEAM 1</p>
                <p className="text-5xl font-black text-red-700">{gameState.team1.score}</p>
              </div>
              <div className={`p-6 border-4 border-black rounded-lg ${gameState.team2.score > gameState.team1.score ? 'bg-yellow-300' : 'bg-gray-300'}`}>
                <p className="text-xl font-black text-gray-800 mb-2">🔵 TEAM 2</p>
                <p className="text-5xl font-black text-blue-700">{gameState.team2.score}</p>
              </div>
            </div>

            <div className="mb-8 p-6 bg-yellow-300 border-4 border-black rounded-lg">
              <p className="text-3xl font-black text-gray-800">
                🏆 {winner} WINS! 🏆
              </p>
            </div>
          </div>

          <button
            onClick={() => setCurrentPage('home')}
            className="bg-green-600 hover:bg-green-700 text-white font-black py-4 px-8 border-4 border-black rounded-lg shadow-lg text-2xl transform hover:scale-105 transition-all"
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
      <div 
        className="min-h-screen p-6"
        style={{
          backgroundColor: '#CA6702',
          backgroundImage: randomDotsBg,
          backgroundSize: '200px 200px',
          backgroundRepeat: 'repeat'
        }}
      >
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="bg-blue-600 border-4 border-black px-8 py-4 rounded-lg">
              <h1 className="text-4xl font-black text-white">ADMIN PANEL</h1>
            </div>
            <button
              onClick={() => setCurrentPage('home')}
              className="bg-gray-700 hover:bg-gray-800 text-white font-black py-3 px-6 border-4 border-black rounded-lg"
            >
              🏠 BACK
            </button>
          </div>

          {/* Add Question Form */}
          <div className="bg-white border-4 border-black p-8 rounded-lg shadow-2xl mb-8">
            <h2 className="text-2xl font-black text-blue-600 mb-6">Add New Question</h2>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-black text-gray-800 mb-2">Question (Arabic)</label>
                <input
                  type="text"
                  value={adminForm.question}
                  onChange={(e) => setAdminForm({ ...adminForm, question: e.target.value })}
                  placeholder="أدخل السؤال بالعربية"
                  className="w-full px-4 py-3 border-3 border-gray-800 rounded-lg focus:outline-none focus:border-blue-600 font-bold"
                />
              </div>

              <div>
                <label className="block text-sm font-black text-gray-800 mb-2">Question (English)</label>
                <input
                  type="text"
                  value={adminForm.questionEn}
                  onChange={(e) => setAdminForm({ ...adminForm, questionEn: e.target.value })}
                  placeholder="Enter question in English"
                  className="w-full px-4 py-3 border-3 border-gray-800 rounded-lg focus:outline-none focus:border-blue-600 font-bold"
                />
              </div>
            </div>

            {/* Answers Grid */}
            <div className="mb-8">
              <h3 className="text-lg font-black text-gray-800 mb-4">Answers (ordered from most popular to least popular)</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {adminForm.answers.map((answer, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <span className="font-black text-lg text-white bg-pink-600 border-2 border-black px-3 py-2 rounded w-12 text-center">#{idx + 1}</span>
                    <input
                      type="text"
                      value={answer.text}
                      onChange={(e) => updateAnswerText(idx, e.target.value)}
                      placeholder={`Answer ${idx + 1} (${11 - (idx + 1)} points)`}
                      className="flex-1 px-3 py-2 border-3 border-gray-800 rounded-lg focus:outline-none focus:border-blue-600 font-bold"
                    />
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={addQuestion}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-black py-4 px-6 border-4 border-black rounded-lg shadow-lg text-lg"
            >
              ✅ ADD QUESTION
            </button>
          </div>

          {/* Questions List */}
          <div className="bg-white border-4 border-black p-8 rounded-lg shadow-2xl">
            <h2 className="text-2xl font-black text-blue-600 mb-6">Existing Questions ({gameData.length})</h2>

            <div className="space-y-6 max-h-96 overflow-y-auto">
              {gameData.map((question, qIdx) => (
                <div key={question.id} className="bg-gray-100 border-3 border-gray-800 p-4 rounded-lg">
                  <p className="font-black text-gray-800 mb-2">
                    Question {qIdx + 1}: {question.question}
                  </p>
                  <p className="text-sm font-semibold text-gray-600 mb-3">{question.questionEn}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {question.answers.map((ans, aIdx) => (
                      <div key={aIdx} className="text-xs bg-white p-2 rounded border-2 border-gray-400 font-bold">
                        <span className="text-pink-600">#{ans.rank}:</span> {ans.text} <span className="text-green-600">(+{ans.points})</span>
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
      <div 
        className="min-h-screen p-6"
        style={{
          backgroundColor: '#CA6702',
          backgroundImage: randomDotsBg,
          backgroundSize: '200px 200px',
          backgroundRepeat: 'repeat'
        }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="bg-purple-600 border-4 border-black px-8 py-4 rounded-lg">
              <h1 className="text-4xl font-black text-white">QUESTIONS LIBRARY</h1>
            </div>
            <button
              onClick={() => setCurrentPage('home')}
              className="bg-gray-700 hover:bg-gray-800 text-white font-black py-3 px-6 border-4 border-black rounded-lg"
            >
              🏠 BACK
            </button>
          </div>

          <div className="space-y-6">
            {gameData.map((question, qIdx) => (
              <div key={question.id} className="bg-white border-4 border-black p-8 rounded-lg shadow-2xl">
                <h2 className="text-2xl font-black text-purple-600 mb-2">
                  Question {qIdx + 1}
                </h2>
                <p className="text-xl font-black text-gray-800 mb-1">{question.question}</p>
                <p className="text-sm font-semibold text-gray-600 mb-6">{question.questionEn}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {question.answers.map((answer, aIdx) => (
                    <div
                      key={aIdx}
                      className="bg-teal-400 border-3 border-black p-4 rounded-lg"
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-2xl font-black text-white bg-pink-600 border-2 border-black px-3 py-1 rounded min-w-fit">#{answer.rank}</span>
                        <div>
                          <p className="font-black text-gray-800">{answer.text}</p>
                          <p className="text-sm font-black text-white">+{answer.points} pts</p>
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
