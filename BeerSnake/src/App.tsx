import PlayArea from "./components/PlayArea/PlayArea"
import Snake from "./components/Snake/Snake";
import type { Coordinate } from "./types/types";
import './App.css'

const SNAKE_INIT_POS: Coordinate[] = [{x: 5, y: 10}];
const BEER_INIT_POS: Coordinate = {x: 25, y: 10};
const GAME_BOUND = {xMin: 0, xMax: 400, yMin: 0, yMax: 600};
const MOVE_INTERVAL = 150;
const SCORE_INCREMENT = 1;


export default function App() {
  return (
    <section className="app">
      <h1 className="title">Beer Snake</h1>
      <Snake snake={SNAKE_INIT_POS}/>
      <PlayArea />
    </section>
  )
}