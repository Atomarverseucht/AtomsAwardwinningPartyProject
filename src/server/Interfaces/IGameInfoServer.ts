import type {ActionShared, GameInfoShared} from "../../shared/GameInfo";
import type {IRoomController} from "./IRoomController";

export interface IAction extends ActionShared {
    function: (data?: string) => void;
}

// server-intern game type for Room-System,
export interface IGameInfoServer {

    readonly gameInfo: GameInfoShared;
    // A Map of Actions. The key is an id, set by the game implementation
    actionMap: Map<string, IAction>;

    startGame(playerIDs: string[]): void;

    cancelGame(): void;
}