import { useState, useEffect } from "react";

export const useGameLogic = (cardValues) => {
    const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  const shufflefArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };
  

  const initializeGame = () => {
    // Shuffle the cards
    
    const  shuffled = shufflefArray(cardValues);

    const finalCards = shuffled.map((value, index) => ({
      id: index,
      value,
      isFlipped: false,
      isMatched: false,
    }));

    setCards(finalCards);
    setIsLocked(false); 
    setMoves(0);
    setScore(0);
    setFlippedCards([]);
    setMatchedCards([]);
  };
    useEffect(() => {
  console.log("Initializing game...");
  initializeGame();
}, []);
 
  
  const handleCardClick = (cardId) => {
  const clickedCard = cards.find((c) => c.id === cardId);

  if (
    clickedCard.isFlipped ||
    clickedCard.isMatched ||
    isLocked ||
    flippedCards.length === 2
  ) {
    return;
  }

  const newCards = cards.map((c) =>
    c.id === cardId ? { ...c, isFlipped: true } : c
  );

  setCards(newCards);

  const newFlippedCards = [...flippedCards, cardId];
  setFlippedCards(newFlippedCards);

  // ✅ USE NEW STATE
  if (newFlippedCards.length === 2) {
    setIsLocked(true);

    const firstCard = newCards.find(
      (c) => c.id === newFlippedCards[0]
    );
    const secondCard = newCards.find(
      (c) => c.id === newFlippedCards[1]
    );

    if (firstCard.value === secondCard.value) {
      setTimeout(() => {
        setCards((prev) =>
          prev.map((c) =>
            c.id === firstCard.id || c.id === secondCard.id
              ? { ...c, isMatched: true }
              : c
          )
        );

        setMatchedCards((prev) => [
          ...prev,
          firstCard.id,
          secondCard.id,
        ]);

        setScore((prev) => prev + 1);
        setFlippedCards([]);
        setIsLocked(false);
      }, 500);
    } else {
      setTimeout(() => {
        setCards((prev) =>
          prev.map((c) =>
            newFlippedCards.includes(c.id)
              ? { ...c, isFlipped: false }
              : c
          )
        );

        setFlippedCards([]);
        setIsLocked(false);
      }, 1000);
    }

    setMoves((prev) => prev + 1);
  }
};

  const isGameComplete = matchedCards.length === cardValues.length;

  return {
    cards,
    score,
    moves,
    isGameComplete,
    handleCardClick,
    initializeGame
  };

};