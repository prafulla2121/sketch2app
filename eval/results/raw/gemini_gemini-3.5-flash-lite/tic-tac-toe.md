```tsx{path=src/types.ts}
export type Player = 'X' | 'O';
export type BoardState = (Player | null)[];
export type GameMode = 'pvp' | 'ai';
export type AIDifficulty = 'easy' | 'hard';

export interface Score {
  X: number;
  O: number;
  draws: number;
}

export interface HistoryItem {
  board: BoardState;
  player: Player | null;
  moveIndex: number;
}
```

```tsx{path=src/utils/gameLogic.ts}
import { Player, BoardState } from '../types';

export const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function checkWinner(board: BoardState): { winner: Player | null; line: number[] | null } {
  for (const combo of WINNING_COMBINATIONS) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: combo };
    }
  }
  return { winner: null, line: null };
}

export function isBoardFull(board: BoardState): boolean {
  return board.every((cell) => cell !== null);
}

// Minimax algorithm for unbeatable AI
function minimax(board: BoardState, depth: number, isMaximizing: boolean): number {
  const { winner } = checkWinner(board);
  if (winner === 'O') return 10 - depth;
  if (winner === 'X') return depth - 10;
  if (isBoardFull(board)) return 0;

  if (isMaximizing) {
    let maxEval = -Infinity;
    for (let i = 0; i < board.length; i++) {
      if (board[i] === null) {
        board[i] = 'O';
        const evaluation = minimax(board, depth + 1, false);
        board[i] = null;
        maxEval = Math.max(maxEval, evaluation);
      }
    }
    return maxEval;
  } else {
    let minEval = Infinity;
    for (let i = 0; i < board.length; i++) {
      if (board[i] === null) {
        board[i] = 'X';
        const evaluation = minimax(board, depth + 1, true);
        board[i] = null;
        minEval = Math.min(minEval, evaluation);
      }
    }
    return minEval;
  }
}

export function getBestMove(board: BoardState, difficulty: 'easy' | 'hard'): number {
  const emptyIndices = board
    .map((val, idx) => (val === null ? idx : null))
    .filter((val): val is number => val !== null);

  if (emptyIndices.length === 0) return -1;

  if (difficulty === 'easy') {
    // 50% random, 50% smart
    if (Math.random() < 0.4) {
      return emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
    }
  }

  // Hard or random fallback
  let bestEval = -Infinity;
  let bestMove = emptyIndices[0];

  for (const i of emptyIndices) {
    board[i] = 'O';
    const evalScore = minimax(board, 0, false);
    board[i] = null;
    if (evalScore > bestEval) {
      bestEval = evalScore;
      bestMove = i;
    }
  }

  return bestMove;
}
```

```tsx{path=src/components/ScoreBoard.tsx}
import React from 'react';
import { Score, GameMode } from '../types';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Bot, Trophy } from 'lucide-react';

interface ScoreBoardProps {
  score: Score;
  gameMode: GameMode;
  currentTurn: 'X' | 'O';
}

export const ScoreBoard: React.FC<ScoreBoardProps> = ({ score, gameMode, currentTurn }) => {
  return (
    <div className="grid grid-cols-3 gap-3 w-full max-w-md mb-6">
      <Card className={`border transition-all ${currentTurn === 'X' ? 'ring-2 ring-emerald-500 bg-emerald-50/50 shadow-md' : 'bg-white/80'}`}>
        <CardContent className="p-3 text-center flex flex-col items-center">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 mb-1 uppercase tracking-wider">
            <Users className="w-3.5 h-3.5" /> Player X
          </div>
          <span className="text-2xl font-black text-emerald-900">{score.X}</span>
        </CardContent>
      </Card>

      <Card className="border bg-white/60 shadow-sm">
        <CardContent className="p-3 text-center flex flex-col items-center">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-700 mb-1 uppercase tracking-wider">
            <Trophy className="w-3.5 h-3.5" /> Draws
          </div>
          <span className="text-2xl font-black text-amber-900">{score.draws}</span>
        </CardContent>
      </Card>

      <Card className={`border transition-all ${currentTurn === 'O' ? 'ring-2 ring-indigo-500 bg-indigo-50/50 shadow-md' : 'bg-white/80'}`}>
        <CardContent className="p-3 text-center flex flex-col items-center">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-700 mb-1 uppercase tracking-wider">
            {gameMode === 'ai' ? <Bot className="w-3.5 h-3.5" /> : <Users className="w-3.5 h-3.5" />}
            {gameMode === 'ai' ? 'AI (O)' : 'Player O'}
          </div>
          <span className="text-2xl font-black text-indigo-900">{score.O}</span>
        </CardContent>
      </Card>
    </div>
  );
};
```

