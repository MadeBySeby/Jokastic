import { useState } from "react";

export default function ResultPage({ gameData, setGameData }) {
  //   const savedData = localStorage.getItem("jokerGameData");
  //   const parsedData = JSON.parse(savedData);

  const [isFocused, setFocused] = useState(false);
  function forFun() {
    setFocused((prev) => !prev);
  }
  if (isFocused) alert("You can customize the results page now! 😜");
  let teamPoints = null;
  if (gameData.settings.wyvilebi) {
    const players = Object.keys(gameData.totalPoints);
    if (players.length >= 4) {
      const team1Points =
        (gameData.totalPoints[players[0]] || 0) +
        (gameData.totalPoints[players[2]] || 0);
      const team2Points =
        (gameData.totalPoints[players[1]] || 0) +
        (gameData.totalPoints[players[3]] || 0);

      teamPoints = (
        <div
          className="teamPoints"
          ref={(div) => {
            if (isFocused && div) {
              div.focus();
            }
          }}
          contentEditable={isFocused}>
          <h2>Team Points</h2>
          <span
            ref={(div) => {
              if (isFocused && div) {
                div.focus();
              }
            }}>
            Team 1 ({gameData.players[0]} & {gameData.players[2]}):{" "}
            <span style={{ color: "red" }}>{team1Points}</span>
          </span>
          <span>
            Team 2 ({gameData.players[1]} & {gameData.players[3]}):{" "}
            <span style={{ color: "red" }}>{team2Points}</span>
          </span>
        </div>
      );
    }
  }
  console.log(teamPoints);
  const highestPlayerandPoints = Object.entries(gameData.totalPoints)
    .sort(([, pointsA], [, pointsB]) => pointsB - pointsA)
    .map(([player, points]) => (
      <span
        ref={(span) => {
          if (isFocused && span) {
            span.focus();
          }
        }}
        contentEditable={isFocused}
        className="sortingCards"
        key={player}
        style={{ color: "#9d4edd", display: "block" }}>
        {player}: {points}
      </span>
    ));
  //   const highestPlayerandPointsEl = highestPlayerandPoints.map((el, i) => {
  //     return (
  //       <span key={i} style={{ color: "black" }}>
  //         {el}
  //       </span>
  //     );
  //   });
  //   highestPlayerandPointsEl;

  return (
    <>
      <nav>
        <h1>Jokastic</h1>
      </nav>
      <div className="Result-page" tabIndex={-1}>
        <h1 style={{ color: "#9d4edd" }}>Results</h1>
        <div className="sortedplayers">
          {teamPoints == null && highestPlayerandPoints}
        </div>
        {teamPoints != null && teamPoints}
        <div className="resultBtns">
          <button
            className="resultRestartBtn"
            onClick={() => {
              const resetGameData = {
                totalPoints: {},
                cellData: {},
                startGame: false,
                players: ["", "", "", ""],
                gameType: "",
                xishti: 0,
                settings: {
                  wyvilebi: false,
                  moshla: false,
                },
              };
              setGameData(resetGameData);
              setCellData({});
              localStorage.setItem(
                "jokerGameData",
                JSON.stringify(resetGameData)
              );
            }}>
            Restart Game
          </button>
          <button onClick={() => forFun()} className="resultRestartBtn">
            Click for Fun
          </button>
        </div>
      </div>
    </>
  );
}
