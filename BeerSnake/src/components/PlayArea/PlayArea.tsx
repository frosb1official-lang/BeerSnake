import type { ReactNode } from "react"
import "./PlayArea.css"

export default function PlayArea({ children }: { children?: ReactNode }) {
    return (
        <div className="play-area">
            {children}  {/*уточнить что это значит*/}
        </div>
    )
}