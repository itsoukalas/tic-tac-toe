import React from 'react'
import { Cell } from '../Cell/Cell'

export const Board = () => {
    const cellValues = ['X', 'X', 'X', 'X', 'Y', 'Y', 'Y', 'X', 'X'];
    const winningCombination = [0, 1, 2];

    const cells = cellValues.map(
        (value, index) => {
            //const canHightlight = winningCombination && winningCombination.indexOf(index) >= 0;
            const canHightlight = winningCombination?.indexOf(index) >= 0;
            return <Cell key={index} value={value} canHighlight={canHightlight} />
        }
    );

    return (
        <>
            <div id="board">
                {cells}
            </div>
        </>
    )
}

