import type {KeyboardEvent} from "../types/types"
import "./PlayArea.css"

export default function PlayArea({onKeyDown}: {onKeyDown: (e: KeyboardEvent) => void}) {
    return(
        <div className="play-area">
        </div>
    )
}