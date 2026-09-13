// TODO: реализовать игровой цикл (движение змейки по таймеру)
// TODO: реализовать поедание beer и рост змейки
// TODO: реализовать столкновения (границы, самопересечение)
// TODO: реализовать счёт
// TODO: Добавить айтемы - водка и антипохмелин. Водка после пива - конец игры / антипохмелин сбрасывает счетчик опьянения

import PlayArea from "./components/PlayArea/PlayArea";
import Snake from "./components/Snake/Snake";
import Beer from "./components/Beer/Beer";
import type { Coordinate, Direction } from "./types/types";
import { useState, useEffect, useRef } from "react";
import GameOverModal from "./components/modals/GameOverModal";
import "./App.css";
import randomPos from "./types/randomPos";

const SNAKE_INIT_POS: Coordinate[] = [{ x: 50, y: 100 }];

const BEER_INIT_POS: Coordinate = { x: 50, y: 250 };
// TODO: использовать при проверке столкновений с границами
const GAME_BOUND = { xMin: 0, xMax: 400, yMin: 0, yMax: 600 };
const MOVE_INTERVAL = 50;
// TODO: использовать при начислении очков
// const _SCORE_INCREMENT = 1;

export default function App() {
  const [direction, setDirection] = useState<Direction>("DOWN");
  const [snake, setSnake] = useState<Coordinate[]>(SNAKE_INIT_POS);
  const [beer, setBeer] = useState<Coordinate>(BEER_INIT_POS);
  const [gameOver, setGameOver] = useState<boolean>(false);

  // управление перемещением змейки с клавиатуры
  useEffect(() => {
    const handleMove = (event: KeyboardEvent) => {
      switch (event.key) {
        case "ArrowUp":
          setDirection((prev) => (prev !== "DOWN" ? "UP" : prev));
          break;
        case "ArrowDown":
          setDirection((prev) => (prev !== "UP" ? "DOWN" : prev));
          break;
        case "ArrowLeft":
          setDirection((prev) => (prev !== "RIGHT" ? "LEFT" : prev));
          break;
        case "ArrowRight":
          setDirection((prev) => (prev !== "LEFT" ? "RIGHT" : prev));
          break;
      }
    };
    window.addEventListener("keydown", handleMove);

    return () => {
      window.removeEventListener("keydown", handleMove);
    };
  }, []);

  // перемещение змейки
  useEffect(() => {
    const moveSnake = () => {
      setSnake((prevSnake) => {
        const snakeHead = prevSnake[0];
        const newHead = { ...snakeHead };

        switch (direction) {
          case "UP":
            newHead.y -= 10;
            break;
          case "DOWN":
            newHead.y += 10;
            break;
          case "LEFT":
            newHead.x -= 10;
            break;
          case "RIGHT":
            newHead.x += 10;
            break;
        }
        return [newHead, ...prevSnake.slice(0, -1)];
      });
    };

    if (!gameOver) {
      const intervalId = setInterval(() => {
        moveSnake();
      }, MOVE_INTERVAL);
      return () => clearInterval(intervalId);
    }
  }, [direction, gameOver]);

  // проверяем что голова змейки в игровом поле
  useEffect(() => {
    const head = snake[0];
    if (!head) return;

    if (
      head.x >= GAME_BOUND.xMax ||
      head.y >= GAME_BOUND.yMax ||
      head.x < GAME_BOUND.xMin ||
      head.y < GAME_BOUND.yMin
    ) {
      setTimeout(() => setGameOver(true), 0);
    }
    // TODO: проверка столкновения с собой
  }, [snake]);

  const refBeer = useRef(false); // пЫво еще не выпито
  // проверяем что змейка выпила пЫво
  useEffect(() => {
    const head = snake[0];
    if (!head) return;

    if (head.x === beer.x && head.y === beer.y && !refBeer.current) {
      refBeer.current = true;
      // даем новую координату пЫва
      setBeer(randomPos());
      // увеличиваем общее значение очков
      // увеличиваем змейки
    } else if (head.x !== beer.x || head.y !== beer.y) {
      if (refBeer.current) {
        refBeer.current = false;
      }
    }
  }, [snake, beer]);

  const handleResetGame = () => {
    setGameOver(false);
    setSnake(SNAKE_INIT_POS);
    setDirection("DOWN");
  };

  return (
    <section className="app">
      <h1 className="title">Beer Snake</h1>
      <PlayArea>
        <Beer beer={beer} />
        {gameOver && <GameOverModal handleResetGame={handleResetGame} />}
        <Snake snake={snake} />
      </PlayArea>
    </section>
  );
}
