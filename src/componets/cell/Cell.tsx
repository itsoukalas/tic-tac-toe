import "./Cell.css";

const Cell = (props:string) => {
  return (
    <button className="cell">
      <span className="cell-content populated">{props.value}</span>
    </button>
  );
};

export default Cell;
