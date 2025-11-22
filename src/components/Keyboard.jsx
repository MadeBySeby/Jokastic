import { useState, useEffect } from "react";

export default function Keyboard({
  onNumberClick,
  allPlayersDrewNumbersSum,
  deletePoints,
  rows,
  gameType,
  selectedRows,
  selectedCell,
  localPoints,
  drewInfoArray,
}) {
  const keyboardNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

  const [isLast, setIsLast] = useState(false);
  const [selectedCellID, setSelectedCellId] = useState(0);

  const [currentRow, setCurrentRow] = useState(null);

  useEffect(() => {
    if (selectedRows && selectedRows.rows) {
      setSelectedCellId(selectedRows.rows.count);
      setCurrentRow(selectedRows.rows);
    }
  }, [selectedRows]);

  useEffect(() => {
    if (selectedCell) {
      setIsLast(selectedCell.isLastDrewNumber || false);

      const rowId = selectedCell.id;
      const matchingRow = rows.find((row) => row.id === rowId);

      if (matchingRow) {
        setSelectedCellId(matchingRow.count);
        setCurrentRow(matchingRow);
      }
    }
  }, [selectedCell, rows]);

  const keyboardNumbersFixed = keyboardNumbers.map((numb) => {
    const isDisabled =
      (isLast &&
        selectedCell?.field.includes("drewNumber") &&
        allPlayersDrewNumbersSum + numb === selectedCellID) ||
      (selectedCellID < numb && numb === 0) ||
      (selectedCell?.field.includes("points") &&
        localPoints + numb > selectedCellID) ||
      numb > selectedCellID ||
      (selectedCell?.field.includes("points") &&
        selectedCell.isLastPlayerPoints &&
        localPoints + numb !== selectedCellID);

    return (
      <button
        disabled={isDisabled}
        onClick={() => {
          onNumberClick(numb);
        }}
        className="keyboard_Numbers"
        key={numb}>
        {numb}
      </button>
    );
  });

  const infoCalculate = () => {
    let infoCount = 0;
    if (allPlayersDrewNumbersSum > selectedCellID) {
      infoCount = selectedCellID - allPlayersDrewNumbersSum;
    } else if (allPlayersDrewNumbersSum < selectedCellID) {
      infoCount = selectedCellID - allPlayersDrewNumbersSum;
    }
    return infoCount;
  };

  const info = infoCalculate();

  return (
    <div className="keyboard">
      {keyboardNumbersFixed}
      <section>
        <button onClick={() => deletePoints()} className="keyboardDeleteBtn">
          Delete
        </button>
        {drewInfoArray.length === 4 && (
          <span className="gameDrawInfo">
            {info > 0 ? `შეტენვა ${info}` : `waglejva: ${-info}`}
          </span>
        )}
      </section>
    </div>
  );
}