```tsx{path=src/components/GameControls.tsx}
import React from 'react';
import { GameMode, AIDifficulty } from '../types';
import { Button } from '@/components/ui/button';
import { RotateCcw, Users, Bot, Zap } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface GameControlsProps {
  gameMode: GameMode;
  setGameMode: (mode: GameMode) => void;
  difficulty: AIDifficulty;
  setDifficulty: (diff: AIDifficulty) => void;
  onRestart: () => void;
  onResetScore: () => void;
  isAiThinking: boolean;
}

export const GameControls: React.FC<GameControlsProps> = ({
  gameMode,
  setGameMode,
  difficulty,
  setDifficulty,
  onRestart,
  onResetScore,
  isAiThinking,
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 w-full max-w-md bg-white/80 backdrop-blur-sm p-4 rounded-2xl shadow-sm border border-emerald-100 mb-6">
      <div className="flex items-center gap-2 w-full sm:w-auto">
        <div className="bg-emerald-100 p-1 rounded-lg flex">
          <Button
            variant={gameMode === 'pvp' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setGameMode('pvp')}
            className={`text-xs gap-1.5 ${gameMode === 'pvp' ? 'bg-emerald-700 text-white hover:bg-emerald-800' : 'text-emerald-800 hover:bg-emerald-200/50'}`}
          >
            <Users className="w-3.5 h-3.5" /> 2P
          </Button>
          <Button
            variant={gameMode === 'ai' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setGameMode('ai')}
            className={`text-xs gap-1.5 ${gameMode === 'ai' ? 'bg-emerald-700 text-white hover:bg-emerald-800' : 'text-emerald-800 hover:bg-emerald-200/50'}`}
          >
            <Bot className="w-3.5 h-3.5" /> vs AI
          </Button>
        </div>

        {gameMode === 'ai' && (
          <Select value={difficulty} onValueChange={(val) => setDifficulty(val as AIDifficulty)}>
            <SelectTrigger className="h-8 w-[100px] text-xs border-emerald-200 bg-emerald-50/50 text-emerald-900">
              <Zap className="w-3 h-3 mr-1 text-emerald-600" />
              <SelectValue placeholder="Difficulty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="easy">Casual</SelectItem>
              <SelectItem value="hard">Unbeatable</SelectItem>
            </SelectContent>
          </Select>
        )}
      </div>

      <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
        <Button
          variant="outline"
          size="sm"
          onClick={onResetScore}
          className="text-xs text-slate-600 border-slate-200 hover:bg-slate-50"
        >
          Reset Stats
        </Button>
        <Button
          size="sm"
          onClick={onRestart}
          disabled={isAiThinking}
          className="text-xs bg-emerald-700 hover:bg-emerald-800 text-white gap-1.5 shadow-sm"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Restart
        </Button>
      </div>
    </div>
  );
};
```

