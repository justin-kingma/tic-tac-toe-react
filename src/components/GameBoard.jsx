export default function GameBoard({ activePlayerChange, board }) {
  return (
    <ol id="game-board">
      {board.map((row, rowIndex) => (
        <li key={rowIndex}>
          <ol>
            {row.map((playerSymbol, colIndex) => (
              <li key={colIndex}>
                <button
                  onClick={() => activePlayerChange(rowIndex, colIndex)}
                  disabled={playerSymbol !== null}
                >
                  {playerSymbol}
                </button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}

//   OLD GAMEBOARD LOGIC (USING STATE HOOK), KEEPING FOR REFERENCE:
// const [gameBoard, setGameBoard] = useState(initialGameBoard);
//   function handleSelectSquare(rowIndex, colIndex) {
//     setGameBoard((prevGameBoard) => {
//       const updatedGameBoard = [
//         ...prevGameBoard.map((innerArray) => [...innerArray]),
//       ];
//       updatedGameBoard[rowIndex][colIndex] = activePlayerSymbol;
//       return updatedGameBoard;
//     });

//     activePlayerChange();
//   }
