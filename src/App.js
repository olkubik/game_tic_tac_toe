import { useState } from "react";
import "./App.css";

function Square({ value, onClick, highlight }) {
  return (
    <button
      onClick={onClick}
      className={`
        w-28 h-28 md:w-36 md:h-36
        flex items-center justify-center
        text-6xl font-bold
        border border-gray-600
        transition-all duration-200
        ${highlight ? "bg-yellow-300 scale-105" : "bg-gray-900"}
        ${value === "X" ? "text-red-500" : ""}
        ${value === "O" ? "text-green-500" : ""}
        hover:bg-gray-800
      `}
    >
      {value}
    </button>
  );
}

function Board({ squares, xIsNext, onPlay }) {
  const result = calculateWinner(squares);

  function handleClick(i) {
    if (squares[i] || result) return;
    const next = squares.slice();
    next[i] = xIsNext ? "X" : "O";
    onPlay(next);
  }

  return (
    <div className="grid grid-cols-3 gap-3">
      {squares.map((value, i) => (
        <Square
          key={i}
          value={value}
          onClick={() => handleClick(i)}
          highlight={result?.line.includes(i)}
        />
      ))}
    </div>
  );
}

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [step, setStep] = useState(0);

  const xIsNext = step % 2 === 0;
  const current = history[step];
  const result = calculateWinner(current);

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, step + 1), nextSquares];
    setHistory(nextHistory);
    setStep(nextHistory.length - 1);
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center p-8">

      {/* Название */}
      <h1 className="text-5xl font-extrabold mb-12 text-center tracking-wide">
        Крестики-нолики
      </h1>

      <div className="flex flex-col md:flex-row gap-16 w-full max-w-6xl">

        {/* Игровое поле — минимум половина ширины */}
        <div className="flex-1 flex justify-center">
          <Board
            squares={current}
            xIsNext={xIsNext}
            onPlay={handlePlay}
          />
        </div>

        {/* История ходов */}
        <div className="w-full md:w-72">
          <h2 className="text-2xl font-semibold mb-4">
            История
          </h2>

          <ol className="space-y-3 max-h-96 overflow-auto">
            {history.map((_, move) => (
              <li key={move}>
                <button
                  onClick={() => setStep(move)}
                  className="text-blue-400 hover:text-blue-300 hover:underline text-sm"
                >
                  {move === 0 ? "Начало игры" : `Ход #${move}`}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Красивая надпись победителя */}
      {result && (
        <div
          className={`
            mt-14 text-5xl font-extrabold animate-pulse
            ${result.winner === "X" ? "text-red-500" : "text-green-500"}
          `}
        >
          Победил {result.winner}!
        </div>
      )}
    </div>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6],
  ];

  for (let line of lines) {
    const [a,b,c] = line;
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line };
    }
  }
  return null;
}
