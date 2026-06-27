import PlayArea from "./components/PlayArea"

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