```tsx{path=src/components/GameBoard.tsx}
import React from 'react';
import { BoardState, Player } from '../types';
import { X, Circle } from 'lucide-react';

interface GameBoardProps {
  board: BoardState;
  winningLine: number[] | null;
  onCellClick: (index: number) => void;
  disabled: boolean;
}

export const GameBoard: React.FC<GameBoardProps> = ({
  board,
  winningLine,
  onCellClick,
  disabled,
}) => {
  return (
    <div className="grid grid-cols-3 gap-3 w-full max-w-md aspect-square bg-white/90 backdrop-blur-md p-5 rounded-3xl shadow-xl border border-emerald-100/80 relative">
      {board.map((cell, index) => {
        const isWinningCell = winningLine?.includes(index);
        return (
          <button
            key={index}
            onClick={() => onCellClick(index)}
            disabled={disabled || cell !== null}
            className={`
              relative rounded-2xl flex items-center justify-center transition-all duration-300
              shadow-sm border
              ${
                cell === null && !disabled
                  ? 'bg-slate-50/80 hover:bg-emerald-50/50 hover:border-emerald-300 border-slate-200/80 cursor-pointer active:scale-95'
                  : 'bg-slate-50/40 border-slate-200/50 cursor-default'
              }
              ${
                isWinningCell
                  ? 'bg-emerald-100 border-emerald-400 ring-4 ring-emerald-400/20 scale-105 z-10 shadow-lg animate-pulse'
                  : ''
              }
            `}
          >
            {cell === 'X' && (
              <div className="animate-in zoom-in-50 duration-200 flex items-center justify-center">
                <X className="w-16 h-16 text-emerald-600 stroke-[2.5]" />
              </div>
            )}
            {cell === 'O' && (
              <div className="animate-in zoom-in-50 duration-200 flex items-center justify-center">
                <Circle className="w-14 h-14 text-indigo-600 stroke-[2.5]" />
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
};
```

