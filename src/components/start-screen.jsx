import React, { useState } from "react";
import { useGameContext } from "../contexts/game-context";
import GameScene from "./game-scene";

export default function StartScreen() {
  const { playerName, setPlayerName, currentScene, handleResetGame, story } =
    useGameContext();
  const [start, setStart] = useState(false);

  const handleStartGame = () => {
    setStart(true);
  };

  const hasSave = currentScene && currentScene.text !== story.start.text;

  if (start) {
    return <GameScene />;
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-black text-red-200 relative overflow-hidden">
      <h1 className="text-5xl font-extrabold text-red-600 drop-shadow-lg mb-6 animate-pulse z-10">
        👁 Welcome to San Gubat 👁
      </h1>

      {!hasSave ? (
        <>
          <h2 className="text-lg text-red-400 mb-4 italic z-10">
            Enter your name if you dare
          </h2>

          <input
            type="text"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            className="px-4 py-2 rounded-lg bg-red-900/70 text-white placeholder-red-400 focus:outline-none focus:ring-2 focus:ring-red-600 mb-6 z-10"
            placeholder="Your name..."
          />

          <button
            onClick={handleStartGame}
            className="px-8 py-3 bg-red-800 hover:bg-red-700 text-white text-lg font-bold rounded-xl shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-red-500/50 z-10"
          >
            Spill Blood to Begin
          </button>
        </>
      ) : (
        <>
          <p className="text-lg text-red-400 mb-2 italic z-10">
            {playerName ? `Welcome back, ${playerName}!` : "Welcome back!"}
          </p>
          <p className="text-lg text-red-400 mb-6 italic z-10">
            You haven't finished the story... would you like to continue?
          </p>

          <div className="flex gap-6 z-10">
            <button
              onClick={handleStartGame}
              className="px-6 py-3 bg-red-700 hover:bg-red-600 text-white text-lg font-bold rounded-xl shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-green-500/50"
            >
              Continue
            </button>

            <button
              onClick={handleResetGame}
              className="px-6 py-3 bg-orange-700 hover:bg-orange-600 text-white text-lg font-bold rounded-xl shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-gray-500/50"
            >
              Reset
            </button>
          </div>
        </>
      )}

      {/* Creepy background overlay */}
      <div className="absolute inset-0 -z-10">
        <div className="w-full h-full bg-gradient-to-t from-black via-transparent to-black opacity-60"></div>
      </div>

      {/* Subtle flickering red glow */}
      <div className="absolute w-full h-full animate-pulse bg-red-900/10 -z-20"></div>
    </div>
  );
}
