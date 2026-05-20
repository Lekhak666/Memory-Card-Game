import { Card } from "./components/Card";
import { GameHeader } from "./components/GameHeader";
import { WinMessage } from "./components/WinMessage";
import { useGameLogic } from "./components/hooks/useGameLogic";

const cardValues = [
  "🌸", 
  "🌻",
  "🌷", 
  "🌼",
  "🌹", 
  "🪷",
  "🏵️", 
  "💐",
  "🌸", 
  "🌻",
  "🌷", 
  "🌼",
  "🌹", 
  "🪷",
  "🏵️", 
  "💐",
];

function App() {

  const {
    cards,
    score,
    moves,
    matchedCards,
    flippedCards,
    isLocked,
    isGameComplete,
    initializeGame,
    handleCardClick
  } = useGameLogic(cardValues);

  console.log("CARDS:", cards);  

  return (
    <div className="app">
      <GameHeader score={score} moves={moves} onReset={initializeGame} />

      {isGameComplete && <WinMessage moves={moves} />}

      {cards.length > 0 && (
  <div className="cards-grid">
    {cards.map((card) => (
      <Card
        key={card.id}
        card={card}
        onClick={handleCardClick}
      />
    ))}
  </div>
)}
      </div>
  );  
}

export default App
