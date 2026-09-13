import type { Reset } from "../../types/types.ts";
import "./GameOverModal.css";

export default function GameOverModal({ handleResetGame }: Reset) {
  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <h2 className="modal-title">Конец игры</h2>
        <button className="restart-btn" onClick={handleResetGame}>
          Новая игра
        </button>
      </div>
    </div>
  );
}
