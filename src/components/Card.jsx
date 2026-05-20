export const Card = ({ card, onClick }) => {
  return (
    <div className={`card ${card.isFlipped ? "flipped" : ""} ${
      card.isMatched ? "matched" : ""}`} 
    onClick={() => {
  console.log("clicked", card.id);
  onClick(card.id);
}}>
        <div className="card-front">?</div>
        <div className="card-back">{card.value}</div>
    </div>
  );    
};  