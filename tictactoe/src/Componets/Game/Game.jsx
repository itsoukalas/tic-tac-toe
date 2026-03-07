import React, { useState } from "react";
import "./Game.css";
import { Board } from "../Board/Board";
import { ResultModal } from "../ResultModal/ResultModal";
import { calculateWinner } from "../../Utils/WinnerCalculator";

export const Game = () => {
  const [cellValues, setCellValues] = useState([
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
  ]);
  const [xIsNext, setXIsNext] = useState(true);
  const [IsGameOver, setIsGameOver] = useState(false);
  const [winner, setWinner] = useState();
  const [winningCombination, setWinningCombination] = useState([]);
  const [numberOfTurnsLeft, setNumberOfTurnsLeft] = useState(9);

  const isCellEmpty = (cellIndex) => cellValues[cellIndex] === "";

  console.log("Rendering Game component");

  const restartGame = () => {
    setCellValues(["", "", "", "", "", "", "", "", ""]);
    setXIsNext(true);
    setIsGameOver(false);
    setWinner(undefined);
    setWinningCombination([]);
    setNumberOfTurnsLeft(9);
  };

  const onCellClicked = (cellIndex) => {
    if (isCellEmpty(cellIndex)) {
      ("spread operator ... is used to create a new array that is a copy of the original cellValues array.");
      (" This allows us to modify the new array without affecting the original one, which is important for maintaining immutability in React state management.");
      const newCellValues = [...cellValues];

      newCellValues[cellIndex] = xIsNext ? "X" : "O";

      const newNumberOfTurnsLeft = numberOfTurnsLeft - 1;

      //Calculate the result after the cell value has been updated
      const calcResult = calculateWinner(
        newCellValues,
        newNumberOfTurnsLeft,
        cellIndex,
      );

      setCellValues(newCellValues);
      setXIsNext(!xIsNext);
      console.log(`Cell ${cellIndex} clicked!`);

      setIsGameOver(calcResult.hasResult);
      setNumberOfTurnsLeft(newNumberOfTurnsLeft);
      setWinner(calcResult.winner);
      setWinningCombination(calcResult.winningCombination);
    }
  };

  return (
    <>
      <div id="game">
        <h1>Tic Tac Toe</h1>
        <Board
          cellValues={cellValues}
          winningCombination={winningCombination}
          cellClicked={onCellClicked}
        />
      </div>
      <ResultModal
        IsGameOver={IsGameOver}
        winner={winner}
        onNewGameClicked={restartGame}
      />
    </>
  );
};
