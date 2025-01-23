import "./Cell.css";
import classNames from "classnames";

const Cell = (props) => {
  let cellContextClasses = "cell-content";
  let cellClasses = "cell";

  if (props.canHighlight) {
    cellClasses += " winner";
  }

  if (props.valuee) {
    cellContextClasses += " populated";
  }

  return (
    <button className={cellClasses}>
      <span className={cellContextClasses}>{props.valuee}</span>
    </button>
  );
};

export default Cell;
