import { useEffect, useState, useCallback } from "react";
import { DataGrid, useGridApiRef } from "@mui/x-data-grid";
import Keyboard from "../components/Keyboard";
// import ResultPage from "./resultPage";
export default function GamePage({ gameData, setGameData }) {
  const [keyboardNumber, setKeyboardNumber] = useState(0);
  const [selectedCell, setSelectedCell] = useState(null);
  const [selectedRows, setSelectedRows] = useState([]);
  const [localPoints, setLocalPoints] = useState(0);
  const apiRef = useGridApiRef();

  const loadSavedCellData = () => {
    const savedData = JSON.parse(localStorage.getItem("jokerGameData") || "{}");
    return savedData.cellData || {};
  };

  const [cellData, setCellData] = useState(loadSavedCellData);
  const [totalPoints, setTotalPoints] = useState(gameData.totalPoints || {});
  const playerPoints = gameData.players?.map((player) => {
    return {
      [player]: totalPoints[player],
      // totalPoints[player] >= 1000
      //   ? parseFloat((totalPoints[player] / 1000).toFixed(1))
      //   : totalPoints[player],
    };
  });
  const eachPlayerPoints = gameData.players?.map((player, i) => {
    return playerPoints?.[i]?.[player];
  });
  const { width, height } = {
    width: window.innerWidth,
    height: window.innerHeight,
  };
  const [alertShown, setAlertShown] = useState(false);
  if (!alertShown && width < 484) {
    setAlertShown(true);
    alert("Rotate screen for better use");
  }
  const isWyvilebi = gameData.settings.wyvilebi;

  const columns = [
    { field: "count", headerName: "Count", width: 60 },
    ...(
      gameData.players?.map((player, i) => {
        return [
          {
            field: `${player}-drewNumber`,
            // headerClassName: (params) => {
            //   return i > 0 ? "is-turn" : "";
            // },
            headerName: !isWyvilebi
              ? eachPlayerPoints[i] || "Drew Num"
              : i === 0
              ? eachPlayerPoints[i] + eachPlayerPoints[i + 1]
              : i === 1
              ? "0"
              : eachPlayerPoints[i] + eachPlayerPoints[i + 1] || "0",
            width: 100,

            editable: false,
          },
          {
            field: `${player}-points`,
            headerName: player,
            width: 80,
            editable: false,
          },
        ];
      }) || []
    ).flat(),
  ];
  function isRowComplete(rowId) {
    let complete = true;
    // setIsLocalRowComplete(true);
    gameData.players?.forEach((player) => {
      const drewNumberKey = `${rowId}-${player}-drewNumber`;
      const pointsKey = `${rowId}-${player}-points`;

      if (
        cellData[drewNumberKey] === undefined ||
        cellData[drewNumberKey] === "" ||
        cellData[pointsKey] === undefined ||
        cellData[pointsKey] === ""
      ) {
        complete = false;
      }
    });
    return complete;
  }
  function getRows() {
    const rowCount = gameData.gameType === "სტანდარტული" ? 24 : 16;
    return Array.from({ length: rowCount }, (_, index) => {
      const rowId = index + 1;

      const pattern =
        rowCount === 24
          ? [
              "",
              1,
              2,
              3,
              4,
              5,
              6,
              7,
              8,
              //   "",
              9,
              9,
              9,
              9,
              //   "",
              8,
              7,
              6,
              5,
              4,
              3,
              2,
              1,
              //   "",
              9,
              9,
              9,
              9,
            ]
          : [
              "",
              9,
              9,
              9,
              9,
              //   eachPlayerPoints[0] > 1000
              //     ? eachPlayerPoints[0] / 100 + "k"
              //     : eachPlayerPoints[0],
              //   "",
              9,
              9,
              9,
              9,
              //   eachPlayerPoints[1] > 1000
              //     ? eachPlayerPoints[1] / 100 + "k"
              //     : eachPlayerPoints[1],
              //   "",
              9,
              9,
              9,
              9,
              //   eachPlayerPoints[2] > 1000
              //     ? eachPlayerPoints[2] / 100 + "k"
              //     : eachPlayerPoints[2],
              //   "",
              9,
              9,
              9,
              9,
            ];
      const previousRowId = rowId - 1;
      const adjustedRowId = pattern[index];
      let isDisabled = rowId > 2 && !isRowComplete(previousRowId);

      let row = {
        id: rowId,
        count: adjustedRowId,
        disabled: isDisabled,
      };

      gameData.players?.forEach((player) => {
        const drewNumberKey = `${rowId}-${player}-drewNumber`;
        const pointsKey = `${rowId}-${player}-points`;

        row[`${player}-drewNumber`] =
          cellData[drewNumberKey] !== undefined ? cellData[drewNumberKey] : "";
        row[`${player}-points`] =
          cellData[pointsKey] !== undefined ? cellData[pointsKey] : "";
      });

      return row;
    });
  }

  const [rows, setRows] = useState(() => getRows());

  useEffect(() => {
    setRows(getRows());
  }, [cellData, gameData.players, gameData.gameType]);

  const [playerPremiaCounters, setPlayerPremiaCounters] = useState(() => {
    const counters = {};
    if (gameData.players) {
      gameData.players.forEach((player) => {
        counters[player] = 0;
      });
    }
    return counters;
  });
  function calculatedPoints(drewNumber, player, playerPoints) {
    const currentCounter = playerPremiaCounters[player];
    let newCounterValue = currentCounter;

    if ((playerPoints === drewNumber) & (playerPoints !== 0)) {
      newCounterValue = currentCounter + 1;
      if (newCounterValue > 4) {
        newCounterValue = 1;
      }
    } else if (playerPoints === 0 && drewNumber === 0) {
      newCounterValue = currentCounter + 1;
      if (newCounterValue > 4) {
        newCounterValue = 1;
      }
    } else {
      newCounterValue = 0;
    }

    setPlayerPremiaCounters((prev) => ({
      ...prev,
      [player]: newCounterValue,
    }));
    console.log([player] + ":" + newCounterValue);
    let calculatedValue = drewNumber;
    if (calculatedValue === 0) {
      calculatedValue = 50;
    } else if (calculatedValue === 1 || calculatedValue === 9) {
      calculatedValue = calculatedValue * 100;
    } else {
      calculatedValue = calculatedValue * 50 + 50;
    }

    if (newCounterValue === 4) {
      calculatedValue *= 2;
      alert(`${player} got Premia!`);
    }

    return calculatedValue;
  }

  // ჯამური ქულის გამოთვლა
  function calculateAllPoints() {
    const newTotalPoints = {};

    gameData.players?.forEach((player) => {
      let total = 0;

      for (const key in cellData) {
        if (key.includes(`-${player}-points`) && cellData[key] !== "") {
          total += Number(cellData[key]);
        }
      }

      newTotalPoints[player] = total;
    });

    return newTotalPoints;
  }

  // Update total points whenever cellData changes
  useEffect(() => {
    const updatedPoints = calculateAllPoints();
    setTotalPoints(updatedPoints);

    const updatedGameData = {
      ...gameData,
      totalPoints: updatedPoints,
      cellData: cellData,
    };

    setGameData((prev) => ({
      ...prev,
      totalPoints: updatedPoints,
      cellData: cellData,
    }));

    localStorage.setItem("jokerGameData", JSON.stringify(updatedGameData));
  }, [cellData]);

  // Handle deleting a cell value
  const deletePoints = () => {
    if (!selectedCell) return;

    const currentField = selectedCell.field;
    const splitField = currentField.split("-");
    const fieldtype = splitField[1];
    const player = splitField[0];
    const cellKey = `${selectedCell.id}-${player}-${fieldtype}`;

    if (fieldtype === "points") {
      setCellData((prevCellData) => {
        const updated = { ...prevCellData };
        updated[cellKey] = "";
        return updated;
      });
    } else if (fieldtype === "drewNumber") {
      setCellData((prevCellData) => {
        const updated = { ...prevCellData };
        updated[cellKey] = "";
        updated[`${selectedCell.id}-${player}-points`] = "";
        return updated;
      });
    }
  };

  // Handle keyboard number input
  const [previousRowId, setPreviousRowId] = useState(null);

  useEffect(() => {
    if (selectedCell && apiRef.current) {
      apiRef.current.setCellFocus(selectedCell.id, selectedCell.field);
      apiRef.current.scrollToIndexes({
        rowIndex: selectedCell.id - 1,
        colIndex: columns.findIndex((col) => col.field === selectedCell.field),
      });
    }
  }, [selectedCell]);

  //   const [rowGameEnded, setRowGameEnded] = useState(false);
  const handleKeyboardClick = (numb) => {
    setKeyboardNumber(numb);
    if (!selectedCell) return;

    const { id } = selectedCell;
    setLocalPoints((prev) => {
      const updatedPoints = selectedCell?.field.includes("points")
        ? prev + numb
        : prev;
      return updatedPoints >= 0 ? updatedPoints : 0;
    });

    const currentField = selectedCell.field;
    const splitField = currentField.split("-");
    const fieldtype = splitField[1];
    const player = splitField[0];
    const cellKey = `${selectedCell.id}-${player}-${fieldtype}`;

    setCellData((prev) => {
      const updated = { ...prev };
      updated[cellKey] = numb;

      if (fieldtype === "drewNumber") {
        updated[`${selectedCell.id}-${player}-points`] = "";
      } else if (fieldtype === "points") {
        const drewNumberKey = `${selectedCell.id}-${player}-drewNumber`;
        const drewNumber = Number(prev[drewNumberKey] || 0);

        if (numb === drewNumber) {
          updated[cellKey] = calculatedPoints(drewNumber, player, numb);
        } else {
          setPlayerPremiaCounters((prev) => {
            return {
              ...prev,
              [player]: 0, // Reset only the current player's counter
            };
          });

          if (numb === 0) {
            updated[cellKey] = drewNumber === 0 ? 50 : -gameData.xishti;
          } else {
            updated[cellKey] = numb * 10;
          }
        }
      }
      return updated;
    });

    const isLastDrewNumber = isLastDrewNumberInRow(id);

    const players = gameData.players;
    const currentIndex = players.indexOf(player);
    const nextPlayer = players[currentIndex + 1];
    const firstPlayer = players[0];

    // console.log("Current Player:", player);
    // console.log("Current Index:", currentIndex);
    // console.log("Players:", players);
    // console.log("Next Player:", nextPlayer);

    if (currentIndex === players.length - 1) {
      setSelectedCell((prev) => ({
        id,
        field: `${firstPlayer}-${fieldtype}`,
        isLastDrewNumber: isLastDrewNumber,
      }));
    } else if (nextPlayer) {
      // Otherwise, go to next player's cell
      setSelectedCell((prev) => ({
        id,
        field: `${nextPlayer}-${fieldtype}`,
        isLastDrewNumber: isLastDrewNumber,
      }));
    }
  };

  const isLastPlayerPointsInRow = (rowid) => {
    const pointsKey = gameData.players?.map((player) => {
      return `${rowid}-${player}-points`;
    });
    const nonEmptyPoints = pointsKey.filter(
      (key) => cellData[key] !== undefined && cellData[key] !== ""
    );
    const isLastPlayer = nonEmptyPoints.length >= 3 ? true : false;

    setSelectedCell((prev) => ({
      ...prev,
      id: rowid,
      isLastPlayerPoints: isLastPlayer,
    }));
    // console.log(isLastPlayer);

    return isLastPlayer;
  };
  const [drewInfoArray, setDrewInfoArray] = useState([]);
  const isLastDrewNumberInRow = (rowid) => {
    const drewNumberKeys = gameData.players?.map((player) => {
      return `${rowid}-${player}-drewNumber`;
    });

    const nonEmptyDrewNumbers = drewNumberKeys.filter(
      (key) => cellData[key] !== undefined && cellData[key] !== ""
    );

    const isLastPlayer = nonEmptyDrewNumbers.length === 3;

    const emptyDrewNumberKey = drewNumberKeys.find(
      (key) => cellData[key] === undefined || cellData[key] === ""
    );

    // Update the selected cell state
    setSelectedCell((prev) => ({
      ...prev,
      id: rowid,
      isLastDrewNumber: isLastPlayer,
      lastEmptyDrewNumberKey: emptyDrewNumberKey,
    }));

    setDrewInfoArray(nonEmptyDrewNumbers);

    return isLastPlayer;
  };

  const [progressiveFocusState, setProgressiveFocusState] = useState({
    currentPatternIndex: 0,
    completedCycles: 0,
  });
  useEffect(() => {
    if (!selectedCell || !gameData.players || gameData.players.length === 0)
      return;

    const isRowFullyFilled = (rowId) => {
      const players = gameData.players;

      const drewNumbersFilled = players.every((player) => {
        const drewNumberKey = `${rowId}-${player}-drewNumber`;
        return (
          cellData[drewNumberKey] !== undefined &&
          cellData[drewNumberKey] !== ""
        );
      });

      const pointsFilled = players.every((player) => {
        const pointsKey = `${rowId}-${player}-points`;
        return cellData[pointsKey] !== undefined && cellData[pointsKey] !== "";
      });

      return drewNumbersFilled && pointsFilled;
    };

    const getNextRowAndCell = (currentRowId) => {
      if (currentRowId === 1) {
        return {
          nextRowId: 2,
          nextPlayerField: `${gameData.players[1]}-drewNumber`,
        };
      }

      const nextRow = rows.find(
        (row) => row.id > currentRowId && !row.disabled
      );

      if (nextRow) {
        const patternIndex = (nextRow.id - 2) % gameData.players.length;
        const nextPlayerField = `${gameData.players[patternIndex]}-drewNumber`;

        return {
          nextRowId: nextRow.id,
          nextPlayerField: nextPlayerField,
        };
      }
      return null;
    };

    // Check if current row is fully filled
    const currentRowFilled = isRowFullyFilled(selectedCell.id);

    if (currentRowFilled) {
      // Get the next available row and cell based on the pattern
      const nextRowAndCell = getNextRowAndCell(selectedCell.id);

      if (nextRowAndCell) {
        const { nextRowId, nextPlayerField } = nextRowAndCell;

        // Set the selected cell to the correct field in the next row
        setSelectedCell({
          id: nextRowId,
          field: nextPlayerField,
          uniqueKey: `${nextRowId}-${nextPlayerField}`,
        });
      }
    }
  }, [selectedCell?.id, gameData.players, cellData, rows]);

  const [, forceUpdate] = useState(0);

  useEffect(() => {
    if (selectedCell?.id) {
      setSelectedCell((prev) => ({
        ...prev,
        isLastDrewNumber: isLastDrewNumberInRow(selectedCell.id),
        isLastPlayerPoints: isLastPlayerPointsInRow(selectedCell.id),
      }));
      forceUpdate((prev) => prev + 1); // Forces React to re-render
    }
  }, [cellData]);
  const allPlayersDrewNumbersSum = gameData.players?.reduce((sum, player) => {
    const drewNumberKey = `${selectedCell?.id}-${player}-drewNumber`;
    const drewNumber = cellData[drewNumberKey]
      ? Number(cellData[drewNumberKey])
      : 0;

    return sum + drewNumber;
  }, 0);
  const [showresult, setShowResult] = useState(false);
  return (
    <>
      <main className="gamePage">
        <div
          style={{
            height: "1000px",
            width: "100%",
            backgroundColor: "white",
            // paddingTop: "60px",
            position: "relative",
          }}>
          <DataGrid
            apiRef={apiRef}
            rows={rows}
            columns={columns}
            pageSize={5}
            pageSizeOptions={[]}
            disableColumnMenu
            disableSelectionOnClick
            disableAutofocus
            sortingMode="none"
            pagination={false}
            hideFooter
            getrow
            getRowClassName={(params) => {
              return params.row.disabled ? "disabled" : "";
            }}
            onRowClick={(params) => {
              //   console.log(params.row.id);
              isLastPlayerPointsInRow(params.id);

              setSelectedRows({
                columns: params.columns,
                id: params.id,
                rows: params.row,
              });
            }}
            onCellClick={(params) => {
              if (
                params.field.includes("drewNumber") ||
                params.field.includes("points")
              ) {
                if (previousRowId !== null && previousRowId !== params.id) {
                  setLocalPoints(0);
                }
                setPreviousRowId(params.id);
                isLastDrewNumberInRow(params.id);
                isLastPlayerPointsInRow(params.id);
                setSelectedCell((prev) => ({
                  ...prev,
                  id: params.id,
                  field: params.field,
                  uniqueKey: `${params.id}-${params.field}`,
                  //   isLastDrewNumber: isLast, // Store whether it's the last one
                }));
              } else if (params.field.includes("points")) {
                const isLastPoints = isLastPlayerPointsInRow(params.id);

                const splitField = params.field.split("-");
                const player = splitField[0];
                const pointsKey = `${params.id}-${player}-points`;
                const currentPoints = cellData[pointsKey]
                  ? parseInt(cellData[pointsKey])
                  : 0;

                setLocalPoints(currentPoints);

                setSelectedCell({
                  id: params.id,
                  field: params.field,
                  uniqueKey: `${params.id}-${params.field}`,
                  isLastDrewNumber: false,
                  isLastPlayerPoints: isLastPoints,
                });
              }
            }}
            sx={{
              "& .MuiDataGrid-columnHeader": { pointerEvents: "none" },
              "& .MuiDataGrid-columnHeaderTitleContainer": {
                display: "flex",
                justifyContent: "center",
              },
              "& .MuiDataGrid-iconButtonContainer": { display: "none" },
              "& .MuiDataGrid-cell": {
                pointerEvents: "yes",
                userSelect: "none",
              },
              "& .MuiDataGrid-root": {
                border: "2px solid purple",
                // Add this to ensure proper positioning
              },
              "& .MuiDataGrid-cell": {
                border: "1px solid purple",
                color: "black",
                "&:focus": {
                  outline: "2px solid black", // Add focus styling
                  backgroundColor: "#B069DB", // Optional: change background color on focus
                },
              },
              "& .MuiDataGrid-columnHeaders": {
                backgroundColor: "purple",

                color: "black",
                position: "fixed",
                width: "100%",
                // top: `60px`, // Adjust this value to ensure the header is visible on mobile
                zIndex: 1000,
                top: 0,
                // width: "calc(100% - 4px)",
                borderBottom: "2px solid purple",
                border: "2px solid purple",
              },
              "& .MuiDataGrid-columnSeparator": {
                display: "none",
              },

              "& .MuiDataGrid-row": {
                "&:nth-of-type(even)": { backgroundColor: "darkpurple" },
              },
              "& .MuiDataGrid-virtualScroller": {
                overflowY: "auto", // Ensure the grid content can scroll
              },
              "& .MuiDataGrid-row.disabled": {
                // backgroundColor: "",
                opacity: 0.2,
                pointerEvents: "none",
                editable: false,
              },
            }}
          />
        </div>
        <div className="finish-buttons">
          <button
            className="restartBtn"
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
          <button
            className="finishBtn"
            onClick={() =>
              setGameData((prev) => ({ ...prev, showResultPage: true }))
            }>
            Go to Result Page
          </button>
        </div>
      </main>
      <footer>
        <Keyboard
          keyboardNumber={keyboardNumber}
          selectedCell={selectedCell}
          onNumberClick={handleKeyboardClick}
          deletePoints={deletePoints}
          allPlayersDrewNumbersSum={allPlayersDrewNumbersSum}
          localPoints={localPoints}
          rows={rows}
          selectedRows={selectedRows}
          gameType={gameData.gameType}
          drewInfoArray={drewInfoArray}
        />
      </footer>
    </>
  );
}
