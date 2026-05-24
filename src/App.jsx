import { useState } from "react";
import "./App.css";

function App() {

  const [board, setBoard] = useState(Array(9).fill(""));
  const [isXTurn, setIsXTurn] = useState(true);

  // winning patterns
  const winningPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
  ];

  // winner function
  const checkWinner = () => {

    for(let pattern of winningPatterns){

      const [a,b,c] = pattern;

      if(
        board[a] &&
        board[a] === board[b] &&
        board[a] === board[c]
      ){
        return board[a];
      }
    }

    return null;
  };

  const winner = checkWinner();

  const isDraw =
    board.every(cell => cell !== "") && !winner;

  // handle click
  const handleClick = (index) => {

    // stop overwrite
    if(board[index] !== "" || winner){
      return;
    }

    const newBoard = [...board];

    newBoard[index] = isXTurn ? "X" : "O";

    setBoard(newBoard);

    setIsXTurn(!isXTurn);
  };

  // reset game
  const resetGame = () => {
    setBoard(Array(9).fill(""));
    setIsXTurn(true);
  };

  return (
    <div className="container">

      <h1 className="title">Tic Tac Toe</h1>

      {
        winner ? (
          <h2 className="message">
            Winner : {winner}
          </h2>
        ) : isDraw ? (
          <h2 className="message">
            Match Draw
          </h2>
        ) : (
          <h2 className="turn">
            Turn : {isXTurn ? "X" : "O"}
          </h2>
        )
      }

      <div className="board">

        {
          board.map((cell, index) => (
            <button
              key={index}
              className="cell"
              onClick={() => handleClick(index)}
            >
              {cell}
            </button>
          ))
        }

      </div>

      <button
        className="resetBtn"
        onClick={resetGame}
      >
        Reset Game
      </button>

    </div>
  );
}

export default App;