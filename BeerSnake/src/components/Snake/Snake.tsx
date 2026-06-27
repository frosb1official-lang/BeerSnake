import "./Snake.css"
import type {Coordinate} from "../../types/types"

export default function Snake({snake}: {snake: Coordinate[]}) {
    return (
        <>
            {snake.map((segment, index) => (
                <div 
                    key={index}
                    className="snake-segment"
                />
            ))}
        </>
    )
}