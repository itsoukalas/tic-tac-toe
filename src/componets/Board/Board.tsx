import Cell from "../cell/Cell";
import "./Board.css";

const Board = () => {
  return (
    <div id="board">
      <Cell value="X" />
      <Cell value="X" />
      <Cell value="X" />
      <Cell value="O" />
      <Cell value="X" />
      <Cell value="O" />
      <Cell value="X" />
      <Cell value="" />
      <Cell value="" />
    </div>
  );
};

export default Board;