```tsx{path=src/App.tsx}
import React, { useState, useEffect, useCallback } from 'react';
import { BoardState, Player, GameMode, AIDifficulty, Score } from './types';
import { checkWinner, isBoardFull, getBestMove } from './utils/gameLogic';
import { ScoreBoard } from './components/ScoreBoard';
import { GameControls } from './components/GameControls';
import { GameBoard } from './components/GameBoard';
import { Sparkles, Trophy, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function App() {
  const [board, setBoard] = useState<BoardState>(Array(9).fill(null));
  const [turn, setTurn] = useState<Player>('X');
  const [gameMode, setGameMode] = useState<GameMode>('pvp');
  const [difficulty, setDifficulty] = useState<AIDifficulty>('hard');
  const [score, setScore] = useState<Score>({ X: 0, O: 0, draws: 0 });
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [winningResult, setWinningResult] = useState<{ winner: Player | null; line: number[] | null }>({
    winner: null,
    line: null,
  });
  const [isDraw, setIsDraw] = useState(false);

  const handleRestart = useCallback(() => {
    setBoard(Array(9).fill(null));
    setTurn('X');
    setWinningResult({ winner: null, line: null });
    setIsDraw(false);
    setIsAiThinking(false);
  }, []);

  const handleResetScore = () => {
    setScore({ X: 0, O: 0, draws: 0 });
    handleRestart();
  };

  const makeMove = useCallback((index: number, player: Player) => {
    setBoard((prev) => {
      const newBoard = [...prev];
      newBoard[index] = player;
      return newBoard;
    });
  }, []);

  // Check game state after board updates
  useEffect(() => {
    const { winner, line } = checkWinner(board);
    if (winner) {
      setWinningResult({ winner, line });
      setScore((prev) => ({ ...prev, [winner]: prev[winner] + 1 }));
    } else if (isBoardFull(board)) {
      setIsDraw(true);
      setScore((prev) => ({ ...prev, draws: prev.draws + 1 }));
    } else {
      setTurn((prev) => (prev === 'X' ? 'O' : 'X'));
    }
  }, [board]);

  // AI turn handling
  useEffect(() => {
    const { winner } = winningResult;
    if (gameMode === 'ai' && turn === 'O' && !winner && !isDraw) {
      setIsAiThinking(true);
      const timer = setTimeout(() => {
        const bestMoveIndex = getBestMove(board, difficulty);
        if (bestMoveIndex !== -1 && board[bestMoveIndex] === null) {
          makeMove(bestMoveIndex, 'O');
        }
        setIsAiThinking(false);
      }, 400);

      return () => clearTimeout(timer);
    }
  }, [turn, gameMode, board, winningResult, isDraw, difficulty, makeMove]);

  const handleCellClick = (index: number) => {
    if (board[index] !== null || winningResult.winner || isDraw || isAiThinking) return;
    if (gameMode === 'ai' && turn === 'O') return;

    makeMove(index, turn);
  };

  const isGameOver = winningResult.winner !== null || isDraw;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex flex-col items-center justify-center p-4 selection:bg-emerald-500 selection:text-white">
      {/* Header Banner */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 bg-emerald-100/80 text-emerald-800 px-3 py-1 rounded-full text-xs font-semibold mb-3 tracking-wide shadow-sm border border-emerald-200/50">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" /> Classic Tic-Tac-Toe
        </div>
        <h1 className="text-4xl font-black font-serif text-slate-900 tracking-tight mb-1">
          XO Arena
        </h1>
        <p className="text-slate-600 text-sm max-w-xs mx-auto">
          Outsmart your opponent in this timeless duel of strategy.
        </p>
      </div>

      {/* Score Dashboard */}
      <ScoreBoard score={score} gameMode={gameMode} currentTurn={turn} />

      {/* Controls & Mode selection */}
      <GameControls
        gameMode={gameMode}
        setGameMode={(mode) => {
          setGameMode(mode);
          handleRestart();
        }}
        difficulty={difficulty}
        setDifficulty={setDifficulty}
        onRestart={handleRestart}
        onResetScore={handleResetScore}
        isAiThinking={isAiThinking}
      />

      {/* Main Board Grid */}
      <div className="relative">
        <GameBoard
          board={board}
          winningLine={winningResult.line}
          onCellClick={handleCellClick}
          disabled={isGameOver || (gameMode === 'ai' && turn === 'O')}
        />

        {/* AI Thinking Overlay Badge */}
        {isAiThinking && (
          <div className="absolute inset-0 bg-white/20 backdrop-blur-[2px] rounded-3xl flex items-center justify-center z-20 animate-in fade-in duration-200">
            <div className="bg-indigo-900 text-white px-4 py-2 rounded-xl text-xs font-medium shadow-xl flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
              AI is thinking...
            </div>
          </div>
        )}
      </div>

      {/* Game Over Banner */}
      {isGameOver && (
        <div className="mt-6 flex flex-col items-center animate-in slide-in-from-bottom-4 duration-300">
          <div className="bg-white/90 backdrop-blur-md px-6 py-4 rounded-2xl shadow-xl border border-emerald-100 flex flex-col items-center gap-3">
            <div className="flex items-center gap-2">
              {winningResult.winner ? (
                <>
                  <Trophy className="w-5 h-5 text-amber-500 animate-bounce" />
                  <span className="font-bold text-slate-900 text-base">
                    {winningResult.winner === 'X'
                      ? 'Player X Wins!'
                      : gameMode === 'ai'
                      ? 'AI Wins!'
                      : 'Player O Wins!'}
                  </span>
                </>
              ) : (
                <>
                  <span className="w-3 h-3 rounded-full bg-amber-400" />
                  <span className="font-bold text-slate-900 text-base">It's a Draw!</span>
                </>
              )}
            </div>

            <Button
              onClick={handleRestart}
              className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs gap-1.5 px-6 shadow-md"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Play Again
            </Button>
          </div>
        </div>
      )}

      {/* Footer hint */}
      <div className="mt-8 text-xs text-slate-500 font-medium">
        {!isGameOver && (
          <span>
            {gameMode === 'ai' && turn === 'O'
              ? "AI's turn..."
              : `Current turn: Player ${turn}`}
          </span>
        )}
      </div>
    </div>
  );
}
```