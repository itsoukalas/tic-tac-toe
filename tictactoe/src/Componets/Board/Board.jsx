import React from 'react'
import { Cell } from '../Cell/Cell'

export const Board = () => {
    return (
        <>
            <div id="board">
                <Cell value="X" canHighlight={true } />
                <Cell />
                <Cell />
                <Cell />
                <Cell />
                <Cell value="H"/>
                <Cell />
                <Cell />
                <Cell />
            </div>
        </>
    )
}

