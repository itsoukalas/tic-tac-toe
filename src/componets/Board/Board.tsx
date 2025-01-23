import Cell from "../cell/Cell";
import "./Board.css";

const Board = () => {
  return (
    <div id="board">
      <Cell valuee="X" canHighlight={true}/>
      <Cell valuee="X" canHighlight={true}/>
      <Cell valuee="X" canHighlight={true}/>
      <Cell valuee="O" canHighlight={false}/>
      <Cell valuee="X" canHighlight={false}/>
      <Cell valuee="O" canHighlight={false}/>
      <Cell valuee="X" canHighlight={false}/>
      <Cell valuee=""  alnighlight={false}/>
      <Cell valuee=""  alnighlight={false}/>
    </div>
  );
};

export default Board;
