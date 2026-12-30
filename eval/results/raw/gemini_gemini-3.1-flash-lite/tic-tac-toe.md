tsx{path=src/App.tsx}
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RefreshCw, Trophy, User, Users } from "lucide-react";

type Player = 'X' | 'O';
type CellValue = Player | null;

export default function App() {
  const [board, setBoard] = useState<CellValue[]>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<Player>('X');
  const [winner, setWinner] = useState<Player | 'Draw' | null>(null);

  const checkWinner = (squares: CellValue[]): Player | 'Draw' | null => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
      [0, 4, 8], [2, 4, 6]             // diagonals
    ];

    for (const [a, b, c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }

    if (squares.every((cell) => cell !== null)) return 'Draw';
    return null;
  };

  const handleCellClick = (index: number) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const result = checkWinner(newBoard);
    if (result) {
      setWinner(result);
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 flex flex-col items-center justify-center font-sans">
      <Card className="w-full max-w-md shadow-xl border-slate-200 rounded-3xl overflow-hidden">
        <CardHeader className="bg-emerald-600 text-white p-8">
          <CardTitle className="text-3xl font-bold flex items-center gap-3">
            <Trophy className="w-8 h-8" />
            Tic-Tac-Toe
          </CardTitle>
          <p className="text-emerald-100 mt-2">Classic strategy, modern design.</p>
        </CardHeader>
        
        <CardContent className="p-8">
          <div className="flex justify-between items-center mb-8 bg-slate-100 p-4 rounded-2xl">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${currentPlayer === 'X' && !winner ? 'bg-white shadow-sm ring-2 ring-emerald-500' : 'opacity-50'}`}>
              <User className="w-5 h-5 text-emerald-600" />
              <span className="font-semibold">Player X</span>
            </div>
            <div className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${currentPlayer === 'O' && !winner ? 'bg-white shadow-sm ring-2 ring-emerald-500' : 'opacity-50'}`}>
              <Users className="w-5 h-5 text-emerald-600" />
              <span className="font-semibold">Player O</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 aspect-square mb-8">
            {board.map((cell, index) => (
              <button
                key={index}
                onClick={() => handleCellClick(index)}
                disabled={!!cell || !!winner}
                className={`
                  h-full w-full rounded-2xl text-4xl font-black transition-all duration-200
                  ${cell === null ? 'bg-white hover:bg-slate-100 border-2 border-slate-200' : 'bg-slate-800 text-white border-none'}
                  ${winner ? 'cursor-default' : 'cursor-pointer'}
                `}
              >
                {cell}
              </button>
            ))}
          </div>

          {winner && (
            <div className="text-center mb-6 animate-in fade-in zoom-in duration-300">
              <p className="text-2xl font-bold text-slate-800 mb-4">
                {winner === 'Draw' ? "It's a Draw!" : `Player ${winner} Wins!`}
              </p>
              <Button 
                onClick={resetGame}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl py-6 text-lg"
              >
                <RefreshCw className="mr-2 w-5 h-5" />
                Play Again
              </Button>
            </div>
          )}

          {!winner && (
            <Button 
              onClick={resetGame}
              variant="outline"
              className="w-full rounded-xl py-6 text-slate-600 border-slate-200"
            >
              Reset Board
            </Button>
          )}
        </CardContent>
      </Card>
      
      <footer className="mt-8 text-slate-400 text-sm">
        Built with React & Tailwind
      </footer>
    </div>
  );
}
tsx{path=src/lib/utils.ts}
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
tsx{path=src/main.tsx}
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
tsx{path=src/index.css}
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-slate-50 text-slate-900 antialiased;
  }
}