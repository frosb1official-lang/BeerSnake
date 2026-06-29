// TODO: реализовать игровой цикл (движение змейки по таймеру)
// TODO: реализовать поедание beer и рост змейки
// TODO: реализовать столкновения (границы, самопересечение)
// TODO: реализовать счёт и Game Over / Restart

import PlayArea from "./components/PlayArea/PlayArea"
import Snake from "./components/Snake/Snake";
import type { Coordinate, Direction } from "./types/types";
import { useState, useEffect } from "react";
import './App.css'

const SNAKE_INIT_POS: Coordinate[] = [{ x: 5, y: 10 }];

// TODO: использовать при реализации еды
const _BEER_INIT_POS: Coordinate = { x: 25, y: 10 };
// TODO: использовать при проверке столкновений с границами
const _GAME_BOUND = { xMin: 0, xMax: 400, yMin: 0, yMax: 600 };
// TODO: использовать как интервал игрового цикла
const _MOVE_INTERVAL = 150;
// TODO: использовать при начислении очков
const _SCORE_INCREMENT = 1;


export default function App() {

  const [direction, setDirection] = useState<Direction>('DOWN');
  const [snake, setSnake] = useState<Coordinate[]>(SNAKE_INIT_POS);
  // TODO: использовать при реализации еды
  const [_beer, _setBeer] = useState<Coordinate>(_BEER_INIT_POS);

  useEffect(() => {
    const handleMove = (event: KeyboardEvent) => {
      switch (event.key) {
        case 'ArrowUp':
          setDirection(prev => prev !== 'DOWN' ? 'UP' : prev);
          break;
        case 'ArrowDown':
          setDirection(prev => prev !== 'UP' ? 'DOWN' : prev);
          break;
        case 'ArrowLeft':
          setDirection(prev => prev !== 'RIGHT' ? 'LEFT' : prev);
          break;
        case 'ArrowRight':
          setDirection(prev => prev !== 'LEFT' ? 'RIGHT' : prev);
          break;
      }
    }
    window.addEventListener('keydown', handleMove)

    return () => {
      window.removeEventListener('keydown', handleMove)
    }
  }, [])


  return (
    <section className="app">
      <h1 className="title">Beer Snake</h1>
      <PlayArea>
        <Snake snake={snake} />
      </PlayArea>
    </section>
  )
}