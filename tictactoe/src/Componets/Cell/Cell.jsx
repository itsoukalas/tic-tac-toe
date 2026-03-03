import React from 'react'
import './Cell.css'

export const Cell = (props) => {
    let cellClasses = 'cell'
    let cellContentClasses = 'cell-content '

    if (props.canHighlight) {
        cellClasses+=' winner'
    }

    if (props.value) {
        cellContentClasses += 'populated'
    }
    return (
        <button className={cellClasses}>
            <span className={cellContentClasses}>{props.value}</span>
        </button>
    );
}