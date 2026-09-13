import type { Coordinate } from "./types";

export default function randomPos(): Coordinate {
  const Xrandom = Math.random();
  const Yrandom = Math.random();

  const xPos = Math.floor(Xrandom * 40) * 10;
  const yPos = Math.floor(Yrandom * 40) * 10;

  return { x: xPos, y: yPos };
}
