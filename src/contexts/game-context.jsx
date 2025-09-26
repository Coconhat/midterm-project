import { createContext, useContext, useState } from "react";
import story from "../../story.json";
import { useLocalStorage } from "../hooks/useLocalStorage";

export const GameContext = createContext();

// ✅ define emojis mapping outside the component
const emojis = {
  Bolo: "🗡️",
  Asin: "🧂",
  Agimat: "🧿",
  Bawang: "🧄",
};

export function GameProvider({ children }) {
  const [playerName, setPlayerName] = useLocalStorage("playerName", "");
  const [playerHp, setPlayerHp] = useLocalStorage("playerHp", 100);
  const [inventory, setInventory] = useLocalStorage("inventory", ["Bolo"]);
  const [currentScene, setCurrentScene] = useLocalStorage(
    "currentScene",
    story.start
  );
  const [congrats, setCongrats] = useLocalStorage("congrats", "");

  const startGame = (name) => {
    setPlayerName(name);
    setPlayerHp(100);
    setInventory(["Bolo"]);
    setCurrentScene(story.start);
  };

  // game actions
  const takeDamage = (amount) => {
    setPlayerHp((prev) => {
      const newHp = Math.max(prev - amount, 0);
      if (newHp <= 0) {
        setTimeout(() => setCurrentScene(story.gameOver_hp), 0);
      }
      return newHp;
    });
  };

  const addItem = (item) => {
    setInventory((prev) => {
      if (prev.includes(item)) return prev;
      return [...prev, item];
    });
  };

  const removeItem = (item) => {
    setInventory((prev) => prev.filter((invItem) => invItem !== item));
  };

  const goToScene = (sceneKey) => {
    const nextScene = story[sceneKey];

    if (nextScene.onArrive) {
      if (nextScene.onArrive.addItem) {
        addItem(nextScene.onArrive.addItem);
      }
      if (nextScene.onArrive.removeItem) {
        removeItem(nextScene.onArrive.removeItem);
      }
      if (nextScene.onArrive.takeDamage) {
        takeDamage(nextScene.onArrive.takeDamage);
      }
      if (nextScene.onArrive.badEnding_noSalt) {
        setPlayerHp(0);
        setCurrentScene(story.gameOver_noSalt);
      }
      if (nextScene.onArrive.goodEnding) {
        setCurrentScene(story.goodEnding);
        setCongrats(nextScene.congrats);
      }
    }

    setCurrentScene(nextScene);

    // Check for game over due to HP
    if (playerHp <= 0) {
      setCurrentScene(story.gameOver_hp);
    }
  };

  const getChoices = (scene) => {
    if (!scene?.choices) return [];
    return scene.choices.filter((choice) => {
      if (choice.requires && !inventory.includes(choice.requires)) return false;
      if (choice.hideIf && inventory.includes(choice.hideIf)) return false;
      return true;
    });
  };

  const resetLocalStorage = () => {
    localStorage.removeItem("playerName");
    localStorage.removeItem("playerHp");
    localStorage.removeItem("inventory");
    localStorage.removeItem("currentScene");
    localStorage.removeItem("congrats");
  };

  const handleResetGame = () => {
    resetLocalStorage();
    window.location.reload();
  };

  return (
    <GameContext.Provider
      value={{
        playerName,
        playerHp,
        setPlayerName,
        inventory,
        currentScene,
        story,
        startGame,
        setCurrentScene,
        takeDamage,
        addItem,
        goToScene,
        getChoices,
        emojis,
        congrats,
        handleResetGame,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export const useGameContext = () => {
  return useContext(GameContext);
};
