import React, { useState } from "react";
import { Cell } from "../Cell/Cell";


export const Game2 = () => {
  const [cellValues, setCellValues] = useState([
    "X",
    "O",
    "O",
    "O",
    "O",
    "O",
    "O",
    "O",
    "O",
  ]);

  const [xISNext, setXIsNext] = useState(true);
  const winningCells = [0, 1, 2];

  const cellClicked = (cellIndex) => {
    console.log(`Cell clicked: ${cellIndex}`);
    const cellValuesCopy = [...cellValues];
    // if (cellValue == "X") {
    //   cellValuesCopy[cellIndex] = "O";
    // } else {
    //   cellValuesCopy[cellIndex] = "X";
    // }

    cellValuesCopy[cellIndex] = xISNext  ? "O" : "X";

    setCellValues(cellValuesCopy);
    setXIsNext(!xISNext);
  };

  const cells = cellValues.map((cellValue, index) => {
    const canHighlight = winningCells.includes(index);
    return (
      <Cell
        key={index}
        value={cellValue}
        canHighlight={canHighlight}
        onClick={() => cellClicked(index)}
      />
    );
  });
  return <div id="board">{cells}</div>;
};
