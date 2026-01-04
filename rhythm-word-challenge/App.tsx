
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameStatus, GameSet } from './types';
import { GAME_SETS, WORD_TO_ICON, DEFAULT_ICON } from './constants';

const BPM = 112; // Adjusted for the specific music track
const BEATS_PER_STAGE = 8;
const MS_PER_BEAT = (60 / BPM) * 1000;
const STAGE_DURATION_MS = MS_PER_BEAT * BEATS_PER_STAGE * 1.1; // 10% slower

const AUDIO_URL = "https://cdn.jsdelivr.net/gh/1970jjh/yja-rhythm@main/rhythm.m4a";

const App: React.FC = () => {
  const [status, setStatus] = useState<GameStatus>(GameStatus.IDLE);
  const [selectedSet, setSelectedSet] = useState<GameSet>(GAME_SETS[0]);
  const [currentStageIdx, setCurrentStageIdx] = useState(0);
  const [currentBeatIdx, setCurrentBeatIdx] = useState(-1); // Current beat within stage (0-7)
  const [countdown, setCountdown] = useState(3);
  const audioRef = useRef<HTMLAudioElement>(null);
  // Fix: Use ReturnType<typeof setTimeout> instead of NodeJS.Timeout for browser compatibility
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startGame = () => {
    setStatus(GameStatus.COUNTDOWN);
    setCountdown(3);
  };

  const resetGame = () => {
    // Fix: Use clearTimeout instead of clearInterval since timerRef holds a timeout ID from updateStage
    if (timerRef.current) clearTimeout(timerRef.current);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setStatus(GameStatus.IDLE);
    setCurrentStageIdx(0);
    setCurrentBeatIdx(-1);
  };

  useEffect(() => {
    if (status === GameStatus.COUNTDOWN) {
      const id = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(id);
            setStatus(GameStatus.PLAYING);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(id);
    }
  }, [status]);

  useEffect(() => {
    if (status === GameStatus.PLAYING) {
      setCurrentStageIdx(0);
      setCurrentBeatIdx(-1);

      // Play background music
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(err => console.log("Audio play failed:", err));
      }

      // Wait 3 seconds after music starts, then begin the game
      const MUSIC_INTRO_DELAY = 3000;
      const BEAT_DURATION = STAGE_DURATION_MS / BEATS_PER_STAGE;

      const startGameAfterDelay = setTimeout(() => {
        const startTime = Date.now();

        const updateGame = () => {
          const elapsed = Date.now() - startTime;
          const stage = Math.floor(elapsed / STAGE_DURATION_MS);
          const beatInStage = Math.floor((elapsed % STAGE_DURATION_MS) / BEAT_DURATION);

          if (stage < selectedSet.stages.length) {
            setCurrentStageIdx(stage);
            setCurrentBeatIdx(beatInStage);
            timerRef.current = setTimeout(updateGame, 50); // More frequent updates for smooth beat tracking
          } else {
            setStatus(GameStatus.FINISHED);
            setCurrentBeatIdx(-1);
            if (audioRef.current) {
              audioRef.current.pause();
            }
          }
        };

        timerRef.current = setTimeout(updateGame, 0);
      }, MUSIC_INTRO_DELAY);

      return () => {
        clearTimeout(startGameAfterDelay);
        if (timerRef.current) clearTimeout(timerRef.current);
      };
    }
  }, [status, selectedSet]);

  const currentStage = selectedSet.stages[currentStageIdx];

  const renderIcon = (word: string) => {
    const icon = WORD_TO_ICON[word] || DEFAULT_ICON;
    if (icon.startsWith('http')) {
      return (
        <img 
          src={icon} 
          alt={word} 
          className="w-16 h-16 sm:w-24 sm:h-24 mb-2 object-contain"
        />
      );
    }
    return <span className="text-5xl sm:text-7xl mb-2">{icon}</span>;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[#fefefe] relative overflow-hidden">
      {/* Background Crumpled Paper Effect */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/crumpled-paper.png')` }}></div>

      {status === GameStatus.IDLE && (
        <div className="z-10 text-center flex flex-col items-center space-y-6 max-w-2xl w-full">
          <h1 className="text-6xl font-black text-pink-600 drop-shadow-lg mb-4">단어 리듬 챌린지!</h1>
          <p className="text-xl text-gray-700 bg-white/80 p-4 rounded-xl shadow-sm italic">
            "박자에 맞춰 단어를 크게 외쳐보세요!"
          </p>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-h-[50vh] overflow-y-auto p-4 bg-gray-50/50 rounded-2xl border-4 border-dashed border-gray-200">
            {GAME_SETS.map((set) => (
              <button
                key={set.id}
                onClick={() => setSelectedSet(set)}
                className={`p-3 rounded-xl transition-all font-bold text-sm ${selectedSet.id === set.id ? 'bg-pink-500 text-white scale-105 shadow-md' : 'bg-white text-gray-600 hover:bg-pink-50 border border-gray-200'}`}
              >
                {set.id}. {set.title}
              </button>
            ))}
          </div>

          <button
            onClick={startGame}
            className="group relative px-12 py-6 bg-pink-500 hover:bg-pink-600 text-white rounded-full text-4xl font-black transition-all transform hover:scale-110 active:scale-95 shadow-[0_10px_0_0_rgba(190,24,93,1)]"
          >
            시작하기 (START)
          </button>
        </div>
      )}

      {status === GameStatus.COUNTDOWN && (
        <div className="z-10 flex flex-col items-center animate-pulse">
          <div className="text-[12rem] font-black text-pink-500 drop-shadow-2xl">{countdown}</div>
          <div className="text-3xl text-gray-500 font-bold uppercase tracking-widest">Get Ready...</div>
        </div>
      )}

      {status === GameStatus.PLAYING && (
        <div className="z-10 w-full max-w-4xl h-full flex flex-col items-center justify-between py-10">
          <div className="flex items-center space-y-2 flex-col">
            <span className="text-2xl font-black text-gray-400 uppercase tracking-widest">{selectedSet.title}</span>
            <span className="text-5xl font-black text-pink-600">{currentStageIdx + 1} / 6</span>
          </div>

          <div className="grid grid-cols-4 gap-4 w-full p-4">
            {currentStage.words.map((word, idx) => {
              const isActive = idx === currentBeatIdx;
              const isPast = idx < currentBeatIdx;
              return (
                <div
                  key={`${currentStageIdx}-${idx}`}
                  className={`aspect-square border-4 rounded-sm flex flex-col items-center justify-center p-2 transition-all duration-100
                    ${isActive
                      ? 'bg-yellow-300 border-pink-500 scale-110 shadow-[0_0_30px_10px_rgba(236,72,153,0.5)] z-10'
                      : isPast
                        ? 'bg-gray-100 border-gray-300 opacity-50 scale-95'
                        : 'bg-white border-gray-900 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]'
                    }`}
                >
                  {renderIcon(word)}
                  <span className={`text-lg sm:text-2xl font-black truncate w-full text-center
                    ${isActive ? 'text-pink-600' : isPast ? 'text-gray-400' : 'text-gray-800'}`}>
                    {word}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-3 w-full px-10 items-center">
             <div className="flex justify-start">
               <img src="https://api.iconify.design/noto:megaphone.svg" className="w-16 h-16 transform -rotate-12" alt="megaphone" />
             </div>
             <div className="flex justify-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-pink-500 animate-ping"></div>
                <div className="w-12 h-12 rounded-full bg-blue-500 animate-ping [animation-delay:200ms]"></div>
             </div>
             <div className="w-16 h-16" /> {/* Spacer to keep pings centered */}
          </div>
        </div>
      )}

      {status === GameStatus.FINISHED && (
        <div className="z-10 text-center flex flex-col items-center space-y-8">
          <div className="text-7xl font-black text-pink-600 mb-4 animate-bounce">수고하셨습니다! 🎉</div>
          <p className="text-2xl text-gray-700">챌린지 완료!</p>
          <button
            onClick={resetGame}
            className="px-10 py-5 bg-blue-500 hover:bg-blue-600 text-white rounded-full text-3xl font-black transition-all shadow-[0_8px_0_0_rgba(29,78,216,1)] hover:translate-y-1 active:translate-y-2"
          >
            메뉴로 돌아가기
          </button>
        </div>
      )}

      {/* Decorative Floating Elements (visible during play) */}
      {status === GameStatus.PLAYING && (
        <>
          <div className="absolute top-10 left-10 opacity-20 transform -rotate-12">
            <img src="https://api.iconify.design/noto:alarm-clock.svg" className="w-32 h-32" alt="clock" />
          </div>
          <div className="absolute bottom-10 right-10 opacity-20 transform rotate-12">
            <img src="https://api.iconify.design/noto:flashlight.svg" className="w-32 h-32" alt="light" />
          </div>
        </>
      )}

      {/* Audio Player (Hidden - always rendered for ref access) */}
      <audio ref={audioRef} src={AUDIO_URL} preload="auto" className="hidden" />
    </div>
  );
};

export default App;
