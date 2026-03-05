import React from 'react'
import { Cell } from '../Cell/Cell'

export const Board = () => {
    const cellValues = ['X', 'X', 'X', 'X', 'Y', 'Y', 'Y', 'X', 'X'];

    const cells = cellValues.map((value, index) =>
        <Cell key={index} value={value} canHighlight={false} />
    );

    return (
        <>
            <div id="board">
                {cells}
            </div>
        </>
    )
}

