import React from "react";
import { useGameContext } from "../contexts/game-context";

export default function GameScene() {
  const {
    playerHp,
    inventory,
    currentScene,
    goToScene,
    emojis,
    playerName,
    message,
    handleResetGame,
  } = useGameContext();

  const getChoices = () => {
    return (
      currentScene.choices?.filter((choice) => {
        if (choice.requires && !inventory.includes(choice.requires))
          return false;
        if (choice.hideIf && inventory.includes(choice.hideIf)) return false;
        return true;
      }) || []
    );
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-black via-red-950 to-black text-red-200 p-6 flex flex-col justify-center items-center">
      <div>
        {currentScene.isEnding && currentScene.message && (
          <p
            className="text-lg mt-4 font-bold mb-10"
            style={
              currentScene.message.includes("GAME OVER")
                ? { color: "red" }
                : { color: "lightgreen" }
            }
          >
            {currentScene.message}
          </p>
        )}
      </div>
      {/* Scene text */}
      <div className="max-w-2xl text-center bg-red-900/30 border border-red-700/50 p-6 rounded-2xl shadow-xl">
        <p className="text-xl leading-relaxed">{currentScene.text}</p>
      </div>

      {/* Choices */}
      <div className="mt-8 grid gap-4 w-full max-w-md">
        {getChoices(currentScene).map((choice, id) => (
          <button
            key={id}
            onClick={() => goToScene(choice.to)}
            className="w-full bg-red-800 hover:bg-red-700 text-red-100 py-3 px-4 rounded-xl border border-red-600 transition-all duration-200 shadow-lg hover:scale-105"
          >
            {choice.text}
          </button>
        ))}

        {currentScene.isEnding && (
          <button
            onClick={() => handleResetGame()}
            className="mt-6 w-full bg-red-900 hover:bg-red-700 text-white py-3 px-4 rounded-xl shadow-lg hover:scale-105"
          >
            Restart Game
          </button>
        )}
      </div>

      {/* HUD */}
      <div className="absolute bottom-4 left-4 flex items-center gap-4 bg-red-950/80 px-5 py-3 rounded-2xl shadow-lg border-2 border-red-700/70 backdrop-blur-sm">
        {/* Player avatar / icon */}
        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-red-800/70 border border-red-600 shadow-md text-2xl">
          🧙
        </div>

        {/* Stats */}
        <div className="flex flex-col">
          <p className="font-bold text-xl text-red-200 tracking-wide drop-shadow mb-3">
            {playerName || "??? 👤"}
          </p>

          {/* HP bar */}
          <div className="w-40 h-4 bg-red-900 rounded-full border border-red-700 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-red-600 to-red-400 transition-all duration-300"
              style={{ width: `${playerHp}%` }}
            ></div>
          </div>
          <p className="text-sm text-red-400 mt-1">❤️ {playerHp} HP</p>
        </div>
      </div>

      <div className="absolute bottom-4 right-4 bg-red-900/70 px-4 py-3 rounded-xl shadow-md border border-red-700/50 max-w-xs">
        <p className="font-bold text-lg mb-2">🎒 Inventory</p>
        {inventory.length > 0 ? (
          <div className="grid grid-cols-3 gap-4">
            {inventory.map((item, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <span className="text-3xl">{emojis[item] || "❓"}</span>
                <span className="text-xs mt-1">{item}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm">Empty</p>
        )}
      </div>
    </div>
  );
}
