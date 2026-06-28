// TODO: реализовать считывание кнопок для передвижения змейки

import PlayArea from "./components/PlayArea/PlayArea"
import Snake from "./components/Snake/Snake";
import type { Coordinate, Direction } from "./types/types";
import { useState, useEffect } from "react";
import './App.css'

const SNAKE_INIT_POS: Coordinate[] = [{x: 5, y: 10}];
const BEER_INIT_POS: Coordinate = {x: 25, y: 10};
const GAME_BOUND = {xMin: 0, xMax: 400, yMin: 0, yMax: 600};
const MOVE_INTERVAL = 150;
const SCORE_INCREMENT = 1;


export default function App() {

  const [direction, setDirection] = useState<Direction>('DOWN')

  useEffect(() => {
    const handleMove = (event: KeyboardEvent) => {
      switch (event.key) {
        case 'ArrowUp':
          setDirection(prev => prev !=='DOWN' ? 'UP' : prev);
          break;
        case 'ArrowDown':
          setDirection(prev => prev !=='UP' ? 'DOWN' : prev);
          break;
        case 'ArrowLeft':
          setDirection(prev => prev !=='RIGHT' ? 'LEFT' : prev);
          break;
        case 'ArrowRight':
          setDirection(prev => prev !=='LEFT' ? 'RIGHT' : prev);
          break;
      }
    }
    window.addEventListener('keydown', handleMove)

    return () => {
      window.removeEventListener('keydown', handleMove)
    }
  },[])
  

  return (
    <section className="app">
      <h1 className="title">Beer Snake</h1>
      <Snake snake={SNAKE_INIT_POS}/>
      <PlayArea onKeyDown={handleMove}/>
    </section>
  )
}