```tsx{path=src/types.ts}
export type Player = 'X' | 'O';
export type BoardState = (Player | null)[];
export type GameMode = 'pvp' | 'ai';
export type Difficulty = 'easy' | 'hard';
export type GameStatus = 'playing' | 'won' | 'draw';

export interface ScoreBoard {
  X: number;
  O: number;
  draws: number;
}

export interface WinningLine {
  indices: number[];
  direction: 'horizontal' | 'vertical' | 'diagonal-main' | 'diagonal-anti';
}
```

```tsx{path=src/utils/gameLogic.ts}
import { BoardState, Player, WinningLine } from '../types';

export const WINNING_COMBOS: { indices: number[]; direction: WinningLine['direction'] }[] = [
  { indices: [0, 1, 2], direction: 'horizontal' },
  { indices: [3, 4, 5], direction: 'horizontal' },
  { indices: [6, 7, 8], direction: 'horizontal' },
  { indices: [0, 3, 6], direction: 'vertical' },
  { indices: [1, 4, 7], direction: 'vertical' },
  { indices: [2, 5, 8], direction: 'vertical' },
  { indices: [0, 4, 8], direction: 'diagonal-main' },
  { indices: [2, 4, 6], direction: 'diagonal-anti' },
];

export function checkWinner(board: BoardState): { winner: Player | null; line: WinningLine | null } {
  for (const combo of WINNING_COMBOS) {
    const [a, b, c] = combo.indices;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return {
        winner: board[a],
        line: { indices: combo.indices, direction: combo.direction },
      };
    }
  }
  return { winner: null, line: null };
}

export function isBoardFull(board: BoardState): boolean {
  return board.every((cell) => cell !== null);
}

// Minimax algorithm for unbeatable AI
export function getBestMove(board: BoardState, aiPlayer: Player): number {
  const humanPlayer: Player = aiPlayer === 'X' ? 'O' : 'X';

  function minimax(currentBoard: BoardState, depth: number, isMaximizing: boolean): number {
    const { winner } = checkWinner(currentBoard);
    if (winner === aiPlayer) return 10 - depth;
    if (winner === humanPlayer) return depth - 10;
    if (isBoardFull(currentBoard)) return 0;

    if (isMaximizing) {
      let maxEval = -Infinity;
      for (let i = 0; i < currentBoard.length; i++) {
        if (currentBoard[i] === null) {
          currentBoard[i] = aiPlayer;
          const evaluation = minimax(currentBoard, depth + 1, false);
          currentBoard[i] = null;
          maxEval = Math.max(maxEval, evaluation);
        }
      }
      return maxEval;
    } else {
      let minEval = Infinity;
      for (let i = 0; i < currentBoard.length; i++) {
        if (currentBoard[i] === null) {
          currentBoard[i] = humanPlayer;
          const evaluation = minimax(currentBoard, depth + 1, true);
          currentBoard[i] = null;
          minEval = Math.min(minEval, evaluation);
        }
      }
      return minEval;
    }
  }

  let bestVal = -Infinity;
  let bestMove = -1;

  for (let i = 0; i < board.length; i++) {
    if (board[i] === null) {
      board[i] = aiPlayer;
      const moveVal = minimax(board, 0, false);
      board[i] = null;
      if (moveVal > bestVal) {
        bestVal = moveVal;
        bestMove = i;
      }
    }
  }

  return bestMove;
}

export function getRandomMove(board: BoardState): number {
  const emptyIndices = board
    .map((val, idx) => (val === null ? idx : null))
    .filter((val): val is number => val !== null);
  
  if (emptyIndices.length === 0) return -1;
  const randomIndex = Math.floor(Math.random() * emptyIndices.length);
  return emptyIndices[randomIndex];
}
```

