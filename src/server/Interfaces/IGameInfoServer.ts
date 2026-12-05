import type {ActionShared, GameInfoShared} from "../../shared/GameInfo";
import type Identifiable from "../../shared/Identifiable";
import type {generalPlayerData} from "../../shared/Player";

export interface IAction<Payload, Player extends Identifiable, T> extends ActionShared {
    function: (payloadData: Payload, customPlayerData: Player, generalPlayerData: generalPlayerData, gameState: T ) => void;
}

// server-intern game type for Room-System,
export interface IGameInfoServer<Pl, P extends Identifiable, T> {

    readonly initState: T;

    readonly gameInfo: GameInfoShared;

    // A Map of Actions. The key is an id, set by the game implementation
    actionMap: Map<string, IAction<Pl, P, T>>;

    startGame(playerIDs: string[]): void;

    cancelGame(): void;

}