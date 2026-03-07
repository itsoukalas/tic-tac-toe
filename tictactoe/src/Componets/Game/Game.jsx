import React ,{useState} from 'react'
import './Game.css'
import { Board } from '../Board/Board'

export const Game = () => {
    const [cellValues,setCellValues] = useState(['', '', '', '', '', '', '', '', '']);
    const [xIsNext, setXIsNext] = useState(true);
    const winningCombination = [];

    const isCellEmpty=(cellIndex)=> cellValues[cellIndex] === '' ;

    console.log('Rendering Game component');

    const onCellClicked = (cellIndex) => {

        if(isCellEmpty(cellIndex)){
         'spread operator ... is used to create a new array that is a copy of the original cellValues array.'
        ' This allows us to modify the new array without affecting the original one, which is important for maintaining immutability in React state management.'
        const newCellValues = [...cellValues];  
        newCellValues[cellIndex] = xIsNext?'X':'O';
        setCellValues(newCellValues);
        setXIsNext(!xIsNext);
        console.log(`Cell ${cellIndex} clicked!`);
        }    
    }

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

            <div id="modal-overlay">
                <div id="game-result-modal">
                    <div id="result-container">
                        <div id="winner-container">
                            <span></span>
                        </div>
                    </div>
                    <div id="new-game-container">
                        <button id="new-game-button">Start New Game</button>
                    </div>
                </div>
            </div>
        </>
    )
}