```tsx{path=src/components/Header.tsx}
import React from 'react';
import { GameMode, Difficulty, Player } from '../types';
import { Button } from '@/components/ui/button';
import { Users, Bot, RotateCcw } from 'lucide-react';

interface HeaderProps {
  gameMode: GameMode;
  setGameMode: (mode: GameMode) => void;
  difficulty: Difficulty;
  setDifficulty: (diff: Difficulty) => void;
  onResetScores: () => void;
  xName: string;
  oName: string;
}

export const Header: React.FC<HeaderProps> = ({
  gameMode,
  setGameMode,
  difficulty,
  setDifficulty,
  onResetScores,
  xName,
  oName,
}) => {
  return (
    <header className="w-full max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 p-4 mb-2 bg-emerald-950/40 backdrop-blur-md border border-emerald-800/30 rounded-2xl shadow-xl shadow-emerald-950/20">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-emerald-600/30">
          #
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-emerald-50 font-serif">Tic-Tac-Toe</h1>
          <p className="text-xs text-emerald-300/80">Classic duel, modern flair</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="bg-emerald-900/60 p-1 rounded-xl border border-emerald-700/40 flex items-center">
          <Button
            variant={gameMode === 'pvp' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setGameMode('pvp')}
            className={`h-8 text-xs gap-1.5 rounded-lg transition-all ${
              gameMode === 'pvp'
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md'
                : 'text-emerald-200 hover:text-white hover:bg-emerald-800/50'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            2 Players
          </Button>
          <Button
            variant={gameMode === 'ai' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setGameMode('ai')}
            className={`h-8 text-xs gap-1.5 rounded-lg transition-all ${
              gameMode === 'ai'
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md'
                : 'text-emerald-200 hover:text-white hover:bg-emerald-800/50'
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            vs AI
          </Button>
        </div>

        {gameMode === 'ai' && (
          <div className="bg-emerald-900/60 p-1 rounded-xl border border-emerald-700/40 flex items-center">
            <Button
              variant={difficulty === 'easy' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setDifficulty('easy')}
              className={`h-8 text-xs rounded-lg transition-all ${
                difficulty === 'easy'
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'text-emerald-300 hover:text-white hover:bg-emerald-800/50'
              }`}
            >
              Easy
            </Button>
            <Button
              variant={difficulty === 'hard' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setDifficulty('hard')}
              className={`h-8 text-xs rounded-lg transition-all ${
                difficulty === 'hard'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-emerald-300 hover:text-white hover:bg-emerald-800/50'
              }`}
            >
              Unbeatable
            </Button>
          </div>
        )}

        <Button
          variant="outline"
          size="sm"
          onClick={onResetScores}
          title="Reset Scoreboard"
          className="h-9 w-9 p-0 bg-emerald-900/30 border-emerald-700/40 text-emerald-200 hover:bg-emerald-800 hover:text-white rounded-xl"
        >
          <RotateCcw className="w-4 h-4" />
        </Button>
      </div>
    </header>
  );
};
```

```tsx{path=src/components/ScoreBoard.tsx}
import React from 'react';
import { ScoreBoard as ScoreType, Player, GameMode } from '../types';
import { X, Circle, Trophy } from 'lucide-react';

interface ScoreBoardProps {
  scores: ScoreType;
  turn: Player;
  gameStatus: string;
  gameMode: GameMode;
  xName: string;
  oName: string;
}

export const ScoreBoard: React.FC<ScoreBoardProps> = ({
  scores,
  turn,
  gameStatus,
  gameMode,
  xName,
  oName,
}) => {
  return (
    <div className="w-full max-w-2xl mx-auto grid grid-cols-3 gap-3 mb-6">
      {/* Player X */}
      <div
        className={`relative overflow-hidden p-4 rounded-2xl border transition-all duration-300 flex flex-col items-center justify-center ${
          turn === 'X' && gameStatus === 'playing'
            ? 'bg-emerald-900/70 border-emerald-500 shadow-lg shadow-emerald-950/40 ring-2 ring-emerald-500/50 scale-[1.02]'
            : 'bg-emerald-950/30 border-emerald-800/30 opacity-80'
        }`}
      >
        <div className="absolute top-2 left-3 flex items-center gap-1 text-xs font-medium text-emerald-300">
          <X className="w-3.5 h-3.5 text-emerald-400 stroke-[3]" />
          <span>{xName}</span>
        </div>
        <div className="mt-3 text-3xl font-black text-emerald-100 font-serif">
          {scores.X}
        </div>
        <div className="text-[10px] tracking-wider uppercase text-emerald-400/80 font-semibold mt-1">
          Wins
        </div>
        {turn === 'X' && gameStatus === 'playing' && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 animate-pulse" />
        )}
      </div>

      {/* Draws */}
      <div className="bg-emerald-950/30 border border-emerald-800/30 p-4 rounded-2xl flex flex-col items-center justify-center opacity-90">
        <div className="absolute top-2 text-xs font-medium text-emerald-400/80 flex items-center gap-1">
          <Trophy className="w-3 h-3 text-amber-400" />
          <span>Draws</span>
        </div>
        <div className="mt-3 text-3xl font-black text-emerald-200 font-serif">
          {scores.draws}
        </div>
        <div className="text-[10px] tracking-wider uppercase text-emerald-500 font-semibold mt-1">
          Stalemate
        </div>
      </div>

      {/* Player O / AI */}
      <div
        className={`relative overflow-hidden p-4 rounded-2xl border transition-all duration-300 flex flex-col items-center justify-center ${
          turn === 'O' && gameStatus === 'playing'
            ? 'bg-teal-950/70 border-teal-500 shadow-lg shadow-teal-950/40 ring-2 ring-teal-500/50 scale-[1.02]'
            : 'bg-emerald-950/30 border-emerald-800/30 opacity-80'
        }`}
      >
        <div className="absolute top-2 left-3 flex items-center gap-1 text-xs font-medium text-teal-300">
          <Circle className="w-3.5 h-3.5 text-teal-400 stroke-[3]" />
          <span>{gameMode === 'ai' ? 'AI Bot' : oName}</span>
        </div>
        <div className="mt-3 text-3xl font-black text-teal-100 font-serif">
          {scores.O}
        </div>
        <div className="text-[10px] tracking-wider uppercase text-teal-400/80 font-semibold mt-1">
          Wins
        </div>
        {turn === 'O' && gameStatus === 'playing' && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 to-emerald-400 animate-pulse" />
        )}
      </div>
    </div>
  );
};
```

```tsx{path=src/components/GameBoard.tsx}
import React from 'react';
import { BoardState, WinningLine } from '../types';
import { X, Circle } from 'lucide-react';

interface GameBoardProps {
  board: BoardState;
  onCellClick: (index: number) => void;
  winningLine: WinningLine | null;
  disabled: boolean;
}

export const GameBoard: React.FC<GameBoardProps> = ({
  board,
  onCellClick,
  winningLine,
  disabled,
}) => {
  const isWinningCell = (index: number) => {
    return winningLine?.indices.includes(index);
  };

  return (
    <div className="relative w-full max-w-md mx-auto aspect-square p-4 bg-emerald-950/50 backdrop-blur-xl border border-emerald-800/40 rounded-3xl shadow-2xl shadow-emerald-950/50">
      <div className="grid grid-cols-3 gap-3.5 h-full w-full">
        {board.map((cell, index) => {
          const winning = isWinningCell(index);
          return (
            <button
              key={index}
              disabled={disabled || cell !== null}
              onClick={() => onCellClick(index)}
              className={`relative rounded-2xl flex items-center justify-center transition-all duration-300 group overflow-hidden ${
                winning
                  ? 'bg-emerald-600/40 border-2 border-emerald-400 shadow-lg shadow-emerald-500/20 scale-[1.03]'
                  : cell === null && !disabled
                  ? 'bg-emerald-900/30 border border-emerald-700/30 hover:bg-emerald-800/40 hover:border-emerald-600/50 hover:scale-[1.02] shadow-sm cursor-pointer'
                  : 'bg-emerald-900/20 border border-emerald-800/20 cursor-default'
              }`}
            >
              {/* Subtle hover indicator if empty */}
              {cell === null && !disabled && (
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-25 transition-opacity">
                  <div className="w-4 h-4 rounded-full bg-emerald-400/40" />
                </div>
              )}

              {/* Cell Value Icon */}
              {cell === 'X' && (
                <div className="animate-in zoom-in-50 duration-200 flex items-center justify-center">
                  <X className="w-16 h-16 sm:w-20 sm:h-20 text-emerald-400 stroke-[3] filter drop-shadow-[0_0_10px_rgba(52,211,153,0.4)]" />
                </div>
              )}

              {cell === 'O' && (
                <div className="animate-in zoom-in-50 duration-200 flex items-center justify-center">
                  <Circle className="w-14 h-14 sm:w-18 sm:h-18 text-teal-400 stroke-[3] filter drop-shadow-[0_0_10px_rgba(45,212,191,0.4)]" />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
```

```tsx{path=src/components/GameOverModal.tsx}
import React from 'react';
import { Player, GameMode } from '../types';
import { Button } from '@/components/ui/button';
import { Trophy, RotateCcw, X, Circle, Sparkles } from 'lucide-react';

interface GameOverModalProps {
  isOpen: boolean;
  winner: Player | null;
  isDraw: boolean;
  onRestart: () => void;
  gameMode: GameMode;
  xName: string;
  oName: string;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({
  isOpen,
  winner,
  isDraw,
  onRestart,
  gameMode,
  xName,
  oName,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-950/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-emerald-900 border border-emerald-700/60 rounded-3xl p-6 sm:p-8 text-center shadow-2xl shadow-emerald-950 animate-in zoom-in-95 duration-300 relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-teal-500/20 rounded-full blur-3xl pointer-events-none" />

        {isDraw ? (
          <div className="relative">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-emerald-800/80 border border-emerald-600 flex items-center justify-center text-emerald-300 shadow-inner">
              <Sparkles className="w-8 h-8 text-amber-400" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-emerald-100 mb-2">
              Stalemate!
            </h2>
            <p className="text-emerald-300/80 text-sm mb-6">
              Great tactical match, but neither could secure the win.
            </p>
          </div>
        ) : (
          <div className="relative">
            <div
              className={`w-16 h-16 mx-auto mb-4 rounded-2xl border flex items-center justify-center shadow-lg ${
                winner === 'X'
                  ? 'bg-emerald-800/80 border-emerald-500 text-emerald-300'
                  : 'bg-teal-800/80 border-teal-500 text-teal-300'
              }`}
            >
              {winner === 'X' ? (
                <X className="w-9 h-9 text-emerald-400 stroke-[3]" />
              ) : (
                <Circle className="w-8 h-8 text-teal-400 stroke-[3]" />
              )}
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-800/60 border border-emerald-700 text-xs font-semibold text-emerald-300 mb-2">
              <Trophy className="w-3.5 h-3.5 text-amber-400" />
              Victory
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-emerald-100 mb-2">
              {winner === 'X'
                ? `${xName} Wins!`
                : gameMode === 'ai'
                ? 'AI Bot Wins!'
                : `${oName} Wins!`}
            </h2>
            <p className="text-emerald-300/80 text-sm mb-6">
              Brilliant execution of strategy on the grid.
            </p>
          </div>
        )}

        <Button
          onClick={onRestart}
          className="w-full h-12 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-semibold rounded-xl shadow-lg shadow-emerald-600/30 gap-2 text-base transition-all transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <RotateCcw className="w-4 h-4" />
          Play Again
        </Button>
      </div>
    </div>
  );
};
```

```tsx{path=src/App.tsx}
import React, { useState, useEffect, useCallback } from 'react';
import { BoardState, Player, GameMode, Difficulty, ScoreBoard as ScoreType, GameStatus, WinningLine } from './types';
import { checkWinner, isBoardFull, getBestMove, getRandomMove } from './utils/gameLogic';
import { Header } from './components/Header';
import { ScoreBoard } from './components/ScoreBoard';
import { GameBoard } from './components/GameBoard';
import { GameOverModal } from './components/GameOverModal';
import { Button } from '@/components/ui/button';
import { RotateCcw } from 'lucide-react';
import { Toaster, toast } from 'sonner';

export default function App() {
  const [board, setBoard] = useState<BoardState>(Array(9).fill(null));
  const [turn, setTurn] = useState<Player>('X');
  const [gameMode, setGameMode] = useState<GameMode>('pvp');
  const [difficulty, setDifficulty] = useState<Difficulty>('hard');
  const [scores, setScores] = useState<ScoreType>({ X: 0, O: 0, draws: 0 });
  const [gameStatus, setGameStatus] = useState<GameStatus>('playing');
  const [winner, setWinner] = useState<Player | null>(null);
  const [winningLine, setWinningLine] = useState<WinningLine | null>(null);
  const [isAiThinking, setIsAiThinking] = useState<boolean>(false);

  const xName = 'Player X';
  const oName = 'Player O';

  const resetGame = useCallback(() => {
    setBoard(Array(9).fill(null));
    setTurn('X');
    setGameStatus('playing');
    setWinner(null);
    setWinningLine(null);
    setIsAiThinking(false);
  }, []);

  const resetScores = () => {
    setScores({ X: 0, O: 0, draws: 0 });
    toast.success('Scoreboard has been reset');
  };

  const handleCellClick = useCallback(
    (index: number) => {
      if (board[index] !== null || gameStatus !== 'playing' || isAiThinking) return;

      const newBoard = [...board];
      newBoard[index] = turn;
      setBoard(newBoard);

      const result = checkWinner(newBoard);
      if (result.winner) {
        setWinner(result.winner);
        setWinningLine(result.line);
        setGameStatus('won');
        setScores((prev) => ({
          ...prev,
          [result.winner!]: prev[result.winner!] + 1,
        }));
        return;
      }

      if (isBoardFull(newBoard)) {
        setGameStatus('draw');
        setScores((prev) => ({ ...prev, draws: prev.draws + 1 }));
        return;
      }

      setTurn((prev) => (prev === 'X' ? 'O' : 'X'));
    },
    [board, gameStatus, isAiThinking, turn]
  );

  // AI turn effect
  useEffect(() => {
    if (gameMode === 'ai' && turn === 'O' && gameStatus === 'playing') {
      setIsAiThinking(true);
      const timer = setTimeout(() => {
        let moveIndex = -1;
        if (difficulty === 'easy') {
          // 50% random, 50% best move
          moveIndex = Math.random() < 0.5 ? getRandomMove(board) : getBestMove(board, 'O');
        } else {
          moveIndex = getBestMove(board, 'O');
        }

        if (moveIndex !== -1) {
          const newBoard = [...board];
          newBoard[moveIndex] = 'O';
          setBoard(newBoard);

          const result = checkWinner(newBoard);
          if (result.winner) {
            setWinner(result.winner);
            setWinningLine(result.line);
            setGameStatus('won');
            setScores((prev) => ({ ...prev, O: prev.O + 1 }));
          } else if (isBoardFull(newBoard)) {
            setGameStatus('draw');
            setScores((prev) => ({ ...prev, draws: prev.draws + 1 }));
          } else {
            setTurn('X');
          }
        }
        setIsAiThinking(false);
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [board, difficulty, gameMode, gameStatus, turn]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-slate-950 to-teal-950 text-emerald-50 flex flex-col justify-between p-4 sm:p-6 lg:p-8 font-sans selection:bg-emerald-500 selection:text-white">
      <Toaster position="top-center" richColors />

      <div className="w-full max-w-2xl mx-auto flex flex-col items-center">
        <Header
          gameMode={gameMode}
          setGameMode={(mode) => {
            setGameMode(mode);
            resetGame();
          }}
          difficulty={difficulty}
          setDifficulty={setDifficulty}
          onResetScores={resetScores}
          xName={xName}
          oName={oName}
        />

        <ScoreBoard
          scores={scores}
          turn={turn}
          gameStatus={gameStatus}
          gameMode={gameMode}
          xName={xName}
          oName={oName}
        />

        <div className="w-full relative">
          <GameBoard
            board={board}
            onCellClick={handleCellClick}
            winningLine={winningLine}
            disabled={gameStatus !== 'playing' || (gameMode === 'ai' && turn === 'O')}
          />

          {/* Turn status alert / indicator below board */}
          <div className="mt-6 flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <div
                className={`w-3 h-3 rounded-full ${
                  gameStatus === 'playing'
                    ? 'bg-emerald-400 animate-ping'
                    : 'bg-amber-400'
                }`}
              />
              <span className="text-sm font-medium text-emerald-200">
                {gameStatus === 'playing'
                  ? isAiThinking
                    ? 'AI Bot is thinking...'
                    : `Current Turn: ${turn === 'X' ? xName : gameMode === 'ai' ? 'AI Bot' : oName}`
                  : gameStatus === 'won'
                  ? `Winner declared!`
                  : 'Game ended in a draw.'}
              </span>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={resetGame}
              className="bg-emerald-900/40 border-emerald-700/50 hover:bg-emerald-800 text-emerald-200 hover:text-white gap-1.5 rounded-xl h-9"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restart Round
            </Button>
          </div>
        </div>
      </div>

      <footer className="w-full text-center py-4 text-xs text-emerald-500/60 mt-8">
        Tic-Tac-Toe • Crafted with React & Tailwind CSS
      </footer>

      <GameOverModal
        isOpen={gameStatus !== 'playing'}
        winner={winner}
        isDraw={gameStatus === 'draw'}
        onRestart={resetGame}
        gameMode={gameMode}
        xName={xName}
        oName={oName}
      />
    </div>
  );
}
```