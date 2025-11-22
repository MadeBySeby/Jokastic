import { useState, useRef } from "react";
export default function StartingPage({ gameData, setGameData }) {
  const [localPlayers, setLocalPlayers] = useState(
    gameData.players || ["", "", "", ""]
  );
  const [localGameType, setLocalGameType] = useState(gameData.gameType || "");
  const [localXishti, setLocalXishti] = useState(gameData.xishti || 0);
  const [localSettings, setLocalSettings] = useState(
    gameData.settings || {
      wyvilebi: false,
      moshla: false,
      // premiazeGasvla: false,
      // premiazeGasvla1: false,
    }
  );
  const rame = () => {
    return localPlayers.every((player) => player !== "")
      ? new Set(localPlayers).size !== localPlayers.length
      : "";
  };
  const inputRef = useRef([]);
  const gameStartingSettings =
    localPlayers.every((player) => player !== "") &&
    !rame() &&
    localGameType !== "" &&
    localGameType !== "" &&
    localXishti !== 0;
  function StartTheGame(e) {
    if (!gameStartingSettings) {
      alert(
        rame()
          ? "მოთამაშეების სახელები არ უნდა იყოს ერთნაირი"
          : "შეავსეთ ყველა ველი"
      );
      return;
    }
    setGameData({
      startGame: true,
      players: localPlayers,
      gameType: localGameType,
      xishti: localXishti,
      settings: localSettings,
    });
  }
  const HandleChange = (index, value) => {
    setLocalPlayers((prev) => {
      const newPlayers = [...prev];
      newPlayers[index] = value;
      return newPlayers;
    });
  };
  const handleSettings = (e) => {
    console.log(e.target.name);
    if (e.target.checked) {
      setLocalSettings((prev) => {
        return {
          ...prev,
          [e.target.name]: e.target.checked,
        };
      });
    }
  };
  const handleKeyDown = (e, index) => {
    const nextInput = inputRef.current[index + 1];
    const otherInputs = inputRef.current[inputRef.current.length - 1];
    if (e.key === "Enter" && nextInput) {
      nextInput.focus();
    } else {
      if (e.key === "Enter" && !nextInput) {
        otherInputs.focus();
      }
    }
  };

  return (
    <>
      <nav>
        <h1>Jokastic</h1>
      </nav>
      <main>
        <section className="playerNames">
          {/* <h2>შეიყვანეთ მოთამაშეების სახელები</h2> */}
          <div className="playersInput">
            {localPlayers.map((player, index) => {
              return (
                <div key={index} className="player">
                  <label htmlFor={`player${index + 1}`}>
                    Player {index + 1}:
                  </label>
                  <input
                    id={`player${index + 1}`}
                    key={index}
                    type="text"
                    value={player}
                    onChange={(e) => {
                      HandleChange(index, e.target.value);
                    }}
                    ref={(el) => (inputRef.current[index] = el)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                  />
                </div>
              );
            })}
            {/* <label htmlFor="player1">Player 1:</label>
            <input
              onKeyDown={(e) => toggleAnotherInput(e, player2Ref)}
              type="text"
              id="player1"
              // ref={player1Ref}
            /> */}
          </div>
        </section>
        <section className="gameType">
          <h2>არჩიეთ თამაშის ტიპი</h2>
          <div className="choosingGameType">
            <button
              style={{ opacity: localGameType === "სტანდარტული" ? "0.5" : "" }}
              onClick={() => setLocalGameType("სტანდარტული")}>
              სტანდარტული
            </button>
            <button
              style={{ opacity: localGameType === "ცხრიანები" ? "0.5" : "" }}
              onClick={() => setLocalGameType("ცხრიანები")}>
              ცხრიანები
            </button>
          </div>
        </section>
        <section className="choosingXisti">
          <h3>არჩიეთ ხიშტი</h3>
          <div className="choosingXisti">
            <input
              ref={(el) => (inputRef.current[inputRef.current.length + 1] = el)}
              type="number"
              value={localXishti}
              onChange={(e) => {
                if (e.target.value > 1000) {
                  alert("ხიშტი არუნდა იყოს 1000-ზე მეტი");
                } else {
                  setLocalXishti(e.target.value);
                }
              }}
            />
          </div>
        </section>
        <section className="chooseSettings">
          <div className="settingsInputs">
            <label htmlFor="checkbox1">წყვილები</label>
            <input
              name="wyvilebi"
              onClick={handleSettings}
              type="checkbox"
              id="checkbox1"
              className="checkbox"
            />
          </div>
          {/* <div className="settingsInputs">
            <label htmlFor="checkbox2">მოშლა</label>
            <input
              name="moshla"
              onClick={handleSettings}
              type="checkbox"
              className="checkbox"
              id="checkbox2"
            />
          </div> */}
          {/* <div className="premiazeGasvla">
          <div className="gasvla">
            <label htmlFor="premiaze">პრემიაზე გასვლა</label>
            <input type="checkbox" id="premiaze" />
          </div>
          <div className="gasvla">
            <label htmlFor="premiaze1">პრემიაზე გასვლა</label>
            <input type="checkbox" id="premiaze1" />
          </div>
        </div> */}
          <button onClick={() => StartTheGame()} className="gameStartingBtn">
            თამაშის დაწყება
          </button>
        </section>
      </main>
    </>
  );
}
