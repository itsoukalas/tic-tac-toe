import React from 'react'
import { Cell } from '../Cell/Cell'

export const Board = (props) => {


    const cells = props.cellValues.map(
        (value, index) => {
            //const canHightlight = winningCombination && winningCombination.indexOf(index) >= 0;
            const canHightlight = props.winningCombination?.indexOf(index) >= 0;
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

