import React from 'react'
import './Cell.css'

export const Cell = (props) => {
    let cellContentClasses = 'cell-content '

    if (props.value) {
        cellContentClasses += 'populated'
    }
    return (
        <button className="cell">
            <span className={cellContentClasses}>{props.value}</span>
        </button>
    );
}