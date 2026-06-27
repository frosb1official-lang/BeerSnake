import PlayArea from "./components/PlayArea"

const SNAKE_INIT_POS = {x: 5, y: 10};
const BEER_INIT_POS = {x: 25, y: 10};
const GAME_BOUND = {xMin: 0, xMax: 400, yMin: 0, yMax: 600};
const MOVE_INTERVAL = 150;
const SCORE_INCREMENT = 1;


export default function App() {
  return (
    <section style={styles.app}>
      <h1 style={styles.title}>Beer Snake</h1>
      <PlayArea />
    </section>
  )
}


const styles = {
  app: {
    backgroundColor: "#e2c075ff",
    width: "100%",
    height: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  title: {
    position: "absolute",
    top: "40px",
    left: "50%",
    transform: "translateX(-50%)",
    textAlign: "center"
  }
};