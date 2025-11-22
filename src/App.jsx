import { useEffect, useRef, useState } from "react";
import "./App.css";
import StartingPage from "./components/StartingPage";
import GamePage from "./components/gamePage";
import ResultPage from "./components/resultPage";
function App() {
  const [gameData, setGameData] = useState(() => {
    const savedData = localStorage.getItem("jokerGameData");
    return savedData
      ? JSON.parse(savedData)
      : {
          totalPoints: {},
          cellData: [],
          startGame: false,
          players: ["", "", "", ""],
          gameType: "",
          xishti: 0,
          settings: {
            wyvilebi: false,
            moshla: false,
            // premiazeGasvla: false,
            // premiazeGasvla1: false,
          },
          showResultPage: false,
        };
  });

  useEffect(() => {
    localStorage.setItem("jokerGameData", JSON.stringify(gameData));
  }, [gameData]);

  return (
    <>
      {!gameData.startGame && (
        <StartingPage gameData={gameData} setGameData={setGameData} />
      )}
      {!gameData.showResultPage && gameData.startGame && (
        <GamePage gameData={gameData} setGameData={setGameData} />
      )}
      {gameData.showResultPage && (
        <ResultPage gameData={gameData} setGameData={setGameData} />
      )}
    </>
  );
}

export default App;
