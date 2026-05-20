
export const WinMessage = ({ score, moves, onRestart }) => {
  return (
    <div className="win-message"> 
        <h2>Congratulations! You won!</h2>
        <p>Your Score: {score}</p>
        <p>Total Moves: {moves}</p>
        <button className="restart-btn" onClick={onRestart}>Play Again</button>
    </div>
  );    
};

export default WinMessage;  