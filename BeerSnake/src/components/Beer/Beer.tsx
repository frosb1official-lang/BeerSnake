import type { BeerProps } from "../../types/types";
import "./Beer.css";

export default function Beer({ beer }: BeerProps) {
  return (
    <>
      <div
        className="beer-item"
        style={{
          left: `${beer.x}px`,
          top: `${beer.y}px`,
        }}
      />
    </>
  );
}
