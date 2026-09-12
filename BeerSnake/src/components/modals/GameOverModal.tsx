import "./GameOverModal.css";

export default function GameOverModal() {
  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <h2 className="modal-title">Конец игры</h2>
        <button className="restart-btn">Новая игра</button>
      </div>
    </div>
  );
}
