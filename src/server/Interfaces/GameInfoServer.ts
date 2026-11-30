import type {GameInfoShared} from "../../shared/GameInfo";

// server-intern game type for Room-System,
export interface GameInfoServer extends GameInfoShared {
    actionMap: Map<string, (data?: string) => void>
